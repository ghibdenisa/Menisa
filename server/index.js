import { createServer } from 'node:http'
import { DatabaseSync } from 'node:sqlite'
import { createHash, randomBytes, scrypt as scryptCallback, timingSafeEqual } from 'node:crypto'
import { promisify } from 'node:util'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, join } from 'node:path'
import { mkdirSync } from 'node:fs'
import nodemailer from 'nodemailer'

try {
  process.loadEnvFile(fileURLToPath(new URL('./.env', import.meta.url)))
} catch (error) {
  if (error.code !== 'ENOENT') throw error
}

const dataDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'data')
mkdirSync(dataDir, { recursive: true })
const db = new DatabaseSync(join(dataDir, 'accounts.sqlite'))
db.exec(`CREATE TABLE IF NOT EXISTS accounts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  verified_at TEXT,
  confirmation_token_hash TEXT,
  confirmation_expires_at INTEGER,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
)`)

const sessions = new Map()
const cookieName = 'menisa_session'
const sessionLifetime = 7 * 24 * 60 * 60
const appUrl = process.env.APP_URL || 'http://localhost:5173'
const port = Number(process.env.API_PORT || 3001)
const scryptAsync = promisify(scryptCallback)
const hashToken = (token) => createHash('sha256').update(token).digest('hex')

async function hashPassword(password) {
  const salt = randomBytes(16).toString('hex')
  const hash = await scryptAsync(password, salt, 64)
  return `${salt}:${hash.toString('hex')}`
}

async function checkPassword(password, stored) {
  const [salt, hex] = stored.split(':')
  const expected = Buffer.from(hex, 'hex')
  const actual = await scryptAsync(password, salt, 64)
  return actual.length === expected.length && timingSafeEqual(actual, expected)
}

function cookies(request) {
  return Object.fromEntries((request.headers.cookie || '').split(';').map((part) => {
    const [key, ...value] = part.trim().split('=')
    return [key, decodeURIComponent(value.join('='))]
  }).filter(([key]) => key))
}

function json(response, status, value, headers = {}) {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', ...headers })
  response.end(JSON.stringify(value))
}

async function readBody(request) {
  let body = ''
  for await (const chunk of request) {
    body += chunk
    if (body.length > 16_384) throw new Error('Request too large')
  }
  return JSON.parse(body || '{}')
}

async function sendConfirmation(email, link) {
  if (!process.env.SMTP_HOST) throw new Error('SMTP is not configured')
  const smtpPort = Number(process.env.SMTP_PORT || 587)
  const mailer = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD } : undefined,
  })
  await mailer.sendMail({
    from: process.env.EMAIL_FROM || process.env.SMTP_USER,
    to: email,
    subject: 'Confirm your Menisa account',
    text: `Welcome to Menisa. Confirm your email address: ${link}`,
    html: `<p>Welcome to Menisa.</p><p><a href="${link}">Confirm your email address</a></p><p>This link expires in 24 hours.</p>`,
  })
}
export function startApi() {
  const server = createServer(async (request, response) => {
    const url = new URL(request.url || '/', `http://${request.headers.host || 'localhost'}`)
    try {
      //creare cond si apelare sendConfirm
      if (request.method === 'POST' && url.pathname === '/api/register') {
        const { email: rawEmail, password } = await readBody(request)
        const email = String(rawEmail || '').trim().toLowerCase()
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json(response, 400, { error: 'Enter a valid email address.' })
        if (typeof password !== 'string' || password.length < 8) return json(response, 400, { error: 'Password must be at least 8 characters.' })
        if (db.prepare('SELECT id FROM accounts WHERE email = ?').get(email)) return json(response, 409, { error: 'An account with that email already exists.' })

        const token = randomBytes(32).toString('hex')
        const link = `${appUrl}/api/confirm?token=${token}`
        const account = db.prepare(`INSERT INTO accounts (email, password_hash, confirmation_token_hash, confirmation_expires_at)
          VALUES (?, ?, ?, ?)`).run(email, await hashPassword(password), hashToken(token), Date.now() + 86_400_000)
        try {
          await sendConfirmation(email, link)
          return json(response, 201, { message: 'Account created. Check your email and confirm your address before signing in.' })
        } catch (error) {
          db.prepare('DELETE FROM accounts WHERE id = ?').run(account.lastInsertRowid)
          console.error('Email delivery failed:', error)
          return json(response, 503, { error: 'Could not send the confirmation email. Check SMTP settings and try again.' })
        }
      }

      if (request.method === 'GET' && url.pathname === '/api/confirm') {
        const token = url.searchParams.get('token') || ''
        const result = db.prepare(`UPDATE accounts SET verified_at = CURRENT_TIMESTAMP,
          confirmation_token_hash = NULL, confirmation_expires_at = NULL
          WHERE confirmation_token_hash = ? AND confirmation_expires_at > ?`).run(hashToken(token), Date.now())
        const status = Number(result.changes) ? 'confirmed' : 'confirmation-invalid'
        response.writeHead(302, { Location: `${appUrl}/?${status}=1` })
        return response.end()
      }

      //apelare checkPassword si creeaza sesiune
      if (request.method === 'POST' && url.pathname === '/api/login') {
        const { email: rawEmail, password } = await readBody(request)
        const email = String(rawEmail || '').trim().toLowerCase()
        const account = db.prepare('SELECT id, email, password_hash, verified_at FROM accounts WHERE email = ?').get(email)
        if (!account || !(await checkPassword(String(password || ''), account.password_hash))) return json(response, 401, { error: 'Email or password is incorrect.' })
        if (!account.verified_at) return json(response, 403, { error: 'Confirm your email before signing in.' })

        const sessionId = randomBytes(32).toString('hex')
        sessions.set(sessionId, { id: account.id, email: account.email })
        const secure = process.env.NODE_ENV === 'production' ? '; Secure' : ''
        return json(response, 200, { email: account.email }, {
          'Set-Cookie': `${cookieName}=${sessionId}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${sessionLifetime}${secure}`,
        })
      }

      if (request.method === 'GET' && url.pathname === '/api/me') {
        const session = sessions.get(cookies(request)[cookieName])
        return session ? json(response, 200, { email: session.email }) : json(response, 401, { error: 'Not signed in.' })
      }

      //sterge sesiunea din Map si expira cookie-ul
      if (request.method === 'POST' && url.pathname === '/api/logout') {
        sessions.delete(cookies(request)[cookieName])
        return json(response, 200, { message: 'Signed out.' }, {
          'Set-Cookie': `${cookieName}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0`,
        })
      }

      return json(response, 404, { error: 'Not found.' })
    } catch (error) {
      console.error('API request failed:', error)
      return json(response, 400, { error: 'The request could not be processed.' })
    }
  })

  server.listen(port, () => console.info(`Menisa API listening on http://localhost:${port}`))
  return server
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) startApi()

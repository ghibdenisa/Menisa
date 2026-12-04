type ApiResult = { email?: string; error?: string; message?: string }

export async function request(path: string, options?: RequestInit): Promise<ApiResult> {
  const response = await fetch(path, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    credentials: 'same-origin',
  })
  const result = await response.json() as ApiResult
  if (!response.ok) throw new Error(result.error || 'Something went wrong. Please try again.')
  return result
}

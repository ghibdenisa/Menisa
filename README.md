# Menisa

Menisa te ajuta sa te orientezi intr-un mall, sa vezi ofertele, colectiile actuale ale magazinelor, produsele de top la fiecare magazin si evenimentele speciale care urmeaza sa se intampla in incinta mallului. In plus poti alege magazinul de langa tine si magazinul unde vrei sa ajungi, iar aplicatia iti arata pe harta cel mai scurt drum, pentru momentele in care vrei sa petreci cat mai putin timp in mall.

Proiect realizat de Cedica Melisa si Ghib Denisa.

## Ce poti face

- Iti faci cont cu adresa de e-mail si primesti un link de confirmare
- Alegi punctul de plecare si destinatia si vezi traseul pe harta
- Treci cu mouse-ul peste un magazin ca sa vezi programul
- Dai click pe un magazin ca sa vezi ofertele si colectiile sau evenimentele viitoare care vor avea loc in mall

## Tehnologii

React, TypeScript, Vite, Node.js, SQLite

## Cum il rulezi

Ai nevoie de Node.js 22.13 sau mai nou, iar in terminal rulezi urmatoarele comenzi:

```
npm install
npm run dev
```

## Arhitectura

Aplicatia este organizata pe straturi, care separa interfata de logica aplicatiei si de date:

- **Interfata:** React si TypeScript. Harta parterului este desenata in Figma si exportata ca SVG, iar fiecare magazin are un ID folosit la afisarea detaliilor
- **Logica de navigare:** graful mallului si algoritmul de cautare a drumului (`src/components/gps/`)
- **Date:** magazinele, programul si ofertele (`src/data/`)
- **Server:** Node.js cu SQLite, pentru conturi, confirmare prin e-mail si autentificare (`server/`)

## Design patternuri

- **Builder:** `GraphBuilder` construieste graful pas cu pas (intrarile magazinelor, punctele de pe coridoare, legaturile dintre ele)
- **Facade:** interfata cere traseul cu un singur apel, `getDirections`, fara sa stie cum este construit graful
- **Strategy:** algoritmul de cautare (`RouteStrategy`) este dat separat, acum Dijkstra, si poate fi inlocuit usor, de exemplu cu A*

## Documentatie

Documentatia proiectului si diagramele sunt in folderul `docs/`
# Airport Dashboard

Dashboard operativo para LEBL construido con Astro y JavaScript. La app lee los
archivos de `public/data`, muestra vuelos de llegada y salida, aeropuertos,
terminales, estadisticas y un mapa interactivo.

## Requisitos

- Node.js 22.12 o superior
- npm

## Comandos

```sh
npm install
npm run dev
npm run build
npm run preview
```

En PowerShell de Windows puede aparecer un bloqueo de politicas al ejecutar
`npm`. En ese caso usa:

```sh
npm.cmd run dev
npm.cmd run build
```

## Rutas

- `/` panel principal
- `/airports` aeropuertos
- `/arrivals` llegadas
- `/departures` salidas
- `/terminals` terminales y puertas
- `/map` mapa interactivo
- `/statistics` estadisticas

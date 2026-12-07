# Registro de Turnos en Cafetería Universitaria

Parcial — Programación Web, Grupo 2.

Aplicación en React + Vite + Firebase (Cloud Firestore) para agilizar la fila de la cafetería: los estudiantes consultan el menú del día y generan un pedido rápido para recoger en caja.

## Ejecutar
1. Copiar `.env.example` como `.env` y llenar las claves del proyecto de Firebase (Configuración del proyecto → Tus apps → Config).
2. Instalar y correr:
```
npm install
npm run dev
```
Abre en http://localhost:5173

## Estructura
```
src/
├── Components/
│   ├── MenuDisponible/
│   │   ├── MenuDisponible.jsx   ← lee menu_dia (getDocs en useEffect) y permite elegir un plato
│   │   └── MenuDisponible.css
│   └── OrdenPedido/
│       ├── OrdenPedido.jsx      ← muestra el plato, pide nombre y cantidad, calcula el total y guarda con addDoc
│       └── OrdenPedido.css
├── firebase/
│   └── config.js                ← inicializa Firebase (claves desde .env) y exporta db (getFirestore)
├── App.jsx                      ← guarda el plato elegido y lo comparte por props
├── App.css
└── main.jsx
```

## Firestore
| Colección | Uso | Campos |
|---|---|---|
| `menu_dia` | Consulta (precargada con 4 platos) | `plato` (string), `precio` (number), `disponible` (boolean) |
| `pedidos` | Escritura desde React | `platoSeleccionado` (string), `precio` (number), `cliente` (string), `cantidad` (number), `total` (number) |

## Flujo
1. `MenuDisponible` carga los platos de `menu_dia` con `getDocs` dentro de un `useEffect`.
2. Al hacer clic en un plato disponible, se envía a `App` mediante la prop `onElegir`.
3. `App` le pasa el plato a `OrdenPedido` mediante la prop `plato`.
4. `OrdenPedido` calcula `total = precio × cantidad` y al confirmar guarda el documento en `pedidos` con `addDoc`.

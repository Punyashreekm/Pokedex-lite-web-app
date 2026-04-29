# Pokédex Lite

A modern, responsive Pokédex web application built with React, Redux Toolkit, and Tailwind CSS. It connects to the public [PokéAPI](https://pokeapi.co/) to display Pokémon data, providing search, type filtering, pagination, and a favorites system.

## Features

- **Data Fetching:** Utilizes `@reduxjs/toolkit/query/react` (RTK Query) for cached, optimized data fetching.
- **Responsive Grid:** Beautiful glassmorphism aesthetic that adapts to Desktop, Tablet, and Mobile.
- **Search:** Search across all fetched Pokémon lists or specifically inside your favorites and type filters.
- **Type Filtering:** Filter Pokémon dynamically by their elemental types.
- **Pagination:** Handles pagination smoothly for navigating lists.
- **Favorites:** Mark Pokémon as favorites, persisting across page reloads using browser local storage.
- **Detail View:** A detailed modal showing rich data (types, base stats, abilities, height, weight).
- **Subtle Animations:** Micro-animations on hover and modal load using modern CSS patterns.

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- npm or yarn

### Installation
1. Clone the repository or extract the files.
2. Install the necessary dependencies:
```bash
npm install
```

### Running Locally
To start the Vite development server:
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173` (or the port specified in your terminal).

### Building for Production
To create an optimized production build:
```bash
npm run build
```
The bundled files will be generated in the `dist` folder. You can test the production build using:
```bash
npm run preview
```

### Deployment
The output `dist` folder can be statically hosted on platforms like **Vercel**, **Netlify**, or **GitHub Pages**. 
For Vercel/Netlify, simply connect your GitHub repository and set the framework preset to Vite or standard single-page app configuration.

## Technologies Used
- React 19
- Vite
- Tailwind CSS (Version 4 setup)
- Redux Toolkit & RTK Query
- Lucide React (for Icons)

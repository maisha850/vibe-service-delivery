This repo will be a full-stack "Vibe Delivery Service" scaffold.

Steps:
1. Frontend (Vite + React)
   - Create with: npm create vite@latest . --template react
   - Install: npm install react-router-dom react-icons axios
   - Dev deps: npm install -D tailwindcss postcss autoprefixer daisyui vite
   - Initialize Tailwind: npx tailwindcss init -p
   - Add files below.

2. Backend (Node + Express + MongoDB native driver)
   - Create server/ folder with package.json and index.js
   - Use native mongodb driver (no mongoose)
   - Minimal endpoint GET /api/hello returns hello json

3. Run
   - Frontend: npm install && npm run dev
   - Backend: cd server && npm install && npm run dev

Files to add (below). Merge into your project structure.

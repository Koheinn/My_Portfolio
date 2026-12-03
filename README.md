# Heinn Htet Zan — Portfolio

Software Engineer portfolio highlighting full-stack product work with React, Next.js, Node.js, and TypeScript — plus supporting AI/ML skills. Built with React, Vite, Three.js, and Framer Motion.

## Features

- **Identity** — Full-stack Software Engineer positioning with clear Bangkok-based contact details
- **Motion** — Scroll choreography, progress indicators, and a lightweight 3D particle field
- **Architecture** — Interactive product-architecture diagram (client → API → data → deploy)
- **Projects** — Featured case studies plus live GitHub repository search, filter, and pagination
- **Contact** — Express / Vercel API route with Resend email delivery

## Technology Stack

- **Frontend:** React 18, TypeScript, Vite
- **Backend:** Express, Node.js, Resend API
- **Styling:** Tailwind CSS
- **3D & Animation:** Three.js, React Three Fiber, Framer Motion
- **Data Visualization:** Recharts
- **Icons:** Lucide React

## Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment:**
   Create a `.env` file in the root directory:
   ```env
   RESEND_API_KEY=your_resend_api_key_here
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

## Docker Deployment

```bash
docker build -t portfolio .
docker run -p 3000:3000 -e RESEND_API_KEY=your_key portfolio
```

App available at `http://localhost:3000`

---

Software Engineer · Computer Science · Stamford International University

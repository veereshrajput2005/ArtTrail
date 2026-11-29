# ArtTrail — Make Space for Art

ArtTrail is a MERN-based campus art community. Students can discover approved artwork, appreciate and save pieces, submit their own work for moderation, and manage a private creative studio. Curators get a separate moderation desk.

The redesigned interface takes a brighter, contemporary art-institution direction: warm porcelain surfaces, ink typography, cobalt blue, vermilion and soft chartreuse. The 3D elements are designed as sculptural exhibition installations rather than decorative effects that block the core tasks.

## Stack

- Frontend: React 18, Vite, React Router, Framer Motion, React Three Fiber, Three.js, Drei, Lucide
- Backend: Node.js, Express, MongoDB, Mongoose, JWT, bcrypt
- Media: image preview and base64 submission payloads in this starter; configure signed Cloudinary uploads for production

## Requirements

- Node.js 20+
- MongoDB local instance or MongoDB Atlas connection
- Internet access for the remote CC0 GLB character asset, sample artwork images and remote studio environment maps

## First-time setup (Windows PowerShell or macOS/Linux)

1. Install Node.js 20 or newer and make sure MongoDB is available locally or through MongoDB Atlas.
2. From the project root, create the server environment file:

   **Windows PowerShell**
   ```powershell
   Copy-Item server/.env.example server/.env
   notepad server/.env
   ```

   **macOS/Linux**
   ```bash
   cp server/.env.example server/.env
   ```

3. Edit `server/.env` and set:
   - `MONGO_URI` — your local MongoDB URI or Atlas connection string.
   - `JWT_SECRET` — a long, unique random secret (do not commit or share it).
   - `ADMIN_EMAIL` and `ADMIN_PASSWORD` — credentials for the curator account that is created on first startup.
   - `CLIENT_URL=http://localhost:5173` for local development.

4. Install all three workspaces from the project root:

   ```bash
   npm run install:all
   ```

5. Start the frontend and API together:

   ```bash
   npm run dev
   ```

6. Open `http://localhost:5173`. Check the API at `http://localhost:5000/api/health`.

The admin account is seeded by the backend at startup when `ADMIN_EMAIL` and `ADMIN_PASSWORD` are configured and MongoDB is reachable. Admin credentials are never sent to the frontend. Create a separate student account through `/register`.

### Optional frontend API override

The client defaults to `http://localhost:5000/api`. When the API is hosted elsewhere, copy `client/.env.example` to `client/.env` and update `VITE_API_URL` to the full API base URL. Restart Vite after changing environment variables.

### Production build

Run `npm run build` from the project root. The generated static frontend is written to `client/dist`. Deploy the API separately and configure `VITE_API_URL` to its public HTTPS API base before building.

## Main routes

| Route | Purpose | Experience |
|---|---|---|
| `/` | Public landing page | Editorial CSS artboard, featured collection and museum invitation |
| `/gallery` | Discover approved student work | 3D sculpture panel, search, category filters and sorting |
| `/museum` | Explore the virtual exhibition | Orbit-controlled architectural 3D gallery, framed works and 2D fallback |
| `/artwork/:id` | View a selected artwork | Large artwork presentation, artist information, appreciation, save and rating |
| `/login`, `/register` | Account access | 3D sculpture panel and accessible forms |
| `/dashboard` | Student workspace | Personal studio scene, submissions, saved work and notifications |
| `/submit` | Send artwork for review | 3D atelier scene, upload preview and submission form |
| `/admin` | Curator moderation | 3D curator scene, metrics, pending queue and approve/reject actions |
| `/privacy`, `/terms` | Community policies | Starter policy pages requiring institutional review before launch |

A page-by-page scene, camera, control, fallback and interaction map is in [`docs/3D-DESIGN-AND-INTERACTION-MAP.md`](./docs/3D-DESIGN-AND-INTERACTION-MAP.md).

## Main API

- `POST /api/auth/register` — student registration
- `POST /api/auth/login` — student or admin login; requested role is checked against the stored role
- `GET /api/artworks` — approved artwork with search, category and sort filters
- `POST /api/artworks` — submit artwork (authenticated student)
- `GET /api/artworks/:id` — approved artwork detail
- `POST /api/artworks/:id/like`, `/save`, `/rate` — student interactions
- `GET /api/artworks/pending` — admin moderation queue
- `PATCH /api/artworks/:id/moderate` — approve/reject (admin)
- `GET /api/users/me/dashboard` — student studio data
- `GET /api/users/admin/overview` — curator metrics

## 3D implementation

### Reusable scene panels

`client/src/components/ImmersiveScene.jsx` provides mood-specific, lightweight installations for the gallery, student studio, atelier, curator desk and account pages. It includes a CSS illustration when WebGL is unavailable. Motion is reduced based on the user preference where implemented; verify the rendered animation behavior on target devices before launch.

### Character-free homepage

The homepage is character-free. Its hero uses a static CSS editorial artboard and does not load a Muse model, WebGL canvas, GLB file, or cursor-follow character. The separate `/museum` route remains the architectural exhibition experience for student artwork.

### 3D exhibition

`/museum` keeps the existing open-front exhibition hall and drag-to-orbit / scroll-to-zoom controls. The architecture, walls, flooring and lighting have been recoloured to match the new identity. Approved artworks are placed on the rear and side walls. Selecting a canvas opens artwork details and a full-screen view. If WebGL is unavailable, an equivalent 2D selection grid is rendered instead.

### Responsiveness and accessibility

- Navigation, forms, search, filters and moderation actions remain semantic HTML controls.
- Main 3D scenes use device-aware pixel ratios; page-level scenes are lazy in the sense that only the active route mounts them.
- Reduced-motion preferences disable nonessential CSS and scroll motion.
- The 3D museum has a 2D artwork-selection fallback when WebGL is unavailable. The homepage does not depend on WebGL.
- Keyboard focus, form labels, status messages and image alt text are provided across the redesigned routes.

## Before production

- Configure Cloudinary or another object store and replace base64 image persistence with validated signed uploads.
- Add email verification, password reset, moderation audit logs, pagination, server-side image validation and automated tests.
- Review the starter Privacy and Terms pages with the institution before public launch.
- Use HTTPS, a strong unique JWT secret, restricted CORS origins and production secrets management.
- Replace sample Unsplash image references with approved portfolio imagery or curated demo content before the public launch.
- Measure 3D performance on named low-end devices; the source package has not been profiled on a physical device matrix.


## Homepage character removal

The homepage contains no Muse character, model loader, WebGL canvas, pointer-follow rig, or server-side model proxy. Its hero art is CSS-only. The separate `/museum` route remains the architectural artwork exhibition.

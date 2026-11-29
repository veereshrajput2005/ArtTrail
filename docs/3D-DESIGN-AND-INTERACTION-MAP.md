# ArtTrail — 3D design and interaction map

## Experience concept

ArtTrail is a campus art community, presented as a contemporary digital art institution. The site uses a light editorial identity with physical-feeling 3D installations: porcelain / plaster architecture, cobalt blue objects, vermilion accents and chartreuse details. Each route has a clear task; 3D adds atmosphere and context but does not replace the semantic controls.

## Shared visual system

| Token | Value | Role |
|---|---|---|
| Porcelain | `#EEEAE1` | Global background |
| Soft paper | `#F7F4ED` | Cards and forms |
| Ink | `#20201E` | Primary type |
| Cobalt | `#4557E8` | Navigation, primary actions, focal sculpture |
| Vermilion | `#F07855` | Secondary accent and status emphasis |
| Chartreuse | `#D5E96D` | Callouts and highlights |
| Typography | DM Sans + DM Serif Display | Functional UI + expressive display type |

## Route / scene matrix

| Route | User goal | Scene / composition | Camera / movement | Primary interaction | Semantic layer and fallback |
|---|---|---|---|---|---|
| `/` | Understand ArtTrail and find an entry point | Full-height editorial hero with a CSS artboard, featured collection and gallery invitation lower on page | Static CSS composition; scroll reveals are optional and reduced-motion aware | Explore collection, enter 3D museum, register; scroll normally | All CTAs and content are semantic DOM. The homepage does not use a WebGL canvas or external character asset. |
| `/gallery` | Search and browse approved student work | Floating cobalt sculpture in a plaster arch, with editorial collection header | Slight slow object rotation; no scroll hijack | Search, category chips, sort, open artwork, appreciate / save on cards | Filters and cards remain regular controls. Decorative scene uses CSS fallback. |
| `/museum` | Explore the public collection spatially | Open-front rectangular gallery, framed approved works on rear and side walls | User-controlled orbit and zoom; constrained orbit range; reset not added yet | Drag to orbit, scroll to zoom, select frame, inspect detail, fullscreen | Guidance text describes controls. WebGL fallback provides selectable 2D artwork grid. |
| `/artwork/:id` | Appreciate a single piece and its creator | Large clean artwork presentation with metadata and artist card | Static image presentation; no forced camera motion | Appreciate, save, choose a 1–5 rating, open gallery | Controls and status messages are accessible DOM. |
| `/login`, `/register` | Access or create an account | Blue gallery alcove with sculptural accent object | Subtle object rotation; no required interaction with the model | Show/hide password, submit form, switch auth route | All inputs are labeled HTML; scene is decorative with CSS fallback. |
| `/dashboard` | Manage personal creative activity | Personal studio installation beside a greeting and work metrics | Slow sculpture rotation; static under reduced motion | Switch My submissions / Saved works / Notifications; create new submission | All data, tabs and buttons are DOM. Scene fallback provided. |
| `/submit` | Submit a new artwork | Atelier scene with easel and floating geometric form | Slow object movement; preview is a normal image element | Choose / change image, enter metadata, submit for review | Form is semantic HTML. Submission remains private pending moderation. Scene fallback provided. |
| `/admin` | Review student submissions | Curator desk scene and collection metrics, followed by review cards | Decorative slow object movement | Refresh queue, approve or reject | Moderation actions remain normal buttons. Scene fallback provided. |
| `/privacy`, `/terms` | Understand basic platform rules | Quiet text-first editorial page | No continuous 3D | Navigate back to ArtTrail | Starter copy; institution should review before launch. |
| `*` | Recover from an unknown route | Minimal 404 state | None | Return to ArtTrail | React Router Link. |

## Interaction and state map

| Trigger | Response | Visible state | Alternative / reduced motion |
|---|---|---|---|
| Hover/focus artwork card | Image gently scales; action label appears | Hover / focus styling | Keyboard focus receives visible outline; tap opens artwork |
| Click card | Navigate to `/artwork/:id` | Artwork detail route | Standard link semantics |
| Click Appreciate | API toggles like | Count and pressed visual state update | Same button works by keyboard/touch |
| Click Save | API toggles saved state | Button icon changes | Same button works by keyboard/touch |
| Select rating | Star selection changes | Selected stars fill | Keyboard buttons and accessible labels |
| Scroll page | Native browser scroll | Sections enter viewport | Scroll-linked camera movement is not required |
| Drag museum | OrbitControls changes camera | Room orientation changes | Museum controls are user-initiated; 2D selection grid if WebGL is unavailable |
| Scroll museum | OrbitControls zooms | Camera distance changes | 2D gallery fallback supports selection |
| Select museum canvas | Artwork detail panel appears | Selected artwork panel | Fallback grid buttons use the same selection state |
| Upload image | FileReader creates preview | Image preview on form | Standard file picker; scene remains optional |
| Submit artwork | Existing API creates pending submission | Return to dashboard | Server moderation state is authoritative |
| Approve / reject | Existing moderation API updates status and creates notification | Queue refreshes | Standard buttons; admin route guarded |
| `prefers-reduced-motion` | Stops nonessential scene and CSS motion | Static composition remains | All content and controls remain available |
| WebGL unavailable | Renders CSS / 2D composition | Scene is replaced instead of blank | Core pages remain usable |

## Loading and direct-entry behavior

- Every route remains directly addressable and refreshable through React Router's SPA routing configuration (hosting must rewrite routes to `index.html`).
- Scene panels should remain decorative and must not block route content while assets load.
- The museum's remote artwork textures can fail independently. The homepage is CSS-only and does not request a character model or require WebGL.
- The sample gallery images are remote demo content. Replace them with authorized art before public launch.

## Known follow-up work

- Add a visible reset-camera control to the museum.
- Add a WebGL context-loss recovery boundary and test on Safari / low-end Android devices.
- Consider a more tactile artwork-detail presentation (optional 3D framed-object preview) after content and API flows are validated.
- Move uploads to signed object-storage URLs and validate MIME type / dimensions server-side.
- Conduct visual QA at desktop, tablet and phone sizes with real approved artwork and API data.

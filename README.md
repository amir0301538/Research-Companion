# AAA Nexus Technologies

**Three Minds. One Vision. Infinite Innovation.**

Standalone company website for Abdullah Ahmed, Syed Agha Shah Hussain, and Muhammad Aamir. The supplied blue/cyan logo drives the dark visual system. Sections include hero, company overview and vision, expertise, founding team, CV/profile centre, Research Companion workstreams, contact, and footer.

## Run on Windows / VS Code

From a PowerShell terminal:

```powershell
Set-Location D:\fyp\company
pnpm dev
```

Dependencies are already installed. For a fresh checkout only, run `pnpm install` first. `pnpm dev` starts both applications and prints errors from either process. Ctrl+C stops that launcher. The frontend uses port **4173**, the API **4174**. Vite proxies `/api` to the backend. Check availability with `Get-NetTCPConnection -State Listen -LocalPort 4173,4174`; do not stop unrelated processes. If those ports are occupied, change both the frontend proxy and backend port together.

- Website: http://localhost:4173
- API health: http://localhost:4174/api/health

```powershell
pnpm build
pnpm lint
pnpm test
node scripts/final-regression.mjs
```

Build runs TypeScript checks for both apps. Regression testing requires both servers and installed Chrome; it performs local browser/API checks and saves evidence under `screenshots/final/`. It uses development transport only and a reserved example email. Do not run that test against live SMTP configuration.

## Stack and files

- React, TypeScript, Vite, Tailwind CSS, React Router, Framer Motion, Lucide.
- NestJS modules/controllers/services/DTOs, Nodemailer, validation, Helmet, CORS, throttling.
- PDF.js canvas rendering with a separately loaded worker and lazy-loaded viewer.

| Area | Location |
| --- | --- |
| Website composition | `frontend/src/App.tsx` |
| Sections | `frontend/src/components/` (Hero, About, Expertise, Team, CvCentre, ResearchCompanion, Contact, Footer) |
| Branding and responsive styles | `frontend/src/styles.css` |
| Authoritative API team data | `backend/src/team/team.data.ts` |
| Offline fallback team data | `frontend/src/data/content.ts` |
| Original extracted photo copies | `frontend/public/team/` |
| Logo copy | `frontend/public/assets/aaa-logo.png` |
| Document viewer | `frontend/src/components/modals/CvViewerModal.tsx` |
| Modal keyboard/focus behavior | `frontend/src/hooks/useModal.ts` |
| Frontend REST client | `frontend/src/services/api.ts` |
| API bootstrap and CORS | `backend/src/main.ts` |
| Member/file mapping, verification | `backend/src/cv/cv.service.ts` |
| CV endpoints | `backend/src/cv/cv.controller.ts` |
| Email transport and errors | `backend/src/mail/mail.service.ts` |
| Contact endpoint | `backend/src/contact/contact.controller.ts` |

## Source and document audit

`Developers_Profiles V2.docx` remains the primary source for FYP assignments and photo ownership:

| Member | Role | Responsibilities |
| --- | --- | --- |
| Syed Agha Shah Hussain | Team Leader & Developer | Team leadership, full-stack web application development, web integration |
| Muhammad Aamir | Developer | Database design/implementation/management and NLP for research data |
| Abdullah Ahmed | Developer | Researcher/publication scraping, mobile application development and backend connection |

New original CVs were found on resumption:

| Source | Owner | Public document |
| --- | --- | --- |
| `aamir cv.pdf` | Muhammad Aamir | `output/pdf/muhammad-aamir-public-cv.pdf` |
| `amir cv.pdf` | Muhammad Aamir | Byte-identical duplicate of the preceding source |
| `abdullah_ahmed_resume.pdf` | Abdullah Ahmed | `output/pdf/abdullah-ahmed-public-cv.pdf` |
| Original CV absent | Syed Agha Shah Hussain | Existing `output/pdf/syed-agha-shah-hussain-professional-profile.pdf` |

Aamir's CV documents his 2026 internship and web stack; Abdullah's documents academic projects, C++/Python/Dart/Flutter skills and Netacad certifications. CV statements are preserved as supplied and do not establish implementation status for Research Companion.

The original logo, DOCX and CVs are unchanged. Separate public CV copies remove Aamir's birth date/place/nationality/home label and Abdullah's private phone/email and unverified LinkedIn label. Embedded links and PDF metadata are removed from those public copies. Redactions remove text from the PDF content, not just cover it visually. They retain the original layout. Existing derived profile PDFs for the other members remain archived locally but are no longer served for Abdullah/Aamir.

`scripts/prepare_public_cvs.py` reproduces these copies with PyMuPDF. The existing profile generator is `scripts/generate_public_profiles.py` and is unnecessary for ordinary startup.

To replace a CV, review the original for personal information, make an approved public PDF copy, put it in `output/pdf`, and update the fixed mapping and metadata in `backend/src/cv/cv.service.ts`. Test preview/download/email bytes before release. Never place unpublished originals in `frontend/public`.

## Email setup

No SMTP credentials were present. The current Nodemailer JSON transport generates attachment previews locally; **no real external email has been delivered**. UI notifications explicitly say development preview. Development codes are returned only outside production. Verification state is in memory, expires after ten minutes, is member-bound, and is single-use. Wrong-code attempts are limited.

Create the backend configuration:

```powershell
Copy-Item backend/.env.example backend/.env
```

Set these values in **`D:\fyp\company\backend\.env`**, keeping the file private:

```dotenv
NODE_ENV=development
BACKEND_PORT=4174
FRONTEND_URL=http://localhost:4173
CV_STORAGE_DIR=../output/pdf
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-sender@gmail.com
SMTP_PASS=your-google-app-password
SMTP_FROM_NAME=AAA Nexus Technologies
SMTP_FROM_EMAIL=your-sender@gmail.com
CONTACT_RECIPIENT_EMAIL=your-approved-team-inbox@example.com
```

Gmail: enable two-step verification, create an app password in the Google account's security settings (where supported), and use it instead of the normal password. Workspace policies can disable app passwords; use another SMTP provider in that case. Keep sender email equal to the provider-approved identity. Restart the backend after editing `.env` (stop and restart `pnpm dev`). Never put SMTP values in Vite variables or screenshots.

To test actual delivery after setup: select one member, enter **your authorized test inbox**, request a code, obtain it from that inbox, verify, and send. Check the sender/provider logs and the recipient inbox including spam. SMTP acceptance is distinct from confirmed inbox receipt. Repeat for each member and inspect attachment names/content. No live test recipient has been authorized during this build.

Contact sends only to `CONTACT_RECIPIENT_EMAIL` (or the configured sender fallback); the visitor's address is Reply-To, not an arbitrary recipient.

### Authorized member forwarding

Public visitors must verify the destination inbox. For private member forwarding, configure a different random 32+ character secret per member using `TEAM_SEND_KEY_SYED`, `TEAM_SEND_KEY_AAMIR`, and `TEAM_SEND_KEY_ABDULLAH`. The optional endpoint is disabled without the corresponding secret. Never put keys in the frontend. A member uses their own key through a trusted REST client with:

```http
POST /api/cvs/abdullah-ahmed/forward
Authorization: Bearer <Abdullah's private key>
Content-Type: application/json

{"recipientEmail":"authorized-recruiter@example.com","subject":"Professional CV — Abdullah Ahmed","message":"Please find my CV attached."}
```

Each key authorizes only its fixed member ID. Use HTTPS, rotate keys, and share only with that member. This is a private API workflow; there is no public key entry form or member login system.

## Endpoints and security

- `GET /api/health`
- `GET /api/team`, `GET /api/team/:memberId`
- `GET /api/cvs/:memberId/metadata`, `/preview`, `/download`
- `POST /api/cvs/:memberId/request-verification`, `/send-email`, `/forward`
- `POST /api/contact`

Server-side DTO validation rejects unknown fields and oversized content. Files resolve through a fixed map, never a client path. Global throttling is 30 requests per endpoint/IP per minute. Forwarding requires a member-specific constant-time-checked secret. Subjects are sanitized, sender identity is fixed, and transport failures return a safe 503. CORS permits configured `FRONTEND_URL` origins. Logs omit message bodies, recipient emails, codes and credentials. For public production, configure SMTP and production mode, HTTPS, process supervision, and shared verification/rate storage if running multiple instances.

## Research Companion integration

The accessible `D:\fyp\documentation` folder contains specification documents, but no Research Companion application source or deployment URL. Its footer has **not** been modified and its backend, Oracle, NLP and scraper have not been touched. Company-site project status remains an academic workstream description.

In this site's `frontend/.env`, configure:

```dotenv
VITE_RESEARCH_COMPANION_URL=https://your-actual-research-companion-host
```

Restart Vite/rebuild to display the functional Visit Research Companion link. The URL is currently unknown; no fabricated link is used.

In the Research Companion frontend, locate the shared footer with `rg -n "footer|copyright|Developed by" src`, then inspect where that component is rendered by the shared layout. Copy the approved logo to its `public/aaa-nexus-logo.png`, set `VITE_COMPANY_WEBSITE_URL` in that frontend's environment, and add this within the existing footer:

```tsx
const companyUrl = import.meta.env.VITE_COMPANY_WEBSITE_URL;

{companyUrl && (
  <a href={companyUrl} target="_blank" rel="noreferrer"
     className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-cyan-400">
    <img src="/aaa-nexus-logo.png" alt="AAA Nexus Technologies" className="h-8 w-auto" />
    Designed & Developed by AAA Nexus Technologies
  </a>
)}
```

## Production

Deploy `frontend/dist` to a static host with SPA fallback. Set `VITE_API_URL=https://your-api-host/api` and the Research Companion URL before building. Deploy the NestJS `backend/dist` plus approved `output/pdf` files on a Node host; run from `backend` with `pnpm start:prod`, set environment variables and exact CORS origins. Keep the original documents outside public static hosting. No company database is required. This delivery runs locally; no hosted deployment was requested in the continuation brief.

## Acceptance evidence

See `screenshots/final/` and its `results.json` for browser checks and screenshots. `backend/src/cv/cv.service.spec.ts` tests document maps, path rejection, wrong-member verification, single-use codes, unauthorized forwarding and transport failure propagation. All current documents are one page, so previous/next correctly disable; the viewer supports multi-page PDFs when replacements are provided.

Remaining external dependencies: Syed's original CV, live SMTP/sender/contact inbox configuration, authorized live test recipient, Research Companion source and actual URL, and production hosting. Optional light mode is not implemented; the audited visual system is dark mode.

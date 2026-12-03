# Rapha Healthcare Facility

React renders the public pages, sign-in and registration, and the patient, doctor, and administrator dashboards. Express serves the API on Node.js locally and on Cloudflare Workers through Cloudflare’s Node HTTP adapter. The same SQL migrations create a local SQLite database or a Cloudflare D1 database.

| Folder | Contents |
| --- | --- |
| `frontend/` | React pages, dashboard components, Tailwind CSS, and existing site assets |
| `backend/` | Express routes, SQLite and D1 adapters, SQL migrations, and local demo data |

## Run on Windows

Use Node.js 22.18 or newer for local development. Run these commands from this folder in PowerShell.

```powershell
npm ci
npm run dev
```

Open [the homepage](http://127.0.0.1:5173/) or [the login page](http://127.0.0.1:5173/login.html). The development command starts React on port 5173 and Express on port 3001. Express initializes `backend/data/rapha.sqlite` on first run. Use **Ctrl+C** to stop both processes.

| Role | Demo email |
| --- | --- |
| Patient | `patient@rapha.local` |
| Doctor | `doctor@rapha.local` |
| Administrator | `admin@rapha.local` |

The demo password is `Demo@123`. Copy `backend/.env.example` to `backend/.env` to configure local SMTP, payment credentials, or a different SQLite file. Setting `SEED_DEMO=false` skips demo account creation for new local databases.

For a single Node.js server that serves the built React site and the API on port 3001, use `npm run build` and then `npm start`.

## Run with local Cloudflare D1

Use a Node.js version supported by the pinned Cloudflare CLI (22.23+, 24.22+, or 26.12+ within the corresponding major version). The UUID below identifies the local D1 database configured for development.

```powershell
$raphaLocalDb = '958da38a-d9f4-4a6c-844d-4b3f09c5075d'
Push-Location frontend
npx cf d1 migrations apply $raphaLocalDb --dir ../backend/migrations --local
npx cf d1 migrations apply $raphaLocalDb --dir ../backend/seed --table rapha_demo_migrations --local
Pop-Location
npm run cloudflare:dev
```

Open [the Worker login page](http://127.0.0.1:8787/login.html). The local D1 database has its own data. Copy `frontend/.dev.vars.example` to `frontend/.dev.vars` to configure optional integration credentials for this runtime.

## Deploy to Cloudflare

Start with an empty Cloudflare D1 database. The SQL files in `backend/migrations` create the app's tables and populate the default roles and service catalog. They require only the new D1 database.

1. Sign into your Cloudflare account and create a D1 database.

   ```powershell
   npx cf auth login
   npx cf d1 create --name rapha-healthcare
   ```

2. Set the D1 database ID returned by the CLI, then apply the schema and service catalog migrations.

   ```powershell
   $env:D1_DATABASE_ID = '<database UUID>'
   npx cf d1 migrations apply $env:D1_DATABASE_ID --dir backend/migrations
   ```

3. Create the first administrator with your own password.

   ```powershell
   $env:ADMIN_NAME = 'Your name'
   $env:ADMIN_EMAIL = 'admin@yourdomain.example'
   $env:ADMIN_PASSWORD = Read-Host 'Administrator password (at least 12 characters)' -MaskInput
   $raphaAdminDir = Join-Path $env:TEMP "rapha-admin-$([guid]::NewGuid())"
   New-Item -ItemType Directory -Path $raphaAdminDir | Out-Null
   $raphaAdminSql = Join-Path $raphaAdminDir '0001_admin.sql'
   node backend/src/admin-sql.js $raphaAdminSql
   Remove-Item Env:ADMIN_PASSWORD
   npx cf d1 migrations apply $env:D1_DATABASE_ID --dir $raphaAdminDir --table rapha_admin_migrations
   Remove-Item -LiteralPath $raphaAdminSql
   ```

4. Deploy the Express Worker and React assets. The CLI prints the site URL.

   ```powershell
   npm run cloudflare:deploy
   ```

The hosted database starts with roles and the service catalog. The demo users live in the separate local seed. The deployment script reads `D1_DATABASE_ID` from the environment on each run.

### Deploy from a connected Git repository

Set these values in the connected Worker's **Settings > Build** in Cloudflare.

| Setting | Value |
| --- | --- |
| Root directory | `rapha-react-express` |
| Build command | Leave blank |
| Deploy command | `npm run cloudflare:deploy` |
| Build variables and secrets | Add `D1_DATABASE_ID` with the UUID of the new D1 database initialized above |

The deploy command builds the React assets and Express Worker, then uploads them with the project's Cloudflare CLI (`cf`). Use a [Node.js version supported by `cf`](https://developers.cloudflare.com/cf/get-started/) for the build environment. Save the settings and retry the deployment once the updated commit is available in the connected branch.

## Integrations

- **Paystack** uses `PAYSTACK_SECRET_KEY` and returns to the patient dashboard. Set `PAYSTACK_CALLBACK_URL` to the deployed `/dashboards/patient.html` URL.
- **M-Pesa** uses the Daraja settings in the environment template. Set `DARAJA_CALLBACK_URL` to the public HTTPS `/api/mpesa_callback` URL and supply a random `DARAJA_CALLBACK_TOKEN` for callback verification.
- **Email** uses SMTP in local Node.js and an HTTPS Resend integration on Workers. For Workers, set `RESEND_API_KEY` and a verified `EMAIL_FROM` sender.

Configure hosted credentials as Worker secrets. Booking, records, and in-app notifications work with empty integration settings. The source project’s reports, facility settings, and lab-results screens contain placeholders.

[Cloudflare’s Express deployment guide](https://developers.cloudflare.com/workers/tutorials/deploy-an-express-app/) · [Cloudflare CLI reference](https://developers.cloudflare.com/cf/)

# Swaminarayan University — Admissions Portal (`applynow.swaminarayanuniversity.ac.in`)

React + Vite admissions portal built with React 19, Vite 8, and Oxlint.

## Development

```bash
npm ci
npm run dev
npm run lint
npm run build
```

## Production Deployment (GitHub Actions → cPanel VPS)

Pushes to `main` automatically run `npm ci`, `npm run lint`, `npm run build`, and sync `dist/` (including `public/.htaccess`) via FTPS using `.github/workflows/deploy.yml`.

### One-Time cPanel & GitHub Setup

1. **Create the subdomain in cPanel**
   - Open **cPanel → Domains → Create A New Domain**.
   - Enter `applynow.swaminarayanuniversity.ac.in` with **Share document root** unchecked (dedicated folder, separate from `public_html/applynow`).
   - Run **cPanel → Security → SSL/TLS Status → Run AutoSSL** once DNS resolves.

2. **Create a scoped FTP account in cPanel**
   - Open **cPanel → Files → FTP Accounts**.
   - Create an account (e.g. `applynow-deploy`) whose **Directory** points strictly to the `applynow.swaminarayanuniversity.ac.in` document root.

3. **Add GitHub Repository Secrets** (**Settings → Secrets and variables → Actions → Secrets**)
   - `FTP_SERVER`: `91.108.110.173` (or `srv2054785.hstgr.cloud`)
   - `FTP_USERNAME`: Full cPanel FTP login (e.g. `applynow-deploy@swaminarayanuniversity.ac.in`)
   - `FTP_PASSWORD`: Password for that FTP account

   *(Optional)* If using the main cPanel account instead of a directory-scoped FTP user, add a repository **Variable** (`FTP_SERVER_DIR`, e.g. `applynow.swaminarayanuniversity.ac.in/`). Default is `./`.

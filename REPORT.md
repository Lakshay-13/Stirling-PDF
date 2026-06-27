# REPORT

## Architecture and build notes

- Stirling PDF is a multi-module Gradle/Spring Boot application.
- The main backend app is `:stirling-pdf` under `app/core`.
- Shared backend configuration and models live in `app/common`.
- Proprietary/self-hosted features live in `app/proprietary`.
- The frontend editor is a Vite + React + TypeScript app under `frontend/editor`.
- The frontend theme is driven primarily by CSS variables in `frontend/editor/src/core/styles/theme.css`, with Mantine consuming those tokens through `frontend/editor/src/core/theme/mantineTheme.ts`.
- Brand assets are resolved through logo variants (`classic` vs `modern`) using:
  - `frontend/editor/src/core/constants/logo.ts`
  - `frontend/editor/src/core/hooks/useLogoVariant.ts`
  - `frontend/editor/src/core/hooks/useLogoAssets.ts`
- Dev workflow is task-based:
  - `task frontend:dev:proprietary`
  - `task backend:dev:proprietary`
  - `task frontend:check`
  - `task frontend:build:proprietary`
  - `task backend:build:fast`

## NextGen AI School branding cues applied

- Source style reference from `https://nextgenaischool.in`:
  - dark charcoal background
  - lavender/purple primary accent
  - green secondary accent
  - rounded cards
  - soft glow lighting
  - `Sora`-style headings and `Manrope`-style UI/body text

## Changes made

- Replaced modern logo, favicon, wordmark, login hero art, and related branded raster assets with NextGen-inspired assets.
- Switched the default logo mode from `classic` to `modern` so the signed-in app shell uses the updated branding by default.
- Added shared branding constants for the app title and page-title formatting.
- Updated document meta and auth page titles to `NextGen AI School PDF`.
- Rethemed the app lightly with:
  - purple primary palette
  - green accent palette
  - softer surfaces and borders
  - updated auth gradients, buttons, cards, and footer styling
  - `Manrope` body font and `Sora` heading font
- Updated static backend-served pages:
  - API landing page
  - mobile upload page
  - manifests/webmanifest
- Preserved layout and route structure. No PDF workflow logic was redesigned.
- Added Railway deployment support using the embedded production Docker image via `railway.toml`.
- Bridged Railway's injected `PORT` env var to Spring Boot's `SERVER_PORT` inside container startup.
- Updated container healthchecks to follow `PORT`/`SERVER_PORT` instead of assuming port `8080`.
- Extended the production Docker runtime so it installs `rar` when the package is available on the target architecture and otherwise continues safely.
- Added a root `.env.example` with production-oriented variables for Railway/custom-domain setup.
- Added a Railway-aware backend URL fallback so server-generated URLs use `RAILWAY_PUBLIC_DOMAIN` when `system.backendUrl` is not explicitly configured.
- Disabled self-service signup in the proprietary auth flow and backend registration endpoint so user creation is invite/admin-only.
- Changed the default SSO posture to invite-only by disabling OAuth2/SAML auto-user creation and enabling registration blocking in the default settings template.
- Prepared Railway env defaults for:
  - `lakshaychawla13@gmail.com` as the initial admin username
  - `pdf.nextgenaischool.in` as the public app URL
  - persistent local document storage rooted at `/configs/storage`
- Configured the live Railway service to:
  - deploy from `Lakshay-13/Stirling-PDF` on branch `feat/nextgen-branding`
  - persist app data on a Railway volume mounted at `/configs`
  - expose the generated Railway URL and the custom domain `pdf.nextgenaischool.in`

## Files modified

- Backend config/default branding:
  - `app/common/src/main/java/stirling/software/common/model/ApplicationProperties.java`
  - `app/core/src/main/resources/settings.yml.template`
- Backend static pages/manifests/assets:
  - `app/core/src/main/resources/static/api-landing.html`
  - `app/core/src/main/resources/static/mobile-upload.html`
  - `app/core/src/main/resources/static/manifest.json`
  - `app/core/src/main/resources/static/site.webmanifest`
  - `app/core/src/main/resources/static/api-wordmark.svg`
  - `app/core/src/main/resources/static/apple-touch-icon.png`
  - `app/core/src/main/resources/static/favicon-16x16.png`
  - `app/core/src/main/resources/static/favicon-32x32.png`
  - `app/core/src/main/resources/static/favicon.ico`
  - `app/core/src/main/resources/static/favicon.png`
  - `app/core/src/main/resources/static/favicon.svg`
  - `app/core/src/main/resources/static/mstile-70x70.png`
  - `app/core/src/main/resources/static/mstile-144x144.png`
  - `app/core/src/main/resources/static/mstile-150x150.png`
  - `app/core/src/main/resources/static/mstile-310x150.png`
  - `app/core/src/main/resources/static/mstile-310x310.png`
- Frontend app/theme code:
  - `frontend/editor/src/core/constants/branding.ts`
  - `frontend/editor/src/core/components/shared/Footer.tsx`
  - `frontend/editor/src/core/hooks/useDocumentMeta.ts`
  - `frontend/editor/src/core/pages/HomePage.tsx`
  - `frontend/editor/src/core/styles/index.css`
  - `frontend/editor/src/core/styles/theme.css`
  - `frontend/editor/src/core/theme/mantineTheme.ts`
  - `frontend/editor/src/proprietary/routes/InviteAccept.tsx`
  - `frontend/editor/src/proprietary/routes/Landing.tsx`
  - `frontend/editor/src/proprietary/routes/Login.tsx`
  - `frontend/editor/src/proprietary/routes/Signup.tsx`
  - `frontend/editor/src/proprietary/routes/login/LoginHeader.tsx`
- Frontend auth shell/assets:
  - `frontend/shared/auth/ui/AuthShell.module.css`
  - `frontend/shared/auth/ui/auth-theme.css`
  - `frontend/shared/auth/ui/auth.css`
  - `frontend/shared/assets/login/Firstpage.png`
  - `frontend/shared/assets/login/LoginBackgroundPanel.png`
  - `frontend/shared/assets/login/LoginLightModeHeader.svg`
- Frontend public manifests/assets:
  - `frontend/editor/public/manifest.json`
  - `frontend/editor/public/modern-logo/Firstpage.png`
  - `frontend/editor/public/modern-logo/LoginDarkModeHeader.svg`
  - `frontend/editor/public/modern-logo/StirlingPDFLogoBlackText.svg`
  - `frontend/editor/public/modern-logo/StirlingPDFLogoGreyText.svg`
  - `frontend/editor/public/modern-logo/StirlingPDFLogoNoTextDark.svg`
  - `frontend/editor/public/modern-logo/StirlingPDFLogoNoTextLight.svg`
  - `frontend/editor/public/modern-logo/StirlingPDFLogoWhiteText.svg`
  - `frontend/editor/public/modern-logo/favicon.ico`
  - `frontend/editor/public/modern-logo/logo-tooltip.svg`
  - `frontend/editor/public/modern-logo/logo192.png`
  - `frontend/editor/public/modern-logo/logo512.png`
- Frontend package changes:
  - `frontend/package.json`
  - `frontend/package-lock.json`
- Deployment/runtime:
  - `.gitignore`
  - `.env.example`
  - `railway.toml`
  - `scripts/init.sh`
  - `docker/embedded/Dockerfile`
  - `docker/embedded/Dockerfile.fat`
  - `docker/backend/Dockerfile`
  - `app/common/src/main/java/stirling/software/common/configuration/AppConfig.java`
  - `app/common/src/test/java/stirling/software/common/configuration/AppConfigTest.java`
- Auth lockdown:
  - `app/proprietary/src/main/java/stirling/software/proprietary/security/controller/api/UserController.java`
  - `app/proprietary/src/test/java/stirling/software/proprietary/security/controller/api/UserControllerTest.java`
  - `frontend/editor/src/proprietary/routes/Signup.tsx`

## Verification completed

- Frontend dependency install completed successfully on Node `22.23.1`.
- `task frontend:check` passed.
  - Editor tests: `92` files, `901` tests passed.
  - Portal tests: `3` files, `7` tests passed.
- `task frontend:build:proprietary` passed.
- `task backend:build:fast` passed.
- Dev servers were started successfully:
  - backend: `http://localhost:8080`
  - frontend: `http://localhost:5173`
- Live browser verification completed on:
  - login page
  - signed-in home shell
- `./gradlew :common:test --tests stirling.software.common.configuration.AppConfigTest` passed.
- `./gradlew :proprietary:test --tests stirling.software.proprietary.security.controller.api.UserControllerTest` passed.
- Production Docker image build passed:
  - `docker build --progress=plain -t stirling-pdf-railway-test -f docker/embedded/Dockerfile .`
- Production container boot passed with Railway-style port injection:
  - container started with `PORT=8090`
  - health endpoint returned `{"version":"2.13.2","status":"UP"}`
  - app startup log confirmed `Stirling-PDF running on port: 8090`
  - initial admin seed confirmed as `lakshaychawla13@gmail.com`
- Railway production deployment passed:
  - service: `pdf-nextgenaischool-in`
  - preview URL: `https://pdf-nextgenaischool-in-production.up.railway.app`
  - health endpoint returned `{"version":"2.13.2","status":"UP"}`
  - live startup logs confirmed:
    - `Admin user created: lakshaychawla13@gmail.com`
    - `Started SPDFApplication`
    - `Stirling-PDF running on port: 8080`
  - Railway custom domain created: `pdf.nextgenaischool.in`
  - DNS still must be added at the registrar/DNS host:
    - `CNAME  pdf  -> x4qndgd0.up.railway.app`
    - `TXT    _railway-verify.pdf  -> railway-verify=695f50fb121d90dc870938216f358f8beb1e2ebffef90b87d594027eba36186c`

## Notes from the validated environments

- The branding changes did not break the React/Vite frontend, the Spring Boot backend startup, or the production Docker image build.
- The bare-metal local dev environment is still missing some optional external backend tools, so Stirling disabled the related features at runtime there:
  - `weasyprint`
  - `unoconvert`
  - `ebook-convert`
  - `rar`
  - Python OpenCV support
- Those missing tools are environment/dependency issues, not caused by the UI customization.
- The Railway-target production container now bundles and verified startup with:
  - `weasyprint`
  - `unoconvert`
  - `ebook-convert`
  - `ocrmypdf`
  - Python OpenCV support
- `rar` is installed automatically when the base distro exposes a valid package candidate. On the validated local arm64 Docker build it is unavailable, so PDF-to-CBR remains architecture/package-repo dependent.

## How to run the customized version

### Prerequisites used for the validated run

- Java `25`
- Node `22`
- npm `10`
- Task `3.51.1`

### Install dependencies

```bash
cd "/Users/lakshaychawla/Downloads/NAS/CODES/Personal Projects/pdf/Stirling-PDF"
PUPPETEER_SKIP_DOWNLOAD=1 PATH="/opt/homebrew/opt/node@22/bin:/opt/homebrew/bin:$PATH" task frontend:install
cd engine
uv sync
```

### Run backend and frontend in development mode

```bash
cd "/Users/lakshaychawla/Downloads/NAS/CODES/Personal Projects/pdf/Stirling-PDF"
JAVA_HOME="/opt/homebrew/opt/openjdk@25/libexec/openjdk.jdk/Contents/Home" \
PATH="/opt/homebrew/opt/openjdk@25/bin:/opt/homebrew/bin:$PATH" \
task backend:dev:proprietary PORT=8080 SECURITY_ENABLELOGIN=true
```

```bash
cd "/Users/lakshaychawla/Downloads/NAS/CODES/Personal Projects/pdf/Stirling-PDF"
PATH="/opt/homebrew/opt/node@22/bin:/opt/homebrew/bin:$PATH" \
task frontend:dev:proprietary PORT=5173 BACKEND_URL=http://localhost:8080
```

### Run the production-style Railway preview locally

```bash
cd "/Users/lakshaychawla/Downloads/NAS/CODES/Personal Projects/pdf/Stirling-PDF"
docker build --progress=plain -t stirling-pdf-railway-test -f docker/embedded/Dockerfile .
docker run --rm --name stirling-pdf-railway-preview \
  -p 8090:8090 \
  -v "$(pwd)/railway-preview-configs:/configs" \
  -e PORT=8090 \
  -e SECURITY_ENABLELOGIN=true \
  -e SECURITY_INITIALLOGIN_USERNAME=lakshaychawla13@gmail.com \
  -e SECURITY_INITIALLOGIN_PASSWORD='<set-admin-password>' \
  -e SECURITY_OAUTH2_AUTOCREATEUSER=false \
  -e SECURITY_OAUTH2_BLOCKREGISTRATION=true \
  -e SECURITY_SAML2_AUTOCREATEUSER=false \
  -e SECURITY_SAML2_BLOCKREGISTRATION=true \
  -e SYSTEM_BACKENDURL=http://localhost:8090 \
  -e SYSTEM_FRONTENDURL=http://localhost:8090 \
  -e STORAGE_ENABLED=true \
  -e STORAGE_PROVIDER=local \
  -e STORAGE_LOCAL_BASEPATH=/configs/storage \
  stirling-pdf-railway-test
```

Preview URL:

```text
http://localhost:8090/login
```

Preview credentials:

```text
username: lakshaychawla13@gmail.com
password: use the SECURITY_INITIALLOGIN_PASSWORD value you provide at startup
```

### Deploy to Railway

```text
1. Create a Railway service from this repo root.
2. Railway will pick up `railway.toml` and build `docker/embedded/Dockerfile`.
3. Add a persistent volume mounted at `/configs`.
4. Set `SECURITY_INITIALLOGIN_USERNAME=lakshaychawla13@gmail.com`.
5. Set `SECURITY_INITIALLOGIN_PASSWORD` in Railway directly; do not commit the real password to git.
6. Set `SECURITY_OAUTH2_AUTOCREATEUSER=false`, `SECURITY_OAUTH2_BLOCKREGISTRATION=true`, `SECURITY_SAML2_AUTOCREATEUSER=false`, and `SECURITY_SAML2_BLOCKREGISTRATION=true`.
7. Set `STORAGE_ENABLED=true`, `STORAGE_PROVIDER=local`, and `STORAGE_LOCAL_BASEPATH=/configs/storage`.
8. Set `SYSTEM_BACKENDURL` and `SYSTEM_FRONTENDURL` to `https://pdf.nextgenaischool.in`.
9. Connect the service source to `Lakshay-13/Stirling-PDF` on branch `feat/nextgen-branding` for auto deploys on push.
10. Add these DNS records before using the custom domain:
    - `CNAME  pdf  -> x4qndgd0.up.railway.app`
    - `TXT    _railway-verify.pdf  -> railway-verify=695f50fb121d90dc870938216f358f8beb1e2ebffef90b87d594027eba36186c`
```

### Optional verification commands

```bash
cd "/Users/lakshaychawla/Downloads/NAS/CODES/Personal Projects/pdf/Stirling-PDF"
PATH="/opt/homebrew/opt/node@22/bin:/opt/homebrew/bin:$PATH" PUPPETEER_SKIP_DOWNLOAD=1 task frontend:check
JAVA_HOME="/opt/homebrew/opt/openjdk@25/libexec/openjdk.jdk/Contents/Home" \
PATH="/opt/homebrew/opt/openjdk@25/bin:/opt/homebrew/bin:$PATH" \
task backend:build:fast
PATH="/opt/homebrew/opt/node@22/bin:/opt/homebrew/bin:$PATH" task frontend:build:proprietary
```

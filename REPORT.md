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

## Notes from the validated local environment

- The branding changes did not break the React/Vite frontend or the Spring Boot backend startup.
- This local environment is still missing some optional external backend tools, so Stirling disabled the related features at runtime:
  - `weasyprint`
  - `unoconvert`
  - `ebook-convert`
  - `rar`
  - Python OpenCV support
- Those missing tools are environment/dependency issues, not caused by the UI customization.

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

### Optional verification commands

```bash
cd "/Users/lakshaychawla/Downloads/NAS/CODES/Personal Projects/pdf/Stirling-PDF"
PATH="/opt/homebrew/opt/node@22/bin:/opt/homebrew/bin:$PATH" PUPPETEER_SKIP_DOWNLOAD=1 task frontend:check
JAVA_HOME="/opt/homebrew/opt/openjdk@25/libexec/openjdk.jdk/Contents/Home" \
PATH="/opt/homebrew/opt/openjdk@25/bin:/opt/homebrew/bin:$PATH" \
task backend:build:fast
PATH="/opt/homebrew/opt/node@22/bin:/opt/homebrew/bin:$PATH" task frontend:build:proprietary
```

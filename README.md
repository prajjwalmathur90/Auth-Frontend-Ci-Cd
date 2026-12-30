# Back4App Authentication App

A small React + Vite authentication app using the official Parse JavaScript SDK and Back4App Parse Server. Parse manages the user session; this app does not implement its own token or browser-storage authentication.

## Requirements

- Node.js 18, 20, or 22 (recommended by the Parse SDK)
- A Back4App account and Parse application

## Create a Back4App application

1. Sign in to [Back4App](https://www.back4app.com/) and create a new Parse application.
2. Open the app's **App Settings → Security & Keys** page.
3. Copy the **Application ID** and **JavaScript Key**. Do not use or expose the Master Key.
4. Use the Parse Server URL shown in the app settings. For the standard Back4App endpoint, this is `https://parseapi.back4app.com/`.
5. Repeat for separate development, staging, and production apps if you want each environment to have an isolated user database.

## Configure environment variables

Configure your Back4App credentials per environment (all `.env*` files are ignored by Git):

- `.env` for local `npm run dev`
- `.env.staging` for `npm run build:staging` (used by `.github/workflows/preprod.yml`)
- `.env.production` for `npm run build` and `npm run build:production` (used by `.github/workflows/production.yml`)

Each file must define:

```dotenv
VITE_PARSE_APPLICATION_ID=your-application-id
VITE_PARSE_JAVASCRIPT_KEY=your-javascript-key
VITE_PARSE_SERVER_URL=https://parseapi.back4app.com/
```

Vite loads `.env` first and overrides values with `.env.[mode]` when building in `staging` or `production` mode. It exposes `VITE_` variables in the browser bundle—use only the public JavaScript Key, never the Back4App Master Key. For CI/CD and hosting deployments, configure these values in your GitHub Environment secrets (`Pre-Prod` / `Production`) and hosting provider environment settings.

Replace the placeholder values in `.env.staging` and `.env.production` with credentials for the corresponding Back4App apps before running local builds.

## Install and run

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
npm run build:staging
npm run build:production
```

The default and production builds use Vite's `production` mode. The staging script selects `staging` mode. Build output is written to `dist/`.

## Authentication behavior

- Signup uses the email address as both the Parse username and email.
- Successful signup signs the user in and opens the dashboard.
- The dashboard is restricted to a current Parse user.
- Sign out calls `Parse.User.logOut()` before returning to the login page.

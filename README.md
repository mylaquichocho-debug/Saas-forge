# SaaS Forge Monorepo (TypeScript)

Welcome to the SaaS Forge project! This is a monorepo powered by `pnpm` workspaces and TypeScript.

## Structure

- `backend/`: Node.js/Express backend (TypeScript).
- `frontend/`: React/Vite frontend (TypeScript/SWC).
- `shared/`: Shared logic and types (TypeScript).
- `tests/`: End-to-end and integration tests.
- `landing/`: Marketing landing page (React/Vite).

## Tech Stack

- **Monorepo:** pnpm workspaces
- **Backend:** Node.js, Express, tsx (dev), tsc (build)
- **Frontend:** React, Vite, SWC
- **Language:** TypeScript throughout
- **CI/CD:** GitHub Actions

## Getting Started

1.  **Install dependencies:**
    ```bash
    pnpm install
    ```

2.  **Run development servers:**

    - **Backend:**
      ```bash
      pnpm --filter @saas-forge/backend dev
      ```
    - **Frontend:**
      ```bash
      pnpm --filter @saas-forge/frontend dev
      ```

    Or run all in parallel (requires root `dev` script):
    ```bash
    pnpm dev
    ```

## Scripts

- `pnpm build`: Build all packages.
- `pnpm install`: Install and link all dependencies.

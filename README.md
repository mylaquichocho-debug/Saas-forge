# SaaS Forge Monorepo

Welcome to the SaaS Forge project! This is a monorepo powered by `pnpm` workspaces.

## Structure

- `apps/api`: Express.js backend.
- `apps/web`: React/Vite frontend.
- `packages/shared`: Shared logic and types.

## Getting Started

1.  **Install dependencies:**
    ```bash
    pnpm install
    ```

2.  **Run development servers:**

    - **API:**
      ```bash
      pnpm --filter @saas-forge/api dev
      ```
    - **Web:**
      ```bash
      pnpm --filter @saas-forge/web dev
      ```

    Or run both from the root (if you have a runner configured):
    ```bash
    pnpm dev
    ```

## Technology Stack

- **Monorepo:** pnpm workspaces
- **Backend:** Node.js, Express
- **Frontend:** React, Vite
- **Language:** JavaScript/TypeScript (configured for ESM)
- **CI/CD:** GitHub Actions

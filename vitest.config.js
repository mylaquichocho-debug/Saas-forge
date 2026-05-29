import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react-swc';
import path from 'path';
export default defineConfig({
    plugins: [react()],
    test: {
        environment: 'node',
        globals: true,
        alias: {
            '@saas-forge/shared': path.resolve(__dirname, './shared/src/index.ts'),
        },
    },
});
//# sourceMappingURL=vitest.config.js.map

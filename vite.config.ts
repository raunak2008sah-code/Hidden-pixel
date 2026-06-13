import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  const repositoryName = env.GITHUB_REPOSITORY?.split('/').pop();
  const isGitHubPagesBuild = env.GITHUB_PAGES === 'true' || env.DEPLOY_TARGET === 'github-pages';
  const base = env.VITE_BASE_PATH || (isGitHubPagesBuild && repositoryName ? `/${repositoryName}/` : '/');

  return {
    base,
    plugins: [react()],
    build: {
      cssCodeSplit: true,
      modulePreload: true,
      sourcemap: false,
      target: 'es2020',
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
              return 'react';
            }

            if (id.includes('node_modules/lucide-react')) {
              return 'icons';
            }

            return undefined;
          }
        }
      }
    }
  };
});

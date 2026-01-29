import { defineConfig } from 'vite';

export default defineConfig({
  // Set base path for GitHub Pages
  // Change 'DeployWebXR' to match your repository name
  base: '/DeployWebXR/',
  build: {
    outDir: 'dist',
  },
});

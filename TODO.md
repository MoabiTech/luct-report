# Deployment Steps for Vercel

1. Ensure Vercel CLI is installed (done).
2. Log in to Vercel: Run `vercel login` in the terminal and follow the browser prompt.
3. Deploy the project: Run `vercel deploy` in the luct-report directory.
4. For production deployment: Run `vercel --prod` after initial deploy.

Note: The project has been restructured for Vercel full-stack deployment:
- Frontend built to dist/
- API endpoints in api/ as serverless functions
- Frontend URLs updated to use /api/ paths

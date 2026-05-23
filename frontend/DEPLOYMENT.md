# Deployment Guide

## Production Build

### 1. Build the Frontend

```bash
cd frontend
npm run build
```

This creates an optimized production build in the `dist/` folder.

### 2. Preview Locally

```bash
npm run preview
```

Test the production build locally before deploying.

## Deployment Options

### Option 1: Vercel (Recommended for Frontend)

1. **Install Vercel CLI**
```bash
npm install -g vercel
```

2. **Deploy**
```bash
cd frontend
vercel
```

3. **Configure Environment**
- Set `VITE_API_URL` to your backend URL
- Example: `https://your-backend.herokuapp.com`

4. **Production Deploy**
```bash
vercel --prod
```

### Option 2: Netlify

1. **Install Netlify CLI**
```bash
npm install -g netlify-cli
```

2. **Build and Deploy**
```bash
cd frontend
npm run build
netlify deploy --prod --dir=dist
```

3. **Configure Redirects**

Create `frontend/public/_redirects`:
```
/api/*  https://your-backend.herokuapp.com/api/:splat  200
/*      /index.html  200
```

### Option 3: AWS S3 + CloudFront

1. **Build**
```bash
npm run build
```

2. **Upload to S3**
```bash
aws s3 sync dist/ s3://your-bucket-name --delete
```

3. **Configure CloudFront**
- Point to S3 bucket
- Set default root object: `index.html`
- Configure error pages: 404 → /index.html (for SPA routing)

4. **API Proxy**
- Use API Gateway or CloudFront behaviors to proxy `/api/*` to backend

### Option 4: Docker

1. **Create Dockerfile**

`frontend/Dockerfile`:
```dockerfile
# Build stage
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

2. **Create nginx.conf**

`frontend/nginx.conf`:
```nginx
server {
    listen 80;
    server_name _;
    root /usr/share/nginx/html;
    index index.html;

    # API proxy
    location /api/ {
        proxy_pass http://backend:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    # SPA routing
    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

3. **Build and Run**
```bash
docker build -t ai-marketing-frontend .
docker run -p 80:80 ai-marketing-frontend
```

### Option 5: Static Hosting (GitHub Pages, GitLab Pages)

1. **Update vite.config.js**
```javascript
export default defineConfig({
  plugins: [react()],
  base: '/your-repo-name/', // For GitHub Pages
  server: {
    port: 5173,
    proxy: {
      "/api": {
        target: "https://your-backend.herokuapp.com",
        changeOrigin: true,
      },
    },
  },
});
```

2. **Build**
```bash
npm run build
```

3. **Deploy to GitHub Pages**
```bash
npm install -g gh-pages
gh-pages -d dist
```

## Environment Variables

### Development (.env.development)
```env
VITE_API_URL=http://127.0.0.1:5000
```

### Production (.env.production)
```env
VITE_API_URL=https://your-backend-domain.com
```

### Usage in Code
```javascript
const API_BASE = import.meta.env.VITE_API_URL || "/api";
```

## Backend Deployment

The frontend needs a backend API. Deploy the backend separately:

### Heroku (Backend)
```bash
cd ..  # Go to root directory
heroku create your-app-name
heroku addons:create mongolab:sandbox
git push heroku main
```

### Railway (Backend)
1. Connect GitHub repo
2. Add MongoDB plugin
3. Set environment variables
4. Deploy automatically

### Render (Backend)
1. Create new Web Service
2. Connect GitHub repo
3. Add MongoDB database
4. Set environment variables
5. Deploy

## CORS Configuration

Update backend `server/index.js`:

```javascript
app.use(cors({
  origin: [
    'http://127.0.0.1:5173',
    'http://localhost:5173',
    'https://your-frontend-domain.vercel.app',
    'https://your-frontend-domain.netlify.app'
  ],
  credentials: true
}));
```

## Security Checklist

- [ ] Use HTTPS in production
- [ ] Set secure JWT secret (not "dev-only-secret")
- [ ] Configure CORS properly
- [ ] Enable rate limiting on backend
- [ ] Validate all user inputs
- [ ] Use environment variables for secrets
- [ ] Enable CSP headers
- [ ] Set secure cookie flags
- [ ] Implement request size limits
- [ ] Add authentication timeouts

## Performance Optimization

### 1. Code Splitting
```javascript
// Lazy load pages
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const AuthPage = lazy(() => import('./pages/AuthPage'));
```

### 2. Image Optimization
- Use WebP format
- Compress images
- Use responsive images
- Lazy load images

### 3. Bundle Analysis
```bash
npm install -D rollup-plugin-visualizer
```

Add to `vite.config.js`:
```javascript
import { visualizer } from 'rollup-plugin-visualizer';

export default defineConfig({
  plugins: [
    react(),
    visualizer({ open: true })
  ]
});
```

### 4. CDN for Static Assets
- Upload images to CDN
- Use CDN URLs in code
- Enable caching headers

## Monitoring

### 1. Error Tracking (Sentry)
```bash
npm install @sentry/react
```

```javascript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "your-sentry-dsn",
  environment: import.meta.env.MODE,
});
```

### 2. Analytics (Google Analytics)
```bash
npm install react-ga4
```

```javascript
import ReactGA from "react-ga4";

ReactGA.initialize("G-XXXXXXXXXX");
```

### 3. Performance Monitoring
- Use Lighthouse CI
- Monitor Core Web Vitals
- Track bundle size
- Monitor API response times

## CI/CD Pipeline

### GitHub Actions

`.github/workflows/deploy.yml`:
```yaml
name: Deploy Frontend

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node
        uses: actions/setup-node@v3
        with:
          node-version: '20'
          
      - name: Install dependencies
        working-directory: ./frontend
        run: npm ci
        
      - name: Build
        working-directory: ./frontend
        run: npm run build
        env:
          VITE_API_URL: ${{ secrets.API_URL }}
          
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          working-directory: ./frontend
```

## Health Checks

### Frontend Health Check
Create `frontend/public/health.json`:
```json
{
  "status": "ok",
  "version": "1.0.0",
  "timestamp": "2024-01-01T00:00:00Z"
}
```

### Backend Health Check
Already implemented at `/api/health`

## Rollback Strategy

### Vercel
```bash
vercel rollback
```

### Docker
```bash
docker tag ai-marketing-frontend:latest ai-marketing-frontend:backup
docker pull ai-marketing-frontend:previous
docker run -p 80:80 ai-marketing-frontend:previous
```

### Git-based
```bash
git revert HEAD
git push origin main
```

## Post-Deployment Checklist

- [ ] Test authentication flow
- [ ] Verify API connectivity
- [ ] Check all 5 features work
- [ ] Test CSV export
- [ ] Verify MongoDB connection
- [ ] Test on mobile devices
- [ ] Check browser console for errors
- [ ] Verify HTTPS is working
- [ ] Test sign up/sign in
- [ ] Verify campaign save/load
- [ ] Check responsive design
- [ ] Test all buttons and forms
- [ ] Verify email generation
- [ ] Test lead scoring
- [ ] Check proposal generation

## Troubleshooting

### Issue: API calls fail in production
**Solution**: Check CORS configuration and API URL

### Issue: 404 on page refresh
**Solution**: Configure server to serve index.html for all routes

### Issue: Environment variables not working
**Solution**: Rebuild after changing .env files

### Issue: Large bundle size
**Solution**: Implement code splitting and lazy loading

### Issue: Slow initial load
**Solution**: Enable compression, use CDN, optimize images

## Cost Estimation

### Free Tier Options
- **Frontend**: Vercel/Netlify (free tier)
- **Backend**: Railway/Render (free tier)
- **Database**: MongoDB Atlas (free tier - 512MB)
- **Total**: $0/month

### Paid Options
- **Frontend**: Vercel Pro ($20/month)
- **Backend**: Heroku Hobby ($7/month)
- **Database**: MongoDB Atlas M10 ($57/month)
- **CDN**: Cloudflare (free)
- **Total**: ~$84/month

## Support

For deployment issues:
1. Check documentation files
2. Review error logs
3. Test locally first
4. Verify environment variables
5. Check CORS configuration

---

**Ready to deploy!** Choose your preferred platform and follow the steps above.

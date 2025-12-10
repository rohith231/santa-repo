# Santa4You - Deployment Guide

## Quick Start

### Prerequisites
- Node.js 18+
- Supabase account (free tier available)
- Vercel account (optional, for deployment)

### Step 1: Clone/Create Project
The project is already set up in your v0 workspace. All files are ready to use.

### Step 2: Configure Environment Variables

Set these variables in your Vercel project (or .env.local for local development):

\`\`\`bash
# Supabase URLs and Keys (from Supabase dashboard)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
\`\`\`

### Step 3: Create Database Schema

1. Go to Supabase Dashboard
2. Select your project
3. Go to SQL Editor
4. Create new query
5. Copy-paste the entire contents of `scripts/001_init_schema.sql`
6. Click "Run"

The tables will be created automatically:
- `delivery_customers`
- `wishlists`
- `gifts_for_santa`
- `two_factor_codes`
- `santa_locations`

### Step 4: Run Locally

\`\`\`bash
npm install
npm run dev
\`\`\`

Open http://localhost:3000

### Step 5: Deploy to Vercel

\`\`\`bash
# Push to GitHub (optional)
git push origin main

# Deploy via Vercel CLI
vercel
\`\`\`

## Production Checklist

- [ ] Environment variables configured
- [ ] Database schema created
- [ ] HTTPS enabled (automatic on Vercel)
- [ ] Error logging configured
- [ ] 2FA email service ready (optional)
- [ ] Monitoring/analytics enabled
- [ ] Backup strategy in place

## Local Development

### Running the App
\`\`\`bash
npm run dev
\`\`\`

Server runs on http://localhost:3000

### Database Inspection
Visit Supabase dashboard to view tables and data in real-time

### API Testing
Use cURL or Postman:

\`\`\`bash
# Create customer
curl -X POST http://localhost:3000/api/customers/create \\
  -H "Content-Type: application/json" \\
  -d '{
    "email": "test@example.com",
    "street_address": "123 Main St",
    "city": "New York",
    "state": "NY"
  }'

# Get customer
curl http://localhost:3000/api/customers/get?email=test@example.com

# Request 2FA code
curl -X POST http://localhost:3000/api/2fa/request \\
  -H "Content-Type: application/json" \\
  -d '{
    "customer_id": "uuid-here",
    "email": "test@example.com"
  }'
\`\`\`

### Debugging

**Check console logs:**
- Browser: F12 → Console tab
- Server: Watch terminal where npm run dev is running

**Check 2FA codes:**
- Open browser Console (F12)
- Look for red `[SIMULATED EMAIL]` message
- Copy the 6-digit code

**Database inspection:**
- Go to Supabase Dashboard
- Click on your project
- Browse Tables section

## Troubleshooting

### "Customer not found" error
**Solution:** Ensure customer was created successfully before trying to fetch data

### "Invalid or expired verification code"
**Solution:** 2FA codes expire after 15 minutes. Request a new one.

### "Failed to connect to database"
**Solution:** 
1. Verify environment variables are set correctly
2. Check Supabase project is active
3. Verify IP address is whitelisted (if needed)

### 2FA code not showing in console
**Solution:**
1. Open DevTools (F12)
2. Click Console tab
3. Request code again
4. Look for red text with [SIMULATED EMAIL]

### Changes not saving to database
**Solution:**
1. Check network tab in DevTools (F12 → Network)
2. Verify API returns 200 status
3. Check Supabase connection
4. Run init schema script again

## Vercel Deployment Steps

### 1. Connect GitHub Repository
\`\`\`bash
git init
git add .
git commit -m "Initial commit"
git remote add origin your-github-repo
git push -u origin main
\`\`\`

### 2. Import to Vercel
- Go to vercel.com
- Click "New Project"
- Select your GitHub repository
- Configure environment variables
- Click "Deploy"

### 3. Verify Deployment
- Visit your live URL
- Test address entry
- Test wishlist creation
- Check 2FA in browser console

## Performance Optimization

### Frontend
- Automatic code splitting with Next.js
- Image optimization via Next.js Image
- CSS-in-JS optimized by Tailwind
- API caching with SWR (can be added)

### Backend
- Database indexes on common queries
- Efficient response payloads
- Connection pooling via Supabase
- Serverless scaling on Vercel

### Database
- Normalized schema design
- Proper indexing strategy
- Unused columns cleanup
- Archival of old 2FA codes (future)

## Monitoring & Alerts

### Recommended Setup
- Vercel Analytics (included)
- Supabase Logs monitoring
- Error tracking (e.g., Sentry)
- Email alerts for failures

### Key Metrics
- API response time
- Database query performance
- Error rate
- Customer conversion rate

## Backup & Recovery

### Database Backups
Supabase provides automatic backups on Pro plan. Free tier has limited backups.

**To manually backup:**
\`\`\`bash
# Export via Supabase dashboard
# Settings → Database → Backups
\`\`\`

### Recovery Process
1. Contact Supabase support for restore
2. Or manually restore from backup file
3. Re-run schema script if needed

## Security Hardening

### Additional Measures
1. **Rate limiting**: Add to Vercel middleware
2. **Email verification**: Integrate SendGrid/Resend
3. **Analytics**: Enable Vercel Analytics
4. **Monitoring**: Set up error tracking
5. **SSL certificates**: Automatic on Vercel
6. **DDoS protection**: Vercel includes protection

### API Security
- Add API key authentication (future)
- Implement rate limiting per IP
- Add CORS restrictions
- Use HTTPS only (automatic on Vercel)
- Regular security audits

## Maintenance

### Regular Tasks
- Monitor error logs daily
- Check database growth monthly
- Archive old 2FA codes quarterly
- Update dependencies quarterly
- Security patches as needed

### Database Cleanup
\`\`\`sql
-- Archive old 2FA codes (run periodically)
DELETE FROM two_factor_codes 
WHERE expires_at < NOW() - INTERVAL '30 days';
\`\`\`

## Cost Estimation

### Supabase (Free Tier includes)
- 500 MB database storage
- 2 GB file storage
- 1 Million monthly API requests
- Automatic backups

### Vercel (Free Tier includes)
- Unlimited deployments
- Serverless functions
- Edge network (Hono)
- 0.5 GB bandwidth/month

**Upgrade when you outgrow free tier**

## Support & Resources

- **Supabase Docs**: https://supabase.com/docs
- **Next.js Docs**: https://nextjs.org/docs
- **Vercel Docs**: https://vercel.com/docs
- **Community**: Stack Overflow, GitHub Discussions

## FAQ

**Q: Can I use a different database?**
A: Yes, modify `lib/supabase/server.ts` to use your database client

**Q: How do I add real email for 2FA?**
A: Replace console.log with SendGrid/Resend API call in `/api/2fa/request`

**Q: Can I host on a different platform?**
A: Yes, the code is framework-agnostic. Just ensure Node.js support.

**Q: How do I add authentication?**
A: Supabase Auth integration guide available in their docs

**Q: What's the user limit?**
A: Unlimited on both Supabase and Vercel free tiers (until resource limits)

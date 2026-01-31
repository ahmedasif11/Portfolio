# Deployment Guide

## Frontend (Vercel)

1. Push to GitHub and import in Vercel
2. Set environment variable: `NEXT_PUBLIC_API_URL` = your Backend URL
3. Deploy

## Backend (Railway / Render / Fly.io)

1. Create `.env` from `.env.example`
2. Set `CORS_ORIGIN` to your frontend URL (e.g. `https://portfolio.vercel.app`)
3. Configure Resend: verify domain at resend.com/domains for production emails

## Environment Variables

**Frontend:** `NEXT_PUBLIC_API_URL` (Backend API URL)

**Backend:** `PORT`, `CORS_ORIGIN`, `RESEND_API_KEY`, `FROM_EMAIL`, `FROM_NAME`, `TO_EMAIL`

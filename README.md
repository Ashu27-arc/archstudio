# Contact Form with OTP Verification

A secure Next.js contact form application with email OTP (One-Time Password) verification using MongoDB and Nodemailer.

## Features

- ✅ Email OTP verification for secure form submission
- ✅ MongoDB database integration
- ✅ Beautiful gradient UI with Tailwind CSS
- ✅ Email validation
- ✅ Auto-expiring OTPs (5 minutes)
- ✅ Responsive design
- ✅ TypeScript support

## Prerequisites

- Node.js 18+ installed
- MongoDB Atlas account (or local MongoDB)
- Gmail account for sending emails

## Local Development Setup

### 1. Clone and Install

```bash
cd login
npm install
```

### 2. Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/contactDB
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
```

**Environment Variables Explained:**

- `MONGODB_URI`: Your MongoDB connection string
  - Local: `mongodb://localhost:27017/contactDB`
  - Atlas: `mongodb+srv://username:password@cluster.mongodb.net/contactDB`
- `EMAIL_USER`: Gmail address for sending OTP emails
- `EMAIL_PASS`: Gmail App Password (not your regular password)

**Getting Gmail App Password:**
1. Enable 2-factor authentication on your Google account
2. Go to [Google Account Settings](https://myaccount.google.com/security)
3. Search for "App Passwords"
4. Generate a new app password for "Mail"
5. Copy the 16-character password (remove spaces)

### 3. Run Development Server

```bash
npm run dev
```

Visit [http://localhost:3000/contact](http://localhost:3000/contact)

## Deployment Guide

### Deploy to Vercel (Recommended)

#### Step 1: Prepare Your Project

Ensure `.env.local` is in `.gitignore` (already configured):

```bash
# Check .gitignore includes
.env.local
```

#### Step 2: Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/your-repo.git
git push -u origin main
```

#### Step 3: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New Project"
3. Import your GitHub repository
4. Configure project:
   - Framework Preset: Next.js
   - Root Directory: `login`
   - Build Command: `npm run build`
   - Output Directory: `.next`

#### Step 4: Add Environment Variables

In Vercel project settings, add these environment variables:

```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/contactDB
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
```

**Important:** 
- Go to Settings → Environment Variables
- Add each variable for Production, Preview, and Development
- Click "Save"

#### Step 5: Deploy

Click "Deploy" and wait for the build to complete. Your app will be live at `https://your-project.vercel.app`

### Deploy to Netlify

#### Step 1: Build Configuration

Create `netlify.toml` in the root:

```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

#### Step 2: Deploy

1. Go to [netlify.com](https://netlify.com) and sign in
2. Click "Add new site" → "Import an existing project"
3. Connect to GitHub and select your repository
4. Configure build settings:
   - Base directory: `login`
   - Build command: `npm run build`
   - Publish directory: `login/.next`

#### Step 3: Environment Variables

In Netlify site settings:
1. Go to Site settings → Environment variables
2. Add:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/contactDB
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-app-password
   ```

### Deploy to Railway

1. Go to [railway.app](https://railway.app)
2. Click "New Project" → "Deploy from GitHub repo"
3. Select your repository
4. Add environment variables in the Variables tab
5. Railway will auto-detect Next.js and deploy

### Deploy to Render

1. Go to [render.com](https://render.com)
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Configure:
   - Root Directory: `login`
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`
5. Add environment variables in the Environment tab

### Environment Variables Security Checklist

- ✅ Never commit `.env.local` to Git
- ✅ Use different credentials for production vs development
- ✅ Rotate Gmail App Password periodically
- ✅ Use MongoDB Atlas IP whitelist (allow all: 0.0.0.0/0 for serverless)
- ✅ Enable MongoDB Atlas network access for your deployment platform
- ✅ Keep your `.env.local` file backed up securely

### MongoDB Atlas Configuration for Production

1. Log in to [MongoDB Atlas](https://cloud.mongodb.com)
2. Go to Network Access → Add IP Address
3. For serverless deployments (Vercel, Netlify), allow access from anywhere: `0.0.0.0/0`
4. For specific servers, add their IP addresses
5. Go to Database Access → Ensure your user has read/write permissions

### Post-Deployment Verification

Test your deployed application:

1. Visit your deployment URL
2. Navigate to `/contact`
3. Fill out the form with a valid email
4. Check if OTP email is received
5. Verify OTP and submit the form
6. Check MongoDB Atlas to confirm data is saved

## Project Structure

```
login/
├── app/
│   ├── api/
│   │   ├── contact/route.js      # Contact form submission
│   │   ├── send-otp/route.js     # OTP generation & email
│   │   └── verify-otp/route.js   # OTP verification
│   ├── contact/page.jsx          # Contact form UI
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Home page
├── lib/
│   └── db.js                     # MongoDB connection
├── models/
│   ├── Contact.js                # Contact schema
│   └── OTP.js                    # OTP schema with TTL
└── .env.local                    # Environment variables
```

## How It Works

1. User fills out the contact form (name, email, message)
2. System sends a 6-digit OTP to the provided email
3. User enters the OTP to verify their email
4. Upon successful verification, the contact form is saved to MongoDB
5. OTPs automatically expire after 5 minutes

## API Endpoints

### POST /api/send-otp
Generates and sends OTP to email
```json
{
  "email": "user@example.com"
}
```

### POST /api/verify-otp
Verifies the OTP
```json
{
  "email": "user@example.com",
  "otp": "123456"
}
```

### POST /api/contact
Saves contact form data
```json
{
  "name": "John Doe",
  "email": "user@example.com",
  "message": "Hello!"
}
```

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check MONGODB_URI format in `.env.local`
- For local: `mongodb://localhost:27017/contactDB`
- For Atlas: `mongodb+srv://...` (no port number)

### Email Not Sending
- Use Gmail App Password, not regular password
- Enable 2-factor authentication on Gmail
- Generate App Password from Google Account settings

### OTP Expired
- OTPs are valid for 5 minutes only
- Request a new OTP if expired

## Technologies Used

- **Next.js 16** - React framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **Nodemailer** - Email sending
- **Tailwind CSS** - Styling
- **TypeScript** - Type safety

## License

MIT
# archstudio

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
- MongoDB installed locally OR MongoDB Atlas account
- Gmail account for sending emails

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env.local` file in the root directory with:

```env
MONGODB_URI=mongodb://localhost:27017/contactDB
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
```

**Important Notes:**
- For local MongoDB: Use `mongodb://localhost:27017/contactDB`
- For MongoDB Atlas: Use `mongodb+srv://username:password@cluster.mongodb.net/contactDB`
- For Gmail: Use an [App Password](https://support.google.com/accounts/answer/185833), not your regular password

### 3. Start MongoDB (if using local)

```bash
# Windows
mongod

# Mac/Linux
sudo systemctl start mongod
```

### 4. Run Development Server

```bash
npm run dev
```

Visit [http://localhost:3000/contact](http://localhost:3000/contact)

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

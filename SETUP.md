# Quick Setup Guide

## Step-by-Step Setup

### 1. Install Dependencies
```bash
cd login
npm install
```

### 2. Setup Gmail App Password

1. Go to your Google Account: https://myaccount.google.com/
2. Enable 2-Factor Authentication if not already enabled
3. Go to Security → 2-Step Verification → App passwords
4. Generate a new app password for "Mail"
5. Copy the 16-character password (remove spaces)

### 3. Configure .env.local

Your `.env.local` file should look like this:

```env
# For Local MongoDB
MONGODB_URI=mongodb://localhost:27017/contactDB

# For MongoDB Atlas (cloud)
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/contactDB

# Gmail Configuration
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-16-char-app-password
```

### 4. Start MongoDB

**Windows:**
```bash
# If MongoDB is installed as a service
net start MongoDB

# Or run manually
mongod
```

**Mac:**
```bash
brew services start mongodb-community
```

**Linux:**
```bash
sudo systemctl start mongod
```

### 5. Run the Application

```bash
npm run dev
```

Open http://localhost:3000/contact in your browser.

## Testing the Application

1. Fill in the contact form with your details
2. Click "Send OTP"
3. Check your email for the 6-digit OTP
4. Enter the OTP in the verification screen
5. Click "Verify OTP"
6. Success! Your contact form is submitted

## Common Issues

### Issue: "MongoParseError: mongodb+srv URI cannot have port number"
**Solution:** Use `mongodb://` for local MongoDB, not `mongodb+srv://`

### Issue: "Failed to send OTP"
**Solution:** 
- Check EMAIL_USER and EMAIL_PASS in .env.local
- Use Gmail App Password, not regular password
- Ensure 2FA is enabled on Gmail

### Issue: "Connection refused to MongoDB"
**Solution:**
- Make sure MongoDB is running
- Check if port 27017 is available
- Try: `mongod --dbpath /path/to/data`

### Issue: "OTP expired"
**Solution:** OTPs expire after 5 minutes. Request a new one.

## Need Help?

Check the main README.md for detailed documentation.

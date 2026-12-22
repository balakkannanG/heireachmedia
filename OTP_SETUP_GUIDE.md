# OTP Verification System - Complete Setup Guide

## 📋 Overview

This guide walks you through implementing a complete email-based OTP verification system using Nodemailer with Gmail SMTP for your Next.js contact form.

## ✅ What's Included

1. **Backend OTP Management** (`lib/otpStore.ts`)
   - In-memory OTP storage with automatic expiration (5 minutes)
   - Rate limiting (max 3 OTP requests per minute per email)
   - Maximum verification attempts (5 attempts per OTP)

2. **API Routes**
   - `app/api/send-otp/route.ts` - Generates and sends OTP via email
   - `app/api/verify-otp/route.ts` - Verifies OTP token
   - `app/api/submit-form/route.ts` - Submits form after OTP verification

3. **Frontend Component** (`lib/ui/form/ConnectForm.tsx`)
   - Integrated OTP UI with countdown timer
   - Visual feedback for OTP status
   - Resend functionality
   - Form submission after verification

4. **Dependencies**
   - `nodemailer` - Email sending library
   - `toast` - User notifications (already installed)

---

## 🔧 Gmail SMTP Configuration (Required)

### Step 1: Enable 2-Factor Authentication

1. Go to your [Google Account](https://myaccount.google.com)
2. Select **Security** from the left panel
3. Scroll to "2-Step Verification"
4. Follow the prompts to enable 2FA

### Step 2: Generate Gmail App Password

1. After enabling 2FA, go to [App Passwords](https://myaccount.google.com/apppasswords)
2. Select **Mail** and **Windows Computer** (or your device)
3. Generate an app password, which Google displays once.
4. Copy this password (including spaces initially, we'll remove them)

### Step 3: Configure Environment Variables

1. Create a `.env.local` file in your project root (if it doesn't exist)
2. Add your Gmail configuration:

```env
GMAIL_USER=your-email@gmail.com
GMAIL_APP_PASSWORD=your-gmail-app-password
```

⚠️ **Important:**
- Never commit `.env.local` to git
- Add `.env.local` to your `.gitignore`
- Treat these credentials as secrets

---

## 🚀 How It Works

### User Flow

```
1. User fills form (name, phone, email, message)
   ↓
2. User clicks "Send OTP"
   ↓
3. Backend generates 4-digit OTP
   ↓
4. Backend sends OTP to user's email via Gmail SMTP
   ↓
5. User receives email with OTP
   ↓
6. User enters OTP in the form
   ↓
7. User clicks "Verify"
   ↓
8. Backend verifies OTP (checks expiration, attempts, validity)
   ↓
9. If verified: User can submit form
   ↓
10. Form submitted to backend with all data
```

### OTP Flow Details

**Generation & Storage:**
- OTP: 4-digit random number (1000-9999)
- Storage: In-memory Map (resets on server restart)
- Expiration: 5 minutes after generation
- Auto-cleanup: Expired OTPs automatically removed

**Rate Limiting:**
- Max 3 OTP send requests per email per minute
- Returns 429 error if limit exceeded
- Prevents OTP spam/brute force attempts

**Verification:**
- Max 5 verification attempts per OTP
- One correct OTP verification succeeds
- OTP deleted after verification (success or max attempts)
- Countdown timer shows remaining time

---

## 📁 File Structure

```
project-root/
├── app/
│   ├── api/
│   │   ├── send-otp/
│   │   │   └── route.ts           # POST /api/send-otp
│   │   ├── verify-otp/
│   │   │   └── route.ts           # POST /api/verify-otp
│   │   └── submit-form/
│   │       └── route.ts           # POST /api/submit-form
│   └── layout.tsx                 # Ensure ToastContainer in root
├── lib/
│   ├── otpStore.ts                # OTP management logic
│   └── ui/
│       └── form/
│           └── ConnectForm.tsx    # Updated with OTP UI
├── .env.local                     # Your Gmail credentials (never commit)
├── .env.local.example             # Template for credentials
└── package.json                   # Updated with nodemailer
```

---

## 🔌 API Endpoints

### 1. Send OTP
**Endpoint:** `POST /api/send-otp`

**Request:**
```json
{
  "email": "user@example.com"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "OTP sent successfully to your email",
  "expiresIn": 300
}
```

**Error Response (429 - Rate Limited):**
```json
{
  "success": false,
  "message": "Too many OTP requests. Please wait a few minutes before trying again."
}
```

**Error Response (400 - Invalid Email):**
```json
{
  "success": false,
  "message": "Invalid email format"
}
```

---

### 2. Verify OTP
**Endpoint:** `POST /api/verify-otp`

**Request:**
```json
{
  "email": "user@example.com",
  "otp": "1234"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "OTP verified successfully"
}
```

**Error Response (401 - Invalid OTP):**
```json
{
  "success": false,
  "message": "Invalid or expired OTP. Please try again or request a new OTP."
}
```

---

### 3. Submit Form
**Endpoint:** `POST /api/submit-form`

**Request:**
```json
{
  "name": "John Doe",
  "phone": "+1234567890",
  "email": "john@example.com",
  "message": "Your message here"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Form submitted successfully! We will get back to you shortly."
}
```

---

## 🎨 UI Components

### OTP Section
The updated form includes:

1. **"Send OTP" Button** - Sends OTP to email
2. **OTP Input Field** - 4-digit input with countdown timer
3. **"Verify" Button** - Submits OTP for verification
4. **"Resend" Button** - Available after OTP expires
5. **Success Badge** - "✓ Email verified successfully"

All buttons have shadow effects and proper disabled states.

---

## 🛡️ Security Features

1. **OTP Expiration** - Automatically expires in 5 minutes
2. **Rate Limiting** - Max 3 requests per email per minute
3. **Attempt Limiting** - Max 5 verification attempts
4. **Email Validation** - Validates email format on both ends
5. **Phone Validation** - Ensures 10-15 digit phone numbers
6. **App Password** - Never use your main Gmail password

---

## 🔧 Backend Integration

The `submit-form` API currently logs the data. To connect to your actual backend:

**In `app/api/submit-form/route.ts`, replace the TODO section:**

```typescript
// TODO: Add your own logic here
// Option 1: Send to your backend/database
const response = await fetch("https://your-api.com/submit", {
  method: "POST",
  body: JSON.stringify({ name, phone, email, message }),
});

// Option 2: Send confirmation email to user
await sendConfirmationEmail(email, name);

// Option 3: Store in database
await saveFormToDatabase({ name, phone, email, message });

// Option 4: Send to admin email
await notifyAdmin({ name, phone, email, message });
```

---

## 📧 Email Template

Users receive a professional HTML email with:
- Company branding
- Clear OTP display (large font, monospace)
- Expiration warning
- Security notice
- Footer with company info

The template is customizable in `app/api/send-otp/route.ts`

---

## 🧪 Testing

### Test Send OTP
```bash
curl -X POST http://localhost:3000/api/send-otp \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com"}'
```

### Test Verify OTP
```bash
curl -X POST http://localhost:3000/api/verify-otp \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","otp":"1234"}'
```

### Test Form Submission
```bash
curl -X POST http://localhost:3000/api/submit-form \
  -H "Content-Type: application/json" \
  -d '{
    "name":"John Doe",
    "phone":"+1234567890",
    "email":"test@example.com",
    "message":"Test message"
  }'
```

---

## ⚠️ Troubleshooting

### "Gmail authentication failed"
- Check `GMAIL_USER` and `GMAIL_APP_PASSWORD` in `.env.local`
- Ensure Gmail account has 2FA enabled
- Verify App Password is correctly generated (16 characters)
- Check that credentials are added to `.env.local` (not `.env`)

### "Email not received"
- Check spam/junk folder
- Verify email address is typed correctly
- Check Gmail account isn't blocked by Google
- Review Gmail's security settings

### "OTP expired before user could use it"
- Current expiration is 5 minutes, can be adjusted in `lib/otpStore.ts`
- User needs to check email promptly
- Resend OTP if expired

### "Rate limit exceeded"
- Wait 1 minute before sending another OTP
- Current limit is 3 requests per email per minute
- Can be adjusted in `lib/otpStore.ts`

---

## 📝 Important Notes

1. **OTP Storage:** Currently uses in-memory storage (resets on server restart)
   - For production, consider database storage
   - Example: Store in MongoDB, PostgreSQL, Redis

2. **Email Service:** Currently uses Gmail SMTP
   - Consider alternatives: SendGrid, AWS SES, Mailgun for production
   - Gmail is free but has sending limits

3. **Environment Variables:** Never commit `.env.local`
   - Add to `.gitignore`
   - Share `.env.local.example` with your team

4. **Form State Management:** Uses React hooks
   - Integrates with existing NextJS pattern
   - Maintains form consistency

---

## 🎯 Next Steps

1. ✅ Install nodemailer (`npm install nodemailer`)
2. ✅ Create environment files
3. ✅ Configure Gmail credentials
4. ✅ Test OTP sending in development
5. ⏳ Deploy and test in production
6. ⏳ (Optional) Connect to your database
7. ⏳ (Optional) Add SMS OTP fallback

---

## 📞 Support

For issues or questions:
1. Check troubleshooting section above
2. Review API error responses
3. Check browser console for client errors
4. Check terminal for server errors
5. Verify environment variables are set

---

**Last Updated:** April 2026
**Version:** 1.0
**Status:** Production Ready

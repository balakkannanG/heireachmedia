# OTP Implementation - Quick Reference

## 🚀 Quick Start (5 Minutes)

### 1. Set Gmail Credentials
```env
# .env.local
GMAIL_USER=your-email@gmail.com
GMAIL_APP_PASSWORD=your-gmail-app-password
```

### 2. Restart Development Server
```bash
npm run dev
```

### 3. Test the Form
- Visit your contact form page
- Enter email and click "Send OTP"
- Check email for 4-digit code
- Enter code and click "Verify"
- Fill remaining fields and submit

---

## 📊 Architecture Overview

```
Frontend (React)
    ↓
ConnectForm.tsx (OTP State Management)
    ↓
[API Routes]
    ├→ /api/send-otp (Generate & Email)
    ├→ /api/verify-otp (Validate OTP)
    └→ /api/submit-form (Form Processing)
    ↓
Backend Services
    ├→ Nodemailer (Email Sending)
    ├→ otpStore.ts (In-Memory Storage)
    └→ Your Backend (Form Submission)
```

---

## 🔄 Component Data Flow

### OTP State Structure
```typescript
{
  step: "form" | "otp",          // Current UI step
  otp: string,                    // User's OTP input
  isLoading: boolean,             // Button loading state
  otpSent: boolean,               // OTP has been sent
  otpVerified: boolean,           // OTP verified successfully
  countdown: number,              // Remaining seconds (0-300)
  canResend: boolean              // Can resend OTP
}
```

---

## 🎛️ Configuration Values

### In `lib/otpStore.ts` - Customize These:

```typescript
// OTP expires in 5 minutes (in milliseconds)
const OTP_EXPIRY_TIME = 5 * 60 * 1000;

// Rate limit window (1 minute)
const RATE_LIMIT_WINDOW = 60 * 1000;

// Max OTP send requests per minute per email
const MAX_OTP_REQUESTS = 3;

// Max verification attempts per OTP
const MAX_VERIFICATION_ATTEMPTS = 5;
```

---

## 📧 Email Template Customization

Edit `app/api/send-otp/route.ts`:

```typescript
const generateOTPEmailTemplate = (otp: string): string => {
  return `
    <!-- Edit HTML here -->
    <div class="otp-code">${otp}</div>
  `;
};

// Also customize sender name:
from: `"Heireach Media" <${process.env.GMAIL_USER}>`,
```

---

## 🔌 API Endpoints Cheatsheet

| Endpoint | Method | Purpose | Status |
|----------|--------|---------|--------|
| `/api/send-otp` | POST | Send OTP | 200/429/400 |
| `/api/verify-otp` | POST | Verify OTP | 200/401 |
| `/api/submit-form` | POST | Submit form | 200/400 |

---

## 🧪 Test Scenarios

### Scenario 1: Happy Path ✅
1. Enter valid email → Click "Send OTP"
2. Receive email → Copy OTP → Paste into form
3. Click "Verify" → Success badge appears
4. Fill form fields → Click "Submit" → Success

### Scenario 2: Rate Limiting ⏱️
1. Click "Send OTP" 4 times within 1 minute
2. 4th attempt → "Too many requests" error
3. Wait 1 minute → Can send again

### Scenario 3: OTP Expiration ⏳
1. Click "Send OTP" → Leave form for 5+ minutes
2. Try to "Verify" → "Invalid or expired OTP" error
3. Click "Resend" → Get new OTP

### Scenario 4: Wrong OTP 🔴
1. Click "Send OTP"
2. Enter wrong 4-digit code
3. Click "Verify" → "Invalid OTP" error
4. Enter correct code → Success

---

## 🛠️ Debugging Tips

### Check OTP Store (In Development)
```typescript
// Add to route handler for debugging:
import { getRateLimitInfo, getOTPRemainingTime } from "@/lib/otpStore";

console.log(getRateLimitInfo(email));
console.log(getOTPRemainingTime(email));
```

### Monitor Email Sending
```typescript
// In app/api/send-otp/route.ts, check console for:
console.error("Email sending error:", emailError);
```

### Check Form State
```typescript
// Add to ConnectForm.tsx:
console.log("OTP State:", otpState);
console.log("Form State:", formState);
```

---

## 🚨 Common Errors & Solutions

| Error | Cause | Solution |
|-------|-------|----------|
| "Gmail authentication failed" | Wrong credentials | Verify `.env.local` |
| "Email not received" | Spam folder | Check spam/junk |
| "Too many requests" | Rate limited | Wait 1 minute |
| "Invalid OTP" | Wrong code | Check email again |
| "OTP expired" | Took too long | Send new OTP |

---

## 📱 Mobile Responsive

The OTP UI automatically adjusts:
- ✅ Mobile: Full-width inputs, stacked buttons
- ✅ Tablet: Responsive grid layout
- ✅ Desktop: Standard form layout

Styled with Tailwind CSS classes.

---

## 🔐 Security Checklist

- [ ] 2FA enabled on Gmail
- [ ] App Password generated (not main password)
- [ ] `.env.local` created and in `.gitignore`
- [ ] Credentials never committed to git
- [ ] Rate limiting enabled (3 requests/minute)
- [ ] OTP expiration set (5 minutes)
- [ ] Attempt limits enforced (5 attempts)
- [ ] Email validation on frontend & backend
- [ ] Phone validation on backend

---

## 📦 Dependencies

```json
{
  "nodemailer": "^6.9.0"
}
```

Already installed. Other dependencies used:
- "react": "19.2.1" (Frontend state)
- "motion": "^12.23.26" (Animations)
- "react-toastify": "^11.0.5" (Notifications)

---

## 🎯 What's Next?

### Production Improvements:
1. [ ] Move OTP Store to database (Redis/DB)
2. [ ] Add email bounce handling
3. [ ] Implement rate limiting per IP
4. [ ] Add admin verification dashboard
5. [ ] Send confirmation email after form submission
6. [ ] Add SMS OTP fallback option
7. [ ] Implement WhatsApp verification

### Optional Features:
1. [ ] Social login (Google, GitHub)
2. [ ] reCAPTCHA integration
3. [ ] Email list subscription
4. [ ] Admin email notifications
5. [ ] Form data persistence

---

## 📞 File Locations

| File | Purpose |
|------|---------|
| `lib/otpStore.ts` | OTP logic & storage |
| `app/api/send-otp/route.ts` | OTP email sender |
| `app/api/verify-otp/route.ts` | OTP validator |
| `app/api/submit-form/route.ts` | Form handler |
| `lib/ui/form/ConnectForm.tsx` | Frontend UI |
| `.env.local` | Gmail credentials |
| `.env.local.example` | Template |
| `OTP_SETUP_GUIDE.md` | Full documentation |

---

**Ready to use! 🚀**

Test it out and let me know if you need any customizations!

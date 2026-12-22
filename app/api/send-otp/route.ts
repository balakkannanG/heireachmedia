import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { generateOTP, storeOTP, isRateLimited } from "@/lib/otpStore";

/**
 * Email Transporter Configuration
 * Uses Gmail SMTP with App Password
 */
const createEmailTransporter = () => {
  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  });
};

/**
 * Generate HTML email template for OTP
 */
const generateOTPEmailTemplate = (otp: string): string => {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body {
            font-family: Arial, sans-serif;
            background-color: #f4f4f4;
          }
          .container {
            max-width: 600px;
            margin: 0 auto;
            background-color: #ffffff;
            padding: 20px;
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
          }
          .header {
            text-align: center;
            color: #333;
            margin-bottom: 30px;
          }
          .otp-code {
            background-color: #f0f0f0;
            text-align: center;
            padding: 20px;
            font-size: 24px;
            font-weight: bold;
            letter-spacing: 5px;
            color: #3b82f6;
            border-radius: 5px;
            margin: 20px 0;
            font-family: 'Courier New', monospace;
          }
          .footer {
            text-align: center;
            color: #666;
            font-size: 12px;
            margin-top: 30px;
            border-top: 1px solid #eee;
            padding-top: 20px;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Email Verification</h1>
          </div>
          <p>Hello,</p>
          <p>You have requested to verify your email address. Please use the following One-Time Password (OTP) to proceed:</p>
          <div class="otp-code">${otp}</div>
          <p><strong>Important:</strong></p>
          <ul>
            <li>This OTP is valid for 5 minutes only</li>
            <li>Do not share this code with anyone</li>
            <li>If you didn't request this, please ignore this email</li>
          </ul>
          <div class="footer">
            <p>© 2026 Heireach Media. All rights reserved.</p>
            <p>This is an automated email. Please do not reply.</p>
          </div>
        </div>
      </body>
    </html>
  `;
};

/**
 * POST /api/send-otp
 * Sends OTP to user's email
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email } = body;
    const purpose = body.purpose ?? "contact";

    // Validate email
    if (typeof email !== "string" || !email.trim()) {
      return NextResponse.json(
        {
          success: false,
          message: "Email is required",
        },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid email format",
        },
        { status: 400 }
      );
    }

    if (purpose !== "contact" && purpose !== "careers") {
      return NextResponse.json(
        { success: false, message: "Invalid OTP purpose" },
        { status: 400 }
      );
    }

    // Check rate limiting
    if (isRateLimited(email)) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Too many OTP requests. Please wait a few minutes before trying again.",
        },
        { status: 429 }
      );
    }

    // Check environment variables
    if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
      console.error("Gmail credentials not configured");
      return NextResponse.json(
        {
          success: false,
          message: "Email service is not configured. Please try again later.",
        },
        { status: 500 }
      );
    }

    // Generate OTP
    const otp = generateOTP();

    // Store OTP
    const stored = storeOTP(email, otp, purpose);
    if (!stored) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Too many OTP requests. Please wait a few minutes before trying again.",
        },
        { status: 429 }
      );
    }

    // Create email transporter
    const transporter = createEmailTransporter();

    // Prepare email
    const mailOptions = {
      from: `"Heireach Media" <${process.env.GMAIL_USER}>`,
      to: email,
      subject: "Your OTP for Email Verification - Heireach Media",
      html: generateOTPEmailTemplate(otp),
    };

    // Send email
    try {
      await transporter.sendMail(mailOptions);

      return NextResponse.json(
        {
          success: true,
          message: "OTP sent successfully to your email",
          expiresIn: 300, // 5 minutes in seconds
        },
        { status: 200 }
      );
    } catch (emailError: Error | unknown) {
      console.error("Email sending error:", emailError);

      // Check for specific Gmail errors
      if (emailError instanceof Error && (emailError.message.includes("Invalid login") || emailError.message.includes("Bad credentials"))) {
        console.error("Gmail authentication failed. Check credentials.");
      }

      return NextResponse.json(
        {
          success: false,
          message:
            "Failed to send OTP. Please check your email or try again later.",
        },
        { status: 500 }
      );
    }
  } catch (error: Error | unknown) {
    console.error("Send OTP error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "An error occurred. Please try again later.",
      },
      { status: 500 }
    );
  }
}

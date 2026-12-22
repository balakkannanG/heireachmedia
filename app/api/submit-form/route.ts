import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { consumeVerifiedEmail } from "@/lib/otpStore";

/**
 * POST /api/submit-form
 * Submits the contact form after OTP verification
 * This is a placeholder - connect to your actual backend/database
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, phone, email, message, website } = body;

    if (typeof website === "string" && website.trim()) {
      return NextResponse.json(
        { success: false, message: "Invalid form submission." },
        { status: 400 }
      );
    }

    // Validate inputs
    if (typeof name !== "string" || !name.trim()) {
      return NextResponse.json(
        {
          success: false,
          message: "Name is required",
        },
        { status: 400 }
      );
    }

    if (typeof phone !== "string" || !phone.trim()) {
      return NextResponse.json(
        {
          success: false,
          message: "Phone number is required",
        },
        { status: 400 }
      );
    }

    if (typeof email !== "string" || !email.trim()) {
      return NextResponse.json(
        {
          success: false,
          message: "Email is required",
        },
        { status: 400 }
      );
    }

    if (typeof message !== "string" || !message.trim()) {
      return NextResponse.json(
        {
          success: false,
          message: "Message is required",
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

    // Validate phone format (basic validation)
    const phoneRegex = /^\d{10,15}$/;
    if (!phoneRegex.test(phone.replace(/\D/g, ""))) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Phone number must be between 10-15 digits",
        },
        { status: 400 }
      );
    }

    const values = {
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      message: message.trim(),
    };

    if (
      values.name.length > 200 ||
      values.phone.length > 40 ||
      values.email.length > 254 ||
      values.message.length > 5000
    ) {
      return NextResponse.json(
        { success: false, message: "One or more fields are too long." },
        { status: 400 }
      );
    }

    if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
      console.error("Gmail credentials not configured for contact submission");
      return NextResponse.json(
        { success: false, message: "Email service is not configured." },
        { status: 500 }
      );
    }

    if (!consumeVerifiedEmail(values.email, "contact")) {
      return NextResponse.json(
        {
          success: false,
          message: "Please verify your email before submitting the form.",
        },
        { status: 403 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });

    await transporter.sendMail({
      from: `"Heireach Media" <${process.env.GMAIL_USER}>`,
      to: process.env.GMAIL_USER,
      replyTo: values.email,
      subject: "New Contact Form Submission",
      text: [
        `Name: ${values.name}`,
        `Phone: ${values.phone}`,
        `Email: ${values.email}`,
        "",
        "Message:",
        values.message,
      ].join("\n"),
    });

    return NextResponse.json(
      {
        success: true,
        message:
          "Form submitted successfully! We will get back to you shortly.",
      },
      { status: 200 }
    );
  } catch (error: Error | unknown) {
    console.error("Form submission error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "An error occurred while submitting the form",
      },
      { status: 500 }
    );
  }
}

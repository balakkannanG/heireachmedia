import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { consumeVerifiedEmail } from "@/lib/otpStore";

const isNonEmptyString = (value: unknown): value is string =>
  typeof value === "string" && value.trim().length > 0;

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const fields = [
      "firstName",
      "lastName",
      "email",
      "phone",
      "interest",
      "portfolio",
      "job",
    ] as const;

    if (typeof body.website === "string" && body.website.trim()) {
      return NextResponse.json(
        { success: false, message: "Invalid form submission." },
        { status: 400 }
      );
    }

    if (fields.some((field) => !isNonEmptyString(body[field]))) {
      return NextResponse.json(
        { success: false, message: "Please complete all required fields." },
        { status: 400 }
      );
    }

    const values = Object.fromEntries(
      fields.map((field) => [field, (body[field] as string).trim()])
    );

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const maximumLengths: Record<(typeof fields)[number], number> = {
      firstName: 100,
      lastName: 100,
      email: 254,
      phone: 40,
      interest: 120,
      portfolio: 2048,
      job: 5000,
    };

    if (fields.some((field) => values[field].length > maximumLengths[field])) {
      return NextResponse.json(
        { success: false, message: "One or more fields are too long." },
        { status: 400 }
      );
    }

    if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
      console.error("Gmail credentials not configured for careers submission");
      return NextResponse.json(
        { success: false, message: "Email service is not configured." },
        { status: 500 }
      );
    }

    if (!consumeVerifiedEmail(values.email, "careers")) {
      return NextResponse.json(
        {
          success: false,
          message: "Please verify your email before submitting your application.",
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
      from: `"Heireach Media Careers" <${process.env.GMAIL_USER}>`,
      to: process.env.GMAIL_USER,
      replyTo: values.email,
      subject: "New Careers Application",
      text: [
        `First Name: ${values.firstName}`,
        `Last Name: ${values.lastName}`,
        `Email: ${values.email}`,
        `Phone: ${values.phone}`,
        `Field of Interest: ${values.interest}`,
        `Portfolio Link: ${values.portfolio}`,
        "",
        "Why do you want to intern with us?",
        values.job,
      ].join("\n"),
    });

    return NextResponse.json(
      { success: true, message: "Application submitted successfully." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Careers form submission error:", error);
    return NextResponse.json(
      { success: false, message: "Unable to submit your application right now." },
      { status: 500 }
    );
  }
}

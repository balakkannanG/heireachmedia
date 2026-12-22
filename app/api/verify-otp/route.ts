import { NextRequest, NextResponse } from "next/server";
import { verifyOTP } from "@/lib/otpStore";

/**
 * POST /api/verify-otp
 * Verifies the OTP provided by user
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, otp } = body;
    const purpose = body.purpose ?? "contact";

    // Validate inputs
    if (typeof email !== "string" || !email.trim()) {
      return NextResponse.json(
        {
          success: false,
          message: "Email is required",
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

    if (!otp || !otp.toString().trim()) {
      return NextResponse.json(
        {
          success: false,
          message: "OTP is required",
        },
        { status: 400 }
      );
    }

    // Validate OTP format (should be 4 digits)
    if (!/^\d{4}$/.test(otp.toString().trim())) {
      return NextResponse.json(
        {
          success: false,
          message: "OTP must be 4 digits",
        },
        { status: 400 }
      );
    }

    // Verify OTP
    const isValid = verifyOTP(email, otp.toString().trim(), purpose);

    if (isValid) {
      return NextResponse.json(
        {
          success: true,
          message: "OTP verified successfully",
        },
        { status: 200 }
      );
    } else {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid or expired OTP. Please try again or request a new OTP.",
        },
        { status: 401 }
      );
    }
  } catch (error: Error | unknown) {
    console.error("Verify OTP error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "An error occurred while verifying OTP",
      },
      { status: 500 }
    );
  }
}

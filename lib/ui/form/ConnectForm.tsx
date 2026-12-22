"use client";
import { useState, useRef } from "react";
import InputField from "../input";
import { AnimatePresence, motion } from "motion/react";
import { toast } from "react-toastify";
import { useGsapButtonAnimation } from "@/lib/hooks/useGsapButtonAnimation";

const formContent = [
  { name: "Name", state: "name", type: "text" },
  { name: "Phone", state: "phone", type: "text" },
  { name: "Email", state: "email", type: "email" },
  { name: "Message", state: "message", type: "text" },
];

interface FormProps {
  formState: {
    name: string;
    phone: string;
    email: string;
    message: string;
  };
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSuccess: () => void;
  children?: React.ReactNode;
}

interface OTPState {
  step: "form" | "otp"; // Current step: form fill or OTP verification
  otp: string;
  isLoading: boolean;
  otpSent: boolean;
  otpVerified: boolean;
  countdown: number;
  canResend: boolean;
}

export default function ConnectForm({
  onSuccess,
  formState,
  onChange,
  children = null,
}: FormProps) {
  const [otpState, setOtpState] = useState<OTPState>({
    step: "form",
    otp: "",
    isLoading: false,
    otpSent: false,
    otpVerified: false,
    countdown: 0,
    canResend: false,
  });

  const countdownIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const sendOtpButtonRef = useGsapButtonAnimation();
  const verifyButtonRef = useGsapButtonAnimation();
  const resendButtonRef = useGsapButtonAnimation();
  const submitButtonRef = useGsapButtonAnimation();

  /**
   * Start OTP countdown timer
   */
  const startCountdown = () => {
    setOtpState((prev) => ({ ...prev, countdown: 300 })); // 5 minutes

    if (countdownIntervalRef.current) {
      clearInterval(countdownIntervalRef.current);
    }

    countdownIntervalRef.current = setInterval(() => {
      setOtpState((prev) => {
        const newCountdown = prev.countdown - 1;

        if (newCountdown <= 0) {
          if (countdownIntervalRef.current) {
            clearInterval(countdownIntervalRef.current);
          }
          setOtpState((p) => ({ ...p, otpSent: false, canResend: true }));
          return { ...prev, countdown: 0, otpSent: false, canResend: true };
        }

        return { ...prev, countdown: newCountdown };
      });
    }, 1000);
  };

  /**
   * Stop countdown timer
   */
  const stopCountdown = () => {
    if (countdownIntervalRef.current) {
      clearInterval(countdownIntervalRef.current);
    }
  };

  /**
   * Format countdown time (MM:SS)
   */
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  /**
   * Handle send OTP
   */
  const handleSendOTP = async () => {
    if (!formState.email.trim()) {
      toast.error("Please enter your email address");
      return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formState.email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    setOtpState((prev) => ({ ...prev, isLoading: true }));

    try {
      const response = await fetch("/api/send-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: formState.email }),
      });

      const data = await response.json();

      if (data.success) {
        toast.success("OTP sent to your email!");
        setOtpState((prev) => ({
          ...prev,
          otpSent: true,
          canResend: false,
          otp: "",
        }));
        startCountdown();
      } else {
        toast.error(data.message || "Failed to send OTP");
      }
    } catch (error) {
      console.error("Error sending OTP:", error);
      toast.error("Error sending OTP. Please try again.");
    } finally {
      setOtpState((prev) => ({ ...prev, isLoading: false }));
    }
  };

  /**
   * Handle verify OTP
   */
  const handleVerifyOTP = async () => {
    if (!otpState.otp.trim()) {
      toast.error("Please enter the OTP");
      return;
    }

    if (!/^\d{4}$/.test(otpState.otp.trim())) {
      toast.error("OTP must be 4 digits");
      return;
    }

    setOtpState((prev) => ({ ...prev, isLoading: true }));

    try {
      const response = await fetch("/api/verify-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formState.email,
          otp: otpState.otp.trim(),
        }),
      });

      const data = await response.json();

      if (data.success) {
        toast.success("OTP verified successfully!");
        stopCountdown();
        setOtpState((prev) => ({
          ...prev,
          otpVerified: true,
          step: "form",
          canResend: false,
        }));
      } else {
        toast.error(data.message || "Invalid OTP");
      }
    } catch (error) {
      console.error("Error verifying OTP:", error);
      toast.error("Error verifying OTP. Please try again.");
    } finally {
      setOtpState((prev) => ({ ...prev, isLoading: false }));
    }
  };

  /**
   * Handle form submission
   */
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!otpState.otpVerified) {
      toast.error("Please verify your email with OTP first");
      return;
    }

    setOtpState((prev) => ({ ...prev, isLoading: true }));

    try {
      const response = await fetch("/api/submit-form", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formState.name,
          phone: formState.phone,
          email: formState.email,
          message: formState.message,
          website: new FormData(e.currentTarget).get("website"),
        }),
      });

      const data = await response.json();

      if (data.success) {
        toast.success(data.message || "Form submitted successfully!");
        // Reset form
        setOtpState({
          step: "form",
          otp: "",
          isLoading: false,
          otpSent: false,
          otpVerified: false,
          countdown: 0,
          canResend: false,
        });
        onSuccess();
      } else {
        toast.error(data.message || "Failed to submit form");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error("Error submitting form. Please try again.");
    } finally {
      setOtpState((prev) => ({ ...prev, isLoading: false }));
    }
  };
  return (
    <form
      className="md:flex border border-primary_text relative mt-4"
      onSubmit={handleSubmit}
      autoComplete="on"
    >
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {/**background layout with border */}
      <div className="absolute -z-[1] top-2 -left-3 w-full h-full border border-primary_text"></div>

      {/** for blue section */}
      <div className="hidden w-full max-w-96 md:flex justify-center items-center bg-black">
        <video
          src="/logov.mp4"
          autoPlay
          loop
          muted
          playsInline
          style={{ width: "90%", height: "80%", objectFit: "cover" }}
        />
      </div>

      {/**form section */}
      <div className="w-full flex justify-center items-center flex-col gap-2 bg-background p-4">
        {/* OTP Status Badge */}
        {otpState.otpVerified && (
          <div className="w-full bg-green-100 border border-green-300 rounded-lg p-3 text-green-700 text-sm mb-4">
            ✓ Email verified successfully
          </div>
        )}

        {/* Form Fields - Render Name, Phone, Email (with OTP), Message */}
        {formContent.map((content) => {
          const key = content.state as keyof typeof formState;

          // Custom Email Field with OTP Integration
          if (content.state === "email") {
            return (
              <div
                key={content.name}
                className="w-full flex flex-col px-8 gap-1"
              >
                {/* Email Input + OTP Button */}
                <div className="flex flex-col md:flex-row gap-2 items-start md:items-end md:gap-2">
                  {/* Email Input */}
                  <div className="relative flex-1 w-full">
                    <span className="pointer-events-none absolute -left-3 top-1/2 z-10 -translate-y-1/2 text-white/60">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="text-white/60"
                      >
                        <path
                          d="M4 6H20C21.1046 6 22 6.89543 22 8V16C22 17.1046 21.1046 18 20 18H4C2.89543 18 2 17.1046 2 16V8C2 6.89543 2.89543 6 4 6Z"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M22 8L12 13L2 8"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <input
                      type={content.type}
                      name={content.state}
                      onChange={onChange}
                      value={formState[key]}
                      disabled={otpState.otpVerified}
                      placeholder={content.name}
                      autoComplete="email"
                      spellCheck={false}
                      className={`w-full bg-background border-b border-white outline-none text-white px-1 py-2 font-rockwellNova pl-4 ${
                        otpState.otpVerified
                          ? "opacity-50 cursor-not-allowed"
                          : ""
                      }`}
                    />
                  </div>

                  {/* Send OTP Button - Shows when email entered and not yet sent */}
                  {!otpState.otpVerified && !otpState.otpSent && (
                    <AnimatePresence initial={false}>
                      {formState.email.trim() && (
                        <motion.div
                          ref={sendOtpButtonRef}
                          initial={{ opacity: 0, height: 0, y: -6 }}
                          animate={{ opacity: 1, height: "auto", y: 0 }}
                          exit={{ opacity: 0, height: 0, y: -6 }}
                          transition={{ duration: 0.25, ease: "easeOut" }}
                          className="relative inline-block overflow-hidden"
                        >
                          <div className="animated-border-layer absolute inset-0 border-2 border-[#0066ff] rounded-lg pointer-events-none" />
                          <button
                            onClick={handleSendOTP}
                            disabled={otpState.isLoading}
                            className="main-button-link relative z-10 whitespace-nowrap rounded-lg px-4 py-2 font-bold text-xs md:text-sm transition-colors duration-300 bg-[#0066ff] text-white border border-[#0066ff] hover:bg-[#0052cc] disabled:cursor-not-allowed disabled:opacity-50"
                            type="button"
                          >
                            <span className="relative z-10">
                              {otpState.isLoading ? "Sending..." : "Send OTP"}
                            </span>
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}

                  {/* OTP Input + Verify Button - Shows when OTP sent but not verified */}
                  {!otpState.otpVerified && otpState.otpSent && (
                    <div className="flex gap-2 w-full md:w-auto">
                      {/* OTP Input */}
                      <input
                        type="text"
                        maxLength={4}
                        value={otpState.otp}
                        onChange={(e) => {
                          const value = e.target.value.replace(/\D/g, "");
                          setOtpState((prev) => ({ ...prev, otp: value }));
                        }}
                        placeholder="OTP"
                        autoComplete="off"
                        spellCheck={false}
                        className="flex-1 md:flex-none md:w-20 px-2 py-2 border border-gray-300 rounded-lg text-center text-sm font-rockwellNova font-semibold tracking-widest focus:outline-none focus:border-blue-500 bg-background text-white"
                      />

                      {/* Verify Button */}
                      <div ref={verifyButtonRef} className="relative inline-block">
                        <div className="animated-border-layer absolute inset-0 border-2 border-[#0066ff] rounded-lg pointer-events-none" />
                        <button
                          onClick={handleVerifyOTP}
                          disabled={
                            otpState.isLoading || otpState.otp.length !== 4
                          }
                          className={`main-button-link relative z-10 whitespace-nowrap rounded-lg px-3 py-2 font-bold text-xs md:text-sm transition-colors duration-300 ${
                            otpState.isLoading || otpState.otp.length !== 4
                              ? "bg-gray-300 text-gray-500 border border-gray-300 cursor-not-allowed"
                              : "bg-green-500 text-white border border-green-500"
                          }`}
                          type="button"
                        >
                          <span className="relative z-10">
                            {otpState.isLoading ? "Verifying..." : "Verify"}
                          </span>
                        </button>
                      </div>

                      {/* Resend Button */}
                      <div ref={resendButtonRef} className="relative inline-block">
                        <div className="animated-border-layer absolute inset-0 border-2 border-[#0066ff] rounded-lg pointer-events-none" />
                        <button
                          onClick={handleSendOTP}
                          disabled={otpState.isLoading || !otpState.canResend}
                          className={`main-button-link relative z-10 whitespace-nowrap rounded-lg px-3 py-2 font-bold text-xs md:text-sm transition-colors duration-300 ${
                            otpState.canResend
                              ? "bg-[#0066ff] text-white border border-[#0066ff] hover:bg-[#0052cc]"
                              : "bg-gray-200 text-gray-500 border border-gray-300 cursor-not-allowed"
                          }`}
                          type="button"
                        >
                          <span className="relative z-10">Resend</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* OTP Timer Display */}
                {otpState.otpSent && !otpState.otpVerified && (
                  <p className="text-xs text-blue-400 mt-1">
                    OTP expires in: {formatTime(otpState.countdown)}
                  </p>
                )}
              </div>
            );
          }

          // Regular fields (Name, Phone, Message)
          const fieldIcon =
            content.state === "name"
              ? "name"
              : content.state === "phone"
              ? "phone"
              : content.state === "email"
              ? "email"
              : content.state === "message"
              ? "message"
              : undefined;
          return (
            <InputField
              key={content.name}
              labelName={content.name}
              name={content.state}
              value={formState[key]}
              onChange={onChange}
              disabled={false}
              icon={fieldIcon}
            />
          );
        })}

        {/* submit button */}
        <div ref={submitButtonRef} className="relative inline-block mt-8">
          <div className="animated-border-layer absolute inset-0 border-2 border-[#0066ff] rounded-lg pointer-events-none" />
          <button
            type="submit"
            disabled={!otpState.otpVerified || otpState.isLoading}
            className={`main-button-link relative z-10 flex items-center justify-center px-6 py-3 rounded-lg font-amazingSlab font-bold text-lg transition-colors duration-300 ${
              otpState.otpVerified
                ? "bg-[#0066ff] text-white border border-[#0066ff] hover:bg-[#0052cc]"
                : "bg-BLACK text-white border border-blue-400 hover:bg-[#0052cc] hover:border-black cursor-not-allowed"
            }`}
          >
            <span className="relative z-10">
              {otpState.isLoading ? "Submitting..." : "Submit"}
            </span>
          </button>
        </div>
        {children}
      </div>
    </form>
  );
}

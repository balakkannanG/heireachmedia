"use client";
import { useEffect, useState } from "react";
import "./index.css";
import InputField from "@/lib/ui/input";
import { AnimatePresence, motion } from "motion/react";
import { toast, ToastContainer } from "react-toastify";
import { useGsapButtonAnimation } from "@/lib/hooks/useGsapButtonAnimation";

const formContent = [
  { name: "First Name", state: "firstName", type: "text" },
  { name: "Last Name", state: "lastName", type: "text" },
  { name: "Email", state: "email", type: "email" },
  { name: "Phone", state: "phone", type: "text" },
  { name: "Field of Interest", state: "interest", type: "text" },
  { name: "Portfolio Link", state: "portfolio", type: "text" },
  { name: "Why do you want intern with us?", state: "job", type: "text" },
];
export default function Careers() {
  //state
  const [formState, setFormState] = useState<{
    firstName: string;
    lastName: string;
    phone: string;
    email: string;
    interest: string;
    portfolio: string;
    job: string;
  }>({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    interest: "",
    portfolio: "",
    job: "",
  });
  const [otpState, setOtpState] = useState({
    otp: "",
    isLoading: false,
    otpSent: false,
    otpVerified: false,
    countdown: 0,
    canResend: false,
  });

  const isSubmitEnabled = otpState.otpVerified && !otpState.isLoading;

  //onchange function for state update
  const submitButtonRef = useGsapButtonAnimation(isSubmitEnabled);

  useEffect(() => {
    if (!otpState.otpSent) return;

    const intervalId = window.setInterval(() => {
      setOtpState((prev) => {
        if (prev.countdown <= 1) {
          return { ...prev, countdown: 0, otpSent: false, canResend: true };
        }
        return { ...prev, countdown: prev.countdown - 1 };
      });
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [otpState.otpSent]);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, name } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));

    if (name === "email" && value !== formState.email) {
      setOtpState({
        otp: "",
        isLoading: false,
        otpSent: false,
        otpVerified: false,
        countdown: 0,
        canResend: false,
      });
    }
  };

  const handleSendOTP = async () => {
    const email = formState.email.trim();
    if (!email) {
      toast.error("Please enter your email address.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    setOtpState((prev) => ({ ...prev, isLoading: true }));
    try {
      const response = await fetch("/api/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, purpose: "careers" }),
      });
      const data = await response.json();

      if (!response.ok || !data.success) {
        toast.error(data.message || "Failed to send verification code.");
        return;
      }

      setOtpState((prev) => ({
        ...prev,
        otp: "",
        otpSent: true,
        otpVerified: false,
        countdown: data.expiresIn || 300,
        canResend: false,
      }));
      toast.success("Verification code sent to your email.");
    } catch (error) {
      console.error("Error sending careers OTP:", error);
      toast.error("Could not send the verification code. Please try again.");
    } finally {
      setOtpState((prev) => ({ ...prev, isLoading: false }));
    }
  };

  const handleVerifyOTP = async () => {
    if (!/^\d{4}$/.test(otpState.otp)) {
      toast.error("Enter the 4-digit verification code.");
      return;
    }

    setOtpState((prev) => ({ ...prev, isLoading: true }));
    try {
      const response = await fetch("/api/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formState.email.trim(),
          otp: otpState.otp,
          purpose: "careers",
        }),
      });
      const data = await response.json();

      if (!response.ok || !data.success) {
        toast.error(data.message || "Invalid verification code.");
        return;
      }

      setOtpState((prev) => ({
        ...prev,
        otpVerified: true,
        otpSent: false,
        canResend: false,
      }));
      toast.success("Email verified successfully.");
    } catch (error) {
      console.error("Error verifying careers OTP:", error);
      toast.error("Could not verify the code. Please try again.");
    } finally {
      setOtpState((prev) => ({ ...prev, isLoading: false }));
    }
  };

  const formSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!otpState.otpVerified) {
      toast.error("Please verify your email before submitting your application.");
      return;
    }
    if (Object.values(formState).some((value) => !value.trim())) {
      toast.error("Please fill in all fields before submitting.");
      return;
    }

    setOtpState((prev) => ({ ...prev, isLoading: true }));
    try {
      const response = await fetch("/api/submit-careers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formState,
          website: new FormData(e.currentTarget).get("website"),
        }),
      });
      const data = await response.json();

      if (!response.ok || !data.success) {
        toast.error(data.message || "Failed to submit your application.");
        return;
      }

      toast.success("Application submitted successfully! We'll review your profile soon.");
      setFormState({
        firstName: "",
        lastName: "",
        phone: "",
        email: "",
        interest: "",
        portfolio: "",
        job: "",
      });
      setOtpState({
        otp: "",
        isLoading: false,
        otpSent: false,
        otpVerified: false,
        countdown: 0,
        canResend: false,
      });
    } catch (error) {
      console.error("Careers form submission error:", error);
      toast.error("Something went wrong. Please try again later.");
    } finally {
      setOtpState((prev) => ({ ...prev, isLoading: false }));
    }
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  };
  return (
    <div id="a1" className="max-w-screen-xl mx-auto">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1, ease: "easeInOut" }}
      >
        <>
          <h1 className="font-bold">
            <span className="white text-3xl font-amazingSlab">Careers at </span>
            <span
              className="text-primary_text font-amazingSlab"
              style={{ fontSize: "28px", fontWeight: "bold" }}
            >
              HEIREACH MEDIA
            </span>
          </h1>
          <p id="c1" className="my-4 font-amazingSlab text-lg">
            {" "}
            Ready to shape the future of branding and creativity? At Heireach
            Media, we&apos;re all about fresh ideas, bold creativity, and
            <br /> collaborative growth. If you&apos;re a passionate,
            eager-to-learn individual looking for an internship that challenges
            and inspires, we&apos;d
            <br /> love to hear from you.
          </p>
        </>
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1, ease: "easeInOut" }}
      >
        <h1 id="c2" className="text-xl font-amazingSlab font-semibold ">
          Internship opportunities
        </h1>
        <p id="c3" className="font-amazingSlab my-4 text-lg">
          Step into the world of real-world projects, creative collaborations,
          and hands-on learning. Our internships are designed for freshers
          <br /> who want to make an impact and grow alongside a dynamic team.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1, ease: "easeInOut" }}
      >
        <>
          <h1 id="c4" className="text-xl font-amazingSlab font-semibold">
            Why Us?
          </h1>
          <ul id="c6" className="brand-bullet-list font-amazingSlab my-4 text-lg">
            <li>Work oon innovative,high-impact projects</li>
            <br />
            <li>Collaborate with passionate creatives</li>
            <br />
            <li>Learn and grow in a flexible hands-on enivronment.</li>
          </ul>
        </>
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1, ease: "easeInOut" }}
      >
        <>
          <h1 id="c5" className="text-xl font-amazingSlab font-semibold">
            What We Look For:
          </h1>
          <ul id="c7" className="brand-bullet-list font-amazingSlab my-4 text-lg">
            <li>Fresh minds with a love for creativity</li>
            <br />
            <li>A proactive attitude and curiosity to Learn</li>
            <br />
            <li>Skills in design, content, marketing, or media</li>
          </ul>
        </>
      </motion.div>
      <motion.div
        className="mt-16"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1, ease: "easeInOut" }}
      >
        <h1 className="text-primary_text font-amazingSlab text-4xl mt-10 mb-2 font-bold text-center">
          Application
        </h1>
        <p className="text-lg font-amazingSlab text-center">
          Please enter your details below to apply:
        </p>
      </motion.div>
      {/** connect form */}
      <form
        className="flex flex-col border border-primary_text relative 
        mt-4 mb-10 md:mb-20 justify-center items-center bg-background"
        onSubmit={formSubmit}
      >
        {/**background layout with border */}
        <div className="absolute -z-[1] top-2 -left-3 w-full h-full border border-primary_text"></div>

        {/**form section */}
        <div
          className="w-full h-auto p-4 flex justify-between items-center 
        flex-col md:flex-row md:flex-wrap gap-2 md:gap-8 bg-background py-12"
        >
          {formContent.map((content) => {
            const key = content.state as keyof typeof formState;
            if (content.state === "email") {
              return (
                <div key={content.name} className="basis-5/12 w-full">
                  <InputField
                    className="w-full"
                    labelName={content.name}
                    name={content.state}
                    value={formState[key]}
                    onChange={onChange}
                    type={content.type}
                    required
                    disabled={otpState.otpVerified || otpState.isLoading}
                    icon="email"
                  />
                  <div className="px-8 pt-2">
                    {otpState.otpVerified ? (
                      <p className="text-sm text-green-400" role="status">
                        Email verified successfully.
                      </p>
                    ) : otpState.otpSent ? (
                      <div className="flex flex-wrap items-center gap-2">
                        <input
                          type="text"
                          inputMode="numeric"
                          maxLength={4}
                          value={otpState.otp}
                          onChange={(event) => {
                            const otp = event.target.value.replace(/\D/g, "");
                            setOtpState((prev) => ({ ...prev, otp }));
                          }}
                          placeholder="4-digit code"
                          aria-label="Email verification code"
                          autoComplete="one-time-code"
                          className="w-32 rounded border border-white bg-background px-2 py-2 text-center tracking-widest text-white"
                        />
                        <button
                          type="button"
                          onClick={handleVerifyOTP}
                          disabled={otpState.isLoading || otpState.otp.length !== 4}
                          className="rounded bg-[#0066ff] px-4 py-2 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {otpState.isLoading ? "Verifying..." : "Verify"}
                        </button>
                        <p className="w-full text-xs text-blue-300">
                          Code expires in {formatTime(otpState.countdown)}.
                        </p>
                      </div>
                    ) : (
                      <AnimatePresence initial={false}>
                        {formState.email.trim() && (
                          <motion.div
                            initial={{ opacity: 0, height: 0, y: -6 }}
                            animate={{ opacity: 1, height: "auto", y: 0 }}
                            exit={{ opacity: 0, height: 0, y: -6 }}
                            transition={{ duration: 0.25, ease: "easeOut" }}
                            className="overflow-hidden"
                          >
                            <button
                              type="button"
                              onClick={handleSendOTP}
                              disabled={otpState.isLoading}
                              className="rounded bg-[#0066ff] px-4 py-2 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              {otpState.isLoading
                                ? "Sending..."
                                : otpState.canResend
                                ? "Resend code"
                                : "Send verification code"}
                            </button>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    )}
                  </div>
                </div>
              );
            }

            const icon =
              content.state === "firstName" || content.state === "lastName"
                ? "name"
                : content.state === "phone"
                ? "phone"
                : content.state === "email"
                ? "email"
                : content.state === "job"
                ? "message"
                : content.state === "interest"
                ? "interest"
                : content.state === "portfolio"
                ? "portfolio"
                : undefined;
            return (
              <InputField
                className="basis-5/12"
                key={content.name}
                labelName={content.name}
                name={content.state}
                value={formState[key]}
                onChange={onChange}
                type={content.type}
                required
                icon={icon}
              />
            );
          })}
        </div>
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="careers-website">Leave this field empty</label>
          <input
            id="careers-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>
        {/** submit button */}
        <div ref={submitButtonRef} className="relative inline-block mt-8 mb-6">
          <div className="animated-border-layer absolute inset-0 0 border-2 border-[#0066ff] rounded-lg pointer-events-none" />
          <button
            type="submit"
            disabled={!isSubmitEnabled}
            className={`main-button-link relative z-10 flex items-center justify-center px-6 py-3 rounded-lg font-amazingSlab font-bold text-lg bg-[#0066ff] text-white border border-[#0066ff] disabled:cursor-not-allowed disabled:opacity-50 ${
              isSubmitEnabled ? "hover:bg-[#0052cc]" : ""
            }`}
          >
            {otpState.isLoading ? "Submitting..." : "Submit"}
          </button>
        </div>
      </form>
      <ToastContainer />
    </div>
  );
}

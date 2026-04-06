import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import logo from "../assets/AI LOGO (2).png";

const OTP_LENGTH = 4;
const RESEND_SECONDS = 30;
const DEMO_OTP = "1234";

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const otpRefs = useRef([]);

  const redirectTo =
    location.state?.redirectTo && location.state.redirectTo !== "/login"
      ? location.state.redirectTo
      : "/";

  const [step, setStep] = useState("entry");
  const [identifier, setIdentifier] = useState(() =>
    typeof location.state?.identifier === "string" ? location.state.identifier : ""
  );
  const [otpValues, setOtpValues] = useState(Array(OTP_LENGTH).fill(""));
  const [error, setError] = useState("");
  const [infoMessage, setInfoMessage] = useState(() =>
    typeof location.state?.infoMessage === "string" ? location.state.infoMessage : ""
  );
  const [secondsLeft, setSecondsLeft] = useState(RESEND_SECONDS);

  const normalizedIdentifier = identifier.trim();
  const otpValue = otpValues.join("");
  const isMobile = /^\d{10}$/.test(normalizedIdentifier);
  const isEmail = /^\S+@\S+\.\S+$/.test(normalizedIdentifier);
  const maskedMobile = useMemo(() => {
    if (!isMobile) return normalizedIdentifier;
    return `${normalizedIdentifier.slice(0, 2)}******${normalizedIdentifier.slice(-2)}`;
  }, [isMobile, normalizedIdentifier]);

  useEffect(() => {
    if (step !== "otp" || secondsLeft <= 0) return undefined;

    const timer = window.setTimeout(() => {
      setSecondsLeft((current) => current - 1);
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [secondsLeft, step]);

  useEffect(() => {
    if (step === "otp") {
      otpRefs.current[0]?.focus();
    }
  }, [step]);

  const goBack = () => {
    navigate(-1);
  };

  const handleContinueFromEntry = () => {
    if (!normalizedIdentifier) {
      setError("Enter your email or mobile number.");
      return;
    }

    if (!isMobile) {
      setError(
        isEmail
          ? "Mobile OTP sign in is available in this frontend flow. Please use a 10-digit mobile number."
          : "Enter a valid 10-digit mobile number to continue with OTP."
      );
      return;
    }

    setError("");
    setInfoMessage(`A 4-digit verification code has been sent to ${maskedMobile}. Use ${DEMO_OTP} for demo access.`);
    setOtpValues(Array(OTP_LENGTH).fill(""));
    setSecondsLeft(RESEND_SECONDS);
    setStep("otp");
  };

  const handleOtpChange = (index, value) => {
    const digit = value.replace(/\D/g, "").slice(-1);
    const nextOtp = [...otpValues];
    nextOtp[index] = digit;
    setOtpValues(nextOtp);
    setError("");

    if (digit && index < OTP_LENGTH - 1) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index, event) => {
    if (event.key === "Backspace" && !otpValues[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (event) => {
    event.preventDefault();
    const pastedDigits = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, OTP_LENGTH)
      .split("");

    if (!pastedDigits.length) return;

    const nextOtp = Array(OTP_LENGTH).fill("");
    pastedDigits.forEach((digit, index) => {
      nextOtp[index] = digit;
    });

    setOtpValues(nextOtp);
    setError("");
    otpRefs.current[Math.min(pastedDigits.length, OTP_LENGTH) - 1]?.focus();
  };

  const handleChangeNumber = () => {
    setStep("entry");
    setError("");
    setInfoMessage("");
    setOtpValues(Array(OTP_LENGTH).fill(""));
  };

  const handleResendOtp = () => {
    if (secondsLeft > 0) return;
    setSecondsLeft(RESEND_SECONDS);
    setError("");
    setInfoMessage(`A fresh demo code has been sent to ${maskedMobile}. Use ${DEMO_OTP} to continue.`);
    setOtpValues(Array(OTP_LENGTH).fill(""));
    otpRefs.current[0]?.focus();
  };

  const handleOtpSubmit = () => {
    if (otpValue.length !== OTP_LENGTH) {
      setError("Enter the 4-digit OTP to continue.");
      return;
    }

    if (otpValue !== DEMO_OTP) {
      setError("Invalid OTP. Use 1234 for this frontend-safe demo flow.");
      return;
    }

    const loggedInUser = {
      name: "",
      email: isEmail ? normalizedIdentifier : "",
      mobile: isMobile ? normalizedIdentifier : "",
    };

    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("userData", JSON.stringify(loggedInUser));
    window.dispatchEvent(new Event("eleczo-auth-changed"));
    navigate(redirectTo, { replace: true });
  };

  return (
    <main className="min-h-[calc(100vh-180px)] bg-[#f5f5f5] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[430px]">
        <button
          type="button"
          onClick={goBack}
          className="mb-4 inline-flex items-center gap-2 text-[13px] font-medium text-slate-600 transition hover:text-slate-900"
        >
          <ArrowLeft size={16} />
          Back
        </button>

        <section className="overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
          <div className="border-b border-slate-100 px-7 py-6 text-center">
            <img src={logo} alt="Arcot" className="mx-auto h-16 w-auto object-contain" />
          </div>

          <div className="px-7 py-7 sm:px-8">
            {step === "entry" ? (
              <div className="space-y-5">
                <div>
                  <h1 className="text-[28px] font-semibold text-slate-900">Sign in</h1>
                  <p className="mt-1 text-[14px] text-slate-500">
                    Enter your email or mobile number to continue.
                  </p>
                </div>

                <div>
                  <label className="mb-2 block text-[13px] font-medium text-slate-700">
                    Email or Mobile number
                  </label>
                  <input
                    type="text"
                    value={identifier}
                    onChange={(event) => {
                      setIdentifier(event.target.value);
                      setError("");
                    }}
                    placeholder="Enter email or 10-digit mobile number"
                    className="h-12 w-full rounded-[12px] border border-slate-300 px-4 text-[14px] text-slate-900 outline-none transition focus:border-[#111111]"
                  />
                </div>

                {error ? (
                  <p className="rounded-[12px] border border-slate-200 bg-slate-100 px-3 py-2 text-[13px] font-medium text-slate-700">
                    {error}
                  </p>
                ) : null}

                {!error && infoMessage ? (
                  <p className="rounded-[12px] border border-slate-200 bg-slate-100 px-3 py-2 text-[13px] font-medium text-slate-700">
                    {infoMessage}
                  </p>
                ) : null}

                <button
                  type="button"
                  onClick={handleContinueFromEntry}
                  className="h-11 w-full rounded-[12px] bg-[#111111] text-[14px] font-semibold text-white transition hover:bg-[#000000]"
                >
                  Continue
                </button>

                <div className="flex items-center gap-3 text-[12px] text-slate-400">
                  <span className="h-px flex-1 bg-slate-200" />
                  New to Arcot?
                  <span className="h-px flex-1 bg-slate-200" />
                </div>

                <button
                  type="button"
                  onClick={() => navigate("/register", { state: { redirectTo } })}
                  className="h-11 w-full rounded-[12px] border border-slate-300 bg-white text-[14px] font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
                >
                  Create your Arcot account
                </button>
              </div>
            ) : (
              <div className="space-y-5">
                <div>
                  <h1 className="text-[28px] font-semibold text-slate-900">Verify OTP</h1>
                  <p className="mt-1 text-[14px] text-slate-500">
                    Enter the verification code to complete sign in.
                  </p>
                </div>

                <div className="flex items-start gap-3 rounded-[14px] border border-slate-200 bg-slate-100 px-4 py-3 text-slate-800">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
                  <p className="text-[13px] leading-5">{infoMessage}</p>
                </div>

                <div className="flex items-center justify-between rounded-[14px] border border-slate-200 bg-slate-50 px-4 py-3">
                  <div>
                    <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-slate-500">
                      Mobile number
                    </p>
                    <p className="mt-1 text-[15px] font-semibold text-slate-900">{maskedMobile}</p>
                  </div>
                  <button
                    type="button"
                    onClick={handleChangeNumber}
                    className="text-[13px] font-semibold text-[#111111] transition hover:text-[#000000]"
                  >
                    Change
                  </button>
                </div>

                <div>
                  <div className="flex justify-between gap-3">
                    {otpValues.map((digit, index) => (
                      <input
                        key={index}
                        ref={(element) => {
                          otpRefs.current[index] = element;
                        }}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(event) => handleOtpChange(index, event.target.value)}
                        onKeyDown={(event) => handleOtpKeyDown(index, event)}
                        onPaste={handleOtpPaste}
                        className="h-14 w-14 rounded-[14px] border border-slate-300 text-center text-[22px] font-semibold text-slate-900 outline-none transition focus:border-[#111111]"
                      />
                    ))}
                  </div>
                  <div className="mt-3 flex items-center justify-between text-[13px]">
                    <p className="text-slate-500">
                      {secondsLeft > 0 ? `Resend OTP in 00:${String(secondsLeft).padStart(2, "0")}` : "Didn't receive the OTP?"}
                    </p>
                    <button
                      type="button"
                      onClick={handleResendOtp}
                      disabled={secondsLeft > 0}
                      className={`font-semibold ${secondsLeft > 0 ? "text-slate-300" : "text-[#111111] hover:text-[#000000]"}`}
                    >
                      Resend
                    </button>
                  </div>
                </div>

                {error ? (
                  <p className="rounded-[12px] border border-slate-200 bg-slate-100 px-3 py-2 text-[13px] font-medium text-slate-700">
                    {error}
                  </p>
                ) : null}

                <button
                  type="button"
                  onClick={handleOtpSubmit}
                  className="h-11 w-full rounded-[12px] bg-[#111111] text-[14px] font-semibold text-white transition hover:bg-[#000000]"
                >
                  Continue
                </button>

                <button
                  type="button"
                  onClick={() => setError("Password login is not connected yet in this frontend-safe flow.")}
                  className="h-11 w-full rounded-[12px] border border-slate-300 bg-white text-[14px] font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
                >
                  Login With Password
                </button>
              </div>
            )}

            <p className="mt-6 text-center text-[12px] text-slate-400">
              Frontend-safe login flow. Connect your backend OTP service here when ready.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}


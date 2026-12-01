
"use client";

import SectionTitle from "../../app/components/SectionTitle";

import {
  Mail,
  Phone,
  MapPin,
  Send,
  SquareArrowRightExit,
  X,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const [showMap, setShowMap] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [copied, setCopied] = useState("");
  const [submitStatus, setSubmitStatus] = useState({
    type: "",
    message: "",
  });

  const formRef = useRef(null);

  // EMAILJS CONFIGURATION
  const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
  const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
  const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

  // SEND EMAIL
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSending) return;

    setSubmitStatus({
      type: "",
      message: "",
    });

    const form = formRef.current;

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      setSubmitStatus({
        type: "error",
        message: "Email configuration is missing. Please try again later.",
      });
      return;
    }

    try {
      setIsSending(true);

      await emailjs.sendForm(
        SERVICE_ID,
        TEMPLATE_ID,
        form,
        {
          publicKey: PUBLIC_KEY,
        }
      );

      setSubmitStatus({
        type: "success",
        message: "Your message has been sent successfully!",
      });

      form.reset();

    } catch (error) {
      console.error("Email sending failed:", error);

      setSubmitStatus({
        type: "error",
        message: "Unable to send your message. Please try again.",
      });

    } finally {
      setIsSending(false);
    }
  };

  // COPY EMAIL / PHONE
  const handleCopy = async (value, type) => {
    try {
      await navigator.clipboard.writeText(value);

      setCopied(type);

      setTimeout(() => {
        setCopied("");
      }, 1500);

    } catch (error) {
      console.error("Copy failed:", error);
    }
  };

  return (
    <section className="py-20">
      <SectionTitle title="Contact" />

      <div className="grid lg:grid-cols-2 gap-6 sm:gap-10">

        {/* LEFT SIDE */}
        <div className="min-w-0 bg-gradient-to-br from-[#fba85a]/15 to-[#f87295]/15 backdrop-blur-xl border border-white/20 shadow-2xl rounded-3xl p-5 sm:p-8">

          <h3 className="text-2xl sm:text-3xl font-bold mb-4">
            Let's Work Together
          </h3>

          <p className="text-gray-600 mb-8 leading-relaxed">
            I'm always interested in new opportunities,
            freelance projects, and collaborations.
            Feel free to contact me anytime.
          </p>

          <div className="space-y-6">

            {/* EMAIL */}
            <div className="flex items-center gap-4">

              <div className="bg-indigo-100 p-3 rounded-full shrink-0">
                <Mail className="text-indigo-600" />
              </div>

              <div
                onClick={() =>
                  handleCopy(
                    "mohamadhaashim006@gmail.com",
                    "email"
                  )
                }
                className="min-w-0 cursor-pointer"
              >
                <h4 className="font-semibold">Email</h4>

                <p className="text-gray-500 text-sm sm:text-base [overflow-wrap:anywhere]">
                  mohamadhaashim006@gmail.com
                </p>

                {copied === "email" && (
                  <span className="text-green-500 text-sm">
                    Copied!
                  </span>
                )}
              </div>

            </div>

            {/* PHONE */}
            <div className="flex items-center gap-4">

              <div className="bg-indigo-100 p-3 rounded-full shrink-0">
                <Phone className="text-indigo-600" />
              </div>

              <div
                onClick={() =>
                  handleCopy("+91 7639745337", "phone")
                }
                className="min-w-0 cursor-pointer"
              >
                <h4 className="font-semibold">Phone</h4>

                <p className="text-gray-500">
                  +91 7639745337
                </p>

                {copied === "phone" && (
                  <span className="text-green-500 text-sm">
                    Copied!
                  </span>
                )}
              </div>

            </div>

            {/* LOCATION */}
            <div className="flex items-center gap-4">

              <div className="bg-indigo-100 p-3 rounded-full shrink-0">
                <MapPin className="text-indigo-600" />
              </div>

              <div className="min-w-0">
                <h4 className="font-semibold">Location</h4>

                <p className="text-gray-500">
                  Manigramam, Tamil Nadu
                </p>
              </div>

            </div>

          </div>

          {/* MAP BUTTON */}
          <div className="pt-4">

            <button
              type="button"
              onClick={() => setShowMap(true)}
              className="group relative mt-6 px-6 py-3 rounded-xl text-white font-semibold bg-gradient-to-r from-[#fba85a] to-[#f87295] shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center justify-center min-w-[160px]"
            >
              <span className="transition-all duration-300 group-hover:opacity-0 group-hover:scale-75">
                Open Map →
              </span>

              <MapPin
                size={22}
                className="absolute opacity-0 scale-50 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300"
              />
            </button>

          </div>

        </div>

        {/* RIGHT SIDE FORM */}
        <div className="min-w-0 bg-gradient-to-br from-[#fba85a]/15 to-[#f87295]/15 backdrop-blur-xl border border-white/20 shadow-2xl rounded-3xl p-5 sm:p-8">

          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            {/* NAME */}
            <div>
              <label className="block mb-2 font-medium">
                Your Good Name
              </label>

              <input
                type="text"
                name="from_name"
                placeholder="Enter your name"
                required
                minLength={2}
                maxLength={100}
                autoComplete="name"
                className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#f87295] focus:border-[#fba85a] transition-all duration-300"
              />
            </div>

            {/* EMAIL */}
            <div>
              <label className="block mb-2 font-medium">
                Email Address
              </label>

              <input
                type="email"
                name="from_email"
                placeholder="Enter your email"
                required
                maxLength={254}
                autoComplete="email"
                className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#f87295] focus:border-[#fba85a] transition-all duration-300"
              />
            </div>

            {/* MESSAGE */}
            <div>
              <label className="block mb-2 font-medium">
                Message
              </label>

              <textarea
                name="message"
                rows={6}
                placeholder="Write your message..."
                required
                minLength={10}
                maxLength={3000}
                className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#f87295] focus:border-[#fba85a] transition-all duration-300 resize-none"
              />
            </div>

            {/* STATUS MESSAGE */}
            {submitStatus.message && (
              <div
                className={`flex items-center gap-2 p-3 rounded-xl text-sm ${
                  submitStatus.type === "success"
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
                role="status"
                aria-live="polite"
              >
                {submitStatus.type === "success" ? (
                  <CheckCircle size={18} />
                ) : (
                  <AlertCircle size={18} />
                )}

                <span>{submitStatus.message}</span>
              </div>
            )}

            {/* SEND BUTTON */}
            
<button
  type="submit"
  disabled={isSending}
  className="group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-xl bg-gradient-to-r from-[#fba85a] to-[#f87295] px-5 py-3.5 font-semibold text-white shadow-md transition-all duration-300 hover:scale-[1.02] hover:shadow-lg active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:scale-100"
>
  <span
    className={`transition-all duration-300 ${
      isSending
        ? "translate-y-3 opacity-0"
        : "translate-y-0 opacity-100"
    }`}
  >
    Send Message
  </span>

  <Send
    size={19}
    className={`transition-all duration-500 ${
      isSending
        ? "translate-x-8 -translate-y-8 rotate-45 opacity-0"
        : "translate-x-0 translate-y-0 rotate-0 opacity-100 group-hover:translate-x-1"
    }`}
  />

  {isSending && (
    <span className="absolute inset-0 flex items-center justify-center gap-2">
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
      <span>Sending...</span>
    </span>
  )}
{/* </button> */}


              {isSending && (
                <span className="absolute animate-pulse">
                  Sending...
                </span>
              )}

            </button>

          </form>

        </div>

      </div>

      {/* MAP MODAL */}
      {showMap && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
          onClick={() => setShowMap(false)}
        >

          <div
            className="relative bg-white rounded-2xl shadow-2xl w-[90%] max-w-4xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              type="button"
              onClick={() => setShowMap(false)}
              aria-label="Close map"
              className="group absolute top-4 right-4 z-10 bg-red-500 text-white px-3 py-2 rounded-lg flex items-center justify-center overflow-hidden transition-all duration-300 hover:bg-red-600"
            >
              <span className="transition-all duration-300 group-hover:opacity-0">
                <X size={20} />
              </span>

              <SquareArrowRightExit
                size={18}
                className="absolute opacity-0 scale-50 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300"
              />
            </button>

            <iframe
              title="Google Maps location"
              src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d307.907207878161!2d79.81284457677417!3d11.160738236869836!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1sen!2sin!4v1782677638081!5m2!1sen!2sin"
              width="100%"
              height="500"
              style={{ border: 0, height: "min(500px, 70svh)", minHeight: 260 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

          </div>

        </div>
      )}

    </section>
  );
}

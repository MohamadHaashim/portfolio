import SectionTitle from "../../app/components/SectionTitle";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  SquareArrowRightExit,
  X
} from "lucide-react";
import { useState } from "react";
export default function Contact() {
    const [showMap, setShowMap] = useState(false);
    const [isSending, setIsSending] = useState(false);

const handleSubmit = () => {
  setIsSending(true);

  setTimeout(() => {
    setIsSending(false);
  }, 1000);
};

  return (
    <section className="py-20">
      <SectionTitle title="Contact" />

      <div className="grid lg:grid-cols-2 gap-10 ">
        
        {/* Left Side */}
<div className="bg-gradient-to-br from-[#fba85a]/15 to-[#f87295]/15 backdrop-blur-xl border border-white/20 shadow-2xl rounded-3xl p-8">
          <h3 className="text-3xl font-bold mb-4">
            Let's Work Together
          </h3>

          <p className="text-gray-600 mb-8 leading-relaxed">
            I'm always interested in new opportunities,
            freelance projects, and collaborations.
            Feel free to contact me anytime.
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="bg-indigo-100 p-3 rounded-full">
                <Mail className="text-indigo-600" />
              </div>
              <div>
                <h4 className="font-semibold">Email</h4>
                <p className="text-gray-500">
                  yourmail@gmail.com
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-indigo-100 p-3 rounded-full">
                <Phone className="text-indigo-600" />
              </div>
              <div>
                <h4 className="font-semibold">Phone</h4>
                <p className="text-gray-500">
                  +91 98765 43210
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-indigo-100 p-3 rounded-full">
                <MapPin className="text-indigo-600" />
              </div>
              <div>
                <h4 className="font-semibold">Location</h4>
                <p className="text-gray-500">
                  Mayiladuthurai, Tamil Nadu
                </p>
              </div>
            </div>
          </div>
         <div className="pt-4">
          <button
            onClick={() => setShowMap(true)}
            className="group mt-6 px-6 py-3 rounded-xl text-white font-semibold bg-gradient-to-r from-[#fba85a] to-[#f87295] shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center justify-center min-w-[160px]"
          >
            {/* Text */}
            <span className="transition-all duration-300 group-hover:opacity-0 group-hover:scale-75">
              Open Map →
            </span>

            {/* Icon */}
            <MapPin
              size={22}
              className="absolute opacity-0 scale-50 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300"
            />
          </button>
        </div>
        </div>
    
        {/* Right Side Form */}
        <div className="bg-gradient-to-br from-[#fba85a]/15 to-[#f87295]/15 backdrop-blur-xl border border-white/20 shadow-2xl rounded-3xl p-8">
          <form className="space-y-5">
            <div>
              <label className="block mb-2 font-medium">
                Your Name
              </label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#f87295] focus:border-[#fba85a] transition-all duration-300"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#f87295] focus:border-[#fba85a] transition-all duration-300"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">
                Message
              </label>
              <textarea
                rows={6}
                placeholder="Write your message..."
               className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#f87295] focus:border-[#fba85a] transition-all duration-300"
              />
            </div>

           <button
  type="button"
  onClick={handleSubmit}
  className="relative overflow-hidden w-full flex items-center justify-center bg-gradient-to-r from-[#fba85a] to-[#f87295] text-white py-3 rounded-xl font-semibold hover:scale-105 transition duration-300"
>
  {/* Button Text */}
  <span className={`${isSending ? "opacity-0" : "opacity-100"} transition-opacity duration-300`}>
    Send Message
  </span>

  {/* Flying Icon */}
  <Send
  size={20}
  className={`transition-all duration-1000 ease-in-out ${
    isSending
      ? "translate-x-[180px] -translate-y-8 opacity-0"
      : "translate-x-1 opacity-100"
  }`}
/>
</button>
          </form>
        </div>
      </div>
       {showMap && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs">
          <div className="relative bg-white rounded-2xl shadow-2xl w-[90%] max-w-4xl overflow-hidden">

           <button
  onClick={() => setShowMap(false)}
  className="group absolute top-4 right-4 z-10 bg-red-500 text-white px-3 py-1 rounded-lg flex items-center justify-center overflow-hidden transition-all duration-300 hover:bg-red-600"
>
  <span className="transition-all duration-300 group-hover:opacity-0">
    <X
      size={18}
      className="w-5 h-6"
      />
  </span>

  <SquareArrowRightExit
    size={18}
    className="absolute opacity-0 scale-50 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300"
  />
</button>

            <iframe
              src="https://www.google.com/maps?q=Mayiladuthurai,Tamil%20Nadu&output=embed"
              width="100%"
              height="500"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
            />
          </div>
                </div>
      )}

    </section>
  );
}
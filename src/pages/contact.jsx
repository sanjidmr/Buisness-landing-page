import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="bg-[#0b0f19] text-gray-200 min-h-screen font-sans">
      <section className="pt-32 pb-20 text-center px-6">
        <h1 className="text-4xl md:text-5xl font-bold">Contact Me</h1>
        <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
          Have a project in mind or want to work together? Feel free to reach out.
        </p>
      </section>

      <section className="pb-24">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="bg-[#11162a] rounded-2xl p-6 flex items-start gap-4">
              <Mail className="text-indigo-400" />
              <div>
                <h3 className="font-semibold">Email</h3>
                <p className="text-gray-400 text-sm">mrsanjid2007@gmail.com</p>
              </div>
            </div>
            <div className="bg-[#11162a] rounded-2xl p-6 flex items-start gap-4">
              <Phone className="text-indigo-400" />
              <div>
                <h3 className="font-semibold">Phone</h3>
                <p className="text-gray-400 text-sm">+880 1645832896</p>
              </div>
            </div>
            <div className="bg-[#11162a] rounded-2xl p-6 flex items-start gap-4">
              <MapPin className="text-indigo-400" />
              <div>
                <h3 className="font-semibold">Location</h3>
                <p className="text-gray-400 text-sm">Bangladesh</p>
              </div>
            </div>
          </div>

          <form className="bg-[#11162a] rounded-2xl p-8 space-y-6">
            <div>
              <label className="text-sm text-gray-400">Your Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full mt-2 px-4 py-3 rounded-xl bg-[#0b0f19] border border-white/5 focus:outline-none focus:border-indigo-400"
              />
            </div>
            <div>
              <label className="text-sm text-gray-400">Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full mt-2 px-4 py-3 rounded-xl bg-[#0b0f19] border border-white/5 focus:outline-none focus:border-indigo-400"
              />
            </div>
            <div>
              <label className="text-sm text-gray-400">Message</label>
              <textarea
                rows="5"
                placeholder="Write your message"
                className="w-full mt-2 px-4 py-3 rounded-xl bg-[#0b0f19] border border-white/5 focus:outline-none focus:border-indigo-400"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-indigo-500 hover:bg-indigo-600 transition"
            >
              Send Message <Send size={18} />
            </button>
          </form>
        </div>
      </section>

      <footer className="py-6 text-center text-gray-500 text-sm border-t border-white/5">
        © 2025 Sanjid.dev — Let’s work together
      </footer>
    </div>
  );
}
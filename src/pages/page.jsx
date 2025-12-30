import { ArrowRight, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";


export default function LandingPage() {
    return (
        <div className="bg-[#0b0f19] text-gray-200 font-sans">
            <header className="fixed top-0 w-full z-50 bg-[#0b0f19]/80 backdrop-blur border-b border-white/5">
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    <h1 className="text-xl font-bold text-indigo-400">Sanjid.dev</h1>
                    <nav className="hidden md:flex gap-8 text-sm text-gray-400">
                        <a href="#features" className="hover:text-white">Features</a>
                        <a href="#services" className="hover:text-white">Services</a>
                        <a href="#pricing" className="hover:text-white">Pricing</a>
                        <a href="#contact" className="hover:text-white"><Link to="/contact">Contact</Link>
                            </a>
                    </nav>
                    <button className="px-5 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-600 transition text-sm">
                        Get Started
                    </button>
                </div>
            </header>

            <section className="pt-32 pb-24 px-6 text-center">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-4xl md:text-6xl font-bold leading-tight">
                        Build Modern <span className="text-indigo-400">Web Experiences</span>
                    </h2>
                    <p className="mt-6 text-gray-400 text-lg">
                        We design and develop fast, clean and scalable websites for modern businesses.
                    </p>
                    <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
                        <button className="px-8 py-4 rounded-xl bg-indigo-500 hover:bg-indigo-600 transition flex items-center gap-2 justify-center">
                            Start Your Project <ArrowRight size={18} />
                        </button>
                        <button className="px-8 py-4 rounded-xl border border-gray-600 hover:border-indigo-400 transition">
                            View Work
                        </button>
                    </div>
                </div>
            </section>

            <section id="features" className="py-24 bg-[#11162a]">
                <div className="max-w-6xl mx-auto px-6">
                    <h3 className="text-3xl font-bold text-center mb-14">Why Choose Us</h3>
                    <div className="grid md:grid-cols-3 gap-8">
                        {["Clean UI Design", "High Performance", "Responsive Layout"].map((item) => (
                            <div key={item} className="bg-[#0b0f19] p-8 rounded-2xl hover:scale-105 transition">
                                <CheckCircle className="text-indigo-400 mb-4" />
                                <h4 className="text-xl font-semibold mb-2">{item}</h4>
                                <p className="text-gray-400 text-sm">
                                    Modern and professional design focused on user experience and performance.
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section id="services" className="py-24">
                <div className="max-w-6xl mx-auto px-6">
                    <h3 className="text-3xl font-bold text-center mb-14">Our Services</h3>
                    <div className="grid md:grid-cols-4 gap-6">
                        {["Landing Pages", "Web Apps", "UI/UX Design", "Maintenance"].map(service => (
                            <div key={service} className="border border-white/5 rounded-xl p-6 text-center hover:border-indigo-400 transition">
                                <p className="font-semibold">{service}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section id="pricing" className="py-24 bg-[#11162a]">
                <div className="max-w-6xl mx-auto px-6">
                    <h3 className="text-3xl font-bold text-center mb-14">Simple Pricing</h3>
                    <div className="grid md:grid-cols-3 gap-8">
                        {["Starter", "Professional", "Enterprise"].map(plan => (
                            <div key={plan} className="bg-[#0b0f19] rounded-2xl p-8 text-center">
                                <h4 className="text-xl font-semibold mb-4">{plan}</h4>
                                <p className="text-3xl font-bold text-indigo-400 mb-6">$99+</p>
                                <button className="w-full py-3 rounded-xl bg-indigo-500 hover:bg-indigo-600 transition">
                                    Choose Plan
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section id="contact" className="py-24 text-center">
                <h3 className="text-3xl font-bold mb-6">Ready to Start?</h3>
                <p className="text-gray-400 mb-8">Let’s build something professional together.</p>
                <button className="px-10 py-4 rounded-xl bg-indigo-500 hover:bg-indigo-600 transition">
                    <Link to="/contact"> Contact Now
                    </Link>
                </button>
            </section>

            <footer className="py-6 text-center text-gray-500 text-sm border-t border-white/5">
                © 2025 Sanjid.dev — All rights reserved
            </footer>
        </div>
    );
}

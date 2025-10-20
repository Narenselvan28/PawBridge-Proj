// src/components/LandingPage.jsx
import React, { useEffect, useState } from "react";
import {
    PawPrint,
    MapPin,
    Heart,
    Users,
    CheckCircle,
    Lightbulb,
    MessageSquare,
    Clock,
    Send,
    // CORRECTED IMPORTS: Use non-prefixed names from 'lucide-react'
    Dog,      // Replaces LuDog
    LogOut,   // Replaces LuLogOut
    LogIn,    // Replaces LuLogIn
} from "lucide-react";
// We don't need 'react-icons/lu' imported separately if all icons are Lucide
import dogpana from "../../resources/Gemini_Generated_Image_2xzhuw2xzhuw2xzh.png"; // adjust path if required

// NOTE: Since the original Navbar was merged here, we are using the components defined below.

const PRIMARY = "#D64740";
const ACCENT = "#4ECDC4";
const BG = "#F7FFF7";
const FONT_FAMILY = "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue'";

// --- Scroll-Animated Navbar Component (Updated to use correct imports) ---
function Navbar({ onLogin }) {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const buttonText = isLoggedIn ? "Logout" : "Login";
    // CORRECTED USAGE: Use the imported icons (Dog, LogOut, LogIn)
    const ButtonIcon = isLoggedIn ? LogOut : LogIn;

    // Dynamic classes for fade-down sticky effect
    const headerClasses = `
        sticky top-0 z-40 border-b border-gray-200 transition-all duration-300 ease-in-out
        ${scrolled
            ? 'bg-white/95 backdrop-blur-md opacity-100 shadow-lg'
            : 'bg-white opacity-95 shadow-sm'
        }
    `;

    return (
        <header className={headerClasses}>
            <div className="flex justify-between items-center max-w-7xl mx-auto px-6 py-3">
                {/* Logo */}
                <a href="#" className="flex items-center gap-2 group">
                    <div className="p-2 rounded-full transition group-hover:bg-[#D54644]/20" style={{ background: scrolled ? '#D54644/10' : '#D54644/5' }}>
                        {/* CORRECTED USAGE */}
                        <Dog className="text-3xl" style={{ color: PRIMARY }} />
                    </div>
                    <h1 className="text-2xl md:text-3xl font-semibold text-gray-800 tracking-tight transition group-hover:text-black">
                        PawBridge
                    </h1>
                </a>

                {/* Tagline */}
                <div className="hidden lg:block">
                    <p className="text-gray-600 text-base font-medium">
                        Building bridges between paws and people.
                    </p>
                </div>

                {/* Action Button */}
                <button
                    onClick={() => {
                        setIsLoggedIn(!isLoggedIn);
                        if (!isLoggedIn) onLogin();
                    }}
                    className="flex items-center gap-2 px-5 py-2 text-white font-medium rounded-full
                                shadow-lg shadow-red-300/50 hover:shadow-xl transition-all duration-300 ease-in-out
                                hover:scale-[1.04] active:scale-[0.98] focus:ring-4 focus:ring-red-200"
                    style={{ backgroundColor: PRIMARY }}
                >
                    <ButtonIcon className="text-lg" />
                    {buttonText}
                </button>
            </div>
        </header>
    );
}
// --- END Navbar ---


function LoadingPaw({ size = 64 }) {
    return (
        <div className="flex items-center justify-center">
            <div className="paw-wrap">
                <svg
                    viewBox="0 0 24 24"
                    width={size}
                    height={size}
                    fill={PRIMARY}
                    className="paw-icon"
                    aria-hidden
                >
                    <path d="M4 11c0-1.657 1.343-3 3-3s3 1.343 3 3-1.343 3-3 3-3-1.343-3-3zm7-5c0-1.657 1.343-3 3-3s3 1.343 3 3-1.343 3-3 3-3-1.343-3-3zm7.5 7.5c0-1.933-1.567-3.5-3.5-3.5-.847 0-1.622.298-2.212.788C15.09 10.581 15 10 14.5 9.5 13.667 8.667 12.5 8 11 8S8.333 8.667 7.5 9.5c-.5.5-.59 1.081-.288 1.788C6.123 10.798 5.348 10.5 4.5 10.5 2.567 10.5 1 12.067 1 14s1.567 3.5 3.5 3.5c.874 0 1.666-.335 2.267-.878C7.567 17.45 8.26 17.5 9 17.5c1.333 0 2.667-.5 4-1.5 1.333 1 2.667 1.5 4 1.5.74 0 1.433-.05 2.233-.378.6.543 1.393.878 2.267.878C22.433 17.5 24 15.933 24 14s-1.567-3.5-3.5-3.5z" />
                </svg>
            </div>

            <style jsx>{`
        .paw-wrap {
        width: ${size}px;
        height: ${size}px;
        display: grid;
        place-items: center;
        }
        .paw-icon {
          transform-origin: center;
          animation: paw-breathe 2200ms ease-in-out infinite;
          filter: drop-shadow(0 6px 18px rgba(214, 100, 80, 0.18));
        }
        @keyframes paw-breathe {
          0% {
            transform: translateY(0) scale(1);
          }
          40% {
            transform: translateY(-6px) scale(1.03);
          }
          80% {
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
        </div>
    );
}

function HeroSection({ onLogin }) {
    return (
        <section className="relative w-full h-[78vh] overflow-hidden">
            <img
                src={dogpana}
                alt="Rescue dog banner"
                className="w-full h-full object-cover brightness-75"
                style={{ filter: "brightness(0.75) saturate(1.05)" }}
            />

            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute -left-10 -top-6 opacity-20 animate-float-slow">
                    <PawPrint className="w-28 h-28" style={{ color: PRIMARY }} />
                </div>
                <div className="absolute right-10 top-16 opacity-12 animate-float">
                    <Heart className="w-20 h-20" style={{ color: ACCENT }} />
                </div>
            </div>

            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 animate-fade-in-up">
                <h1
                    className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-4 tracking-tight leading-tight"
                    style={{ fontFamily: FONT_FAMILY }}
                >
                    <span className="block">Together we turn</span>
                    <span className="block text-white/90">compassion into</span>
                    <span className="block" style={{ color: PRIMARY }}>
                        action.
                    </span>
                </h1>

                <p className="text-md sm:text-lg md:text-xl text-white/85 max-w-2xl mb-8 animate-fade-in-up delay-200">
                    PawBridge connects citizens, volunteers, shelters, and hospitals —
                    making rescue faster, adoptions kinder, and emergency care reachable.
                </p>

                <div className="flex gap-4 items-center animate-fade-in-up delay-400">
                    <button
                        onClick={onLogin}
                        className="px-8 py-3 rounded-full font-semibold shadow-2xl transform transition hover:scale-[1.02] focus:ring-4 focus:ring-red-200"
                        style={{
                            backgroundColor: PRIMARY,
                            color: "#fff",
                            boxShadow: "0 10px 30px rgba(214,100,64,0.18)",
                        }}
                    >
                        Login / Register
                    </button>

                    <a
                        href="#why"
                        className="px-6 py-3 rounded-full border border-white/30 text-white/90 font-medium hover:bg-white/20 transition hover:border-white"
                    >
                        Learn More
                    </a>
                </div>

                <div className="flex flex-wrap justify-center gap-3 sm:gap-6 md:gap-10 mt-8 animate-fade-in-up delay-600">
                    {[
                        { label: "Reports handled", num: "120+" },
                        { label: "Adoptions", num: "38" },
                        { label: "Active volunteers", num: "22" },
                    ].map((s, i) => (
                        <div
                            key={i}
                            className="bg-white/95 backdrop-blur rounded-full py-2 px-5 shadow-md text-sm font-semibold text-gray-800 flex items-center gap-3 min-w-[160px] justify-center transition hover:shadow-lg"
                        >
                            <div className="text-sm">{s.label}:</div>
                            <div style={{ color: PRIMARY }} className="text-lg font-bold">
                                {s.num}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function AboutSection() {
    return (
        <section id="mission" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-10 animate-fade-in-up">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900" style={{ fontFamily: FONT_FAMILY }}>
                        Our mission: bridge the gap between care and action
                    </h2>
                    <p className="mt-4 text-gray-600 max-w-3xl mx-auto">
                        PawBridge is a civic platform that empowers communities to report stray animal incidents,
                        coordinate emergency responses with hospitals and volunteers, and create smoother adoption journeys.
                        We build trust through transparency, speed through mapping, and compassion through community.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        {
                            icon: Users,
                            title: "Community Powered",
                            text: "Citizens and volunteers work together to rescue and rehabilitate — your report starts the chain of help.",
                        },
                        {
                            icon: CheckCircle,
                            title: "Transparent Process",
                            text: "Every report and adoption is tracked — so you can see the outcome and impact.",
                        },
                        {
                            icon: Lightbulb,
                            title: "Data-Driven",
                            text: "Maps, predictions, and smart assignment tools help responders reach crises faster.",
                        },
                    ].map((c, idx) => {
                        const Icon = c.icon;
                        return (
                            <div
                                key={idx}
                                className="p-6 rounded-xl shadow-lg border hover:shadow-xl transition duration-300 transform hover:scale-[1.01] animate-fade-in delay-200"
                                style={{ borderTop: `4px solid ${PRIMARY}`, background: "white" }}
                            >
                                <div className="flex items-start gap-4">
                                    <Icon className="w-8 h-8 flex-shrink-0" style={{ color: PRIMARY }} />
                                    <div>
                                        <h3 className="font-bold text-gray-900">{c.title}</h3>
                                        <p className="text-gray-600 mt-2">{c.text}</p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

function WhySection() {
    return (
        <section id="why" className="py-20 bg-gray-50">
            <div className="max-w-6xl mx-auto px-6">
                <div className="text-center mb-12 animate-fade-in-up">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Why PawBridge?</h2>
                    <p className="mt-3 text-gray-600 max-w-3xl mx-auto">
                        Compassion is everywhere — but punctual help is not. PawBridge connects needs with action and guidance.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        {
                            icon: MapPin,
                            title: "Smart Location Tracking",
                            desc: "Pin incidents with GPS so volunteers and hospitals know exactly where help is needed.",
                        },
                        {
                            icon: Heart,
                            title: "Faster Adoptions",
                            desc: "Verified shelters, clear profiles, and recommended matches help dogs find stable homes quickly.",
                        },
                        {
                            icon: MessageSquare,
                            title: "Community Alerts",
                            desc: "Real-time alerts when a bite, injury, or urgent rescue is reported nearby.",
                        },
                    ].map((item, i) => {
                        const Icon = item.icon;
                        return (
                            <div key={i} className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition duration-300 transform hover:translate-y-[-4px] border-t-4 animate-fade-in delay-200" style={{ borderTopColor: PRIMARY }}>
                                <Icon className="w-10 h-10 mb-4" style={{ color: PRIMARY }} />
                                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                                <p className="text-gray-600">{item.desc}</p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

function HowItWorks() {
    return (
        <section id="how" className="py-20 bg-white">
            <div className="max-w-6xl mx-auto px-6">
                <div className="text-center mb-12 animate-fade-in-up">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">How it works — in three simple steps</h2>
                    <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
                        A straightforward workflow that moves from report to resolution with clarity and speed.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 items-start">
                    <div className="p-6 bg-gray-50 rounded-xl text-center border hover:shadow-md transition animate-fade-in delay-200">
                        <div className="flex items-center justify-center mb-4">
                            <Send className="w-12 h-12" style={{ color: PRIMARY }} />
                        </div>
                        <h3 className="font-semibold text-lg">1. Report</h3>
                        <p className="text-gray-600 mt-2">Submit a location, photo, and category — optionally anonymous.</p>
                    </div>

                    <div className="p-6 bg-gray-50 rounded-xl text-center border hover:shadow-md transition animate-fade-in delay-400">
                        <div className="flex items-center justify-center mb-4">
                            <Clock className="w-12 h-12" style={{ color: PRIMARY }} />
                        </div>
                        <h3 className="font-semibold text-lg">2. Respond</h3>
                        <p className="text-gray-600 mt-2">Volunteers, shelters, and hospitals receive prioritized alerts and act quickly.</p>
                    </div>

                    <div className="p-6 bg-gray-50 rounded-xl text-center border hover:shadow-md transition animate-fade-in delay-600">
                        <div className="flex items-center justify-center mb-4">
                            <CheckCircle className="w-12 h-12" style={{ color: PRIMARY }} />
                        </div>
                        <h3 className="font-semibold text-lg">3. Rehome & Recover</h3>
                        <p className="text-gray-600 mt-2">Dogs receive medical attention, rehabilitation, and adoption support where possible.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

function ImpactSection() {
    return (
        <section id="impact" className="py-20 bg-red-50">
            <div className="max-w-7xl mx-auto px-6 text-center animate-fade-in-up">
                <h2 className="text-3xl md:text-4xl font-bold" style={{ color: "#111827" }}>Our Growing Impact</h2>
                <p className="text-gray-600 mt-3 max-w-3xl mx-auto">Every report becomes an action, and every adoption becomes a life changed.</p>

                <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6">
                    {[
                        { icon: PawPrint, label: "Animals Rescued", count: "1,200+" },
                        { icon: Heart, label: "Adoptions Completed", count: "450" },
                        { icon: Users, label: "Volunteer Hours", count: "10,000+" },
                        { icon: CheckCircle, label: "Response Success", count: "98%" },
                    ].map((s, i) => {
                        const Icon = s.icon;
                        return (
                            <div key={i} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition duration-300 transform hover:scale-[1.05] border-b-4 animate-fade-in delay-200" style={{ borderBottomColor: PRIMARY }}>
                                <Icon className="w-10 h-10 mb-3" style={{ color: PRIMARY }} />
                                <div className="text-3xl font-extrabold" style={{ color: PRIMARY }}>{s.count}</div>
                                <div className="text-gray-600 mt-1">{s.label}</div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

function Testimonials() {
    return (
        <section className="py-16 bg-white">
            <div className="max-w-5xl mx-auto px-6 text-center animate-fade-in-up">
                <h3 className="text-2xl font-bold mb-6">Stories from the community</h3>

                <div className="grid md:grid-cols-3 gap-6">
                    {[
                        { quote: "I reported an injured dog and volunteers reached within an hour. Lifesaving.", author: "Priya — Volunteer" },
                        { quote: "Adopting through PawBridge felt safe and transparent — the process was smooth.", author: "Amit — Adopter" },
                        { quote: "The hospital list made it easy to find emergency care after a bite incident.", author: "Seema — Citizen" },
                    ].map((t, i) => (
                        <div key={i} className="p-6 bg-gray-50 rounded-xl border hover:shadow-md transition animate-fade-in delay-200">
                            <p className="text-gray-700 italic">“{t.quote}”</p>
                            <div className="text-sm font-semibold mt-4 text-gray-900">{t.author}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function FinalCta() {
    return (
        <section className="py-16 bg-gradient-to-r from-white to-red-50">
            <div className="max-w-4xl mx-auto px-6 text-center animate-fade-in-up">
                <h3 className="text-2xl md:text-3xl font-bold mb-4">Ready to make a difference?</h3>
                <p className="text-gray-600 mb-6">Create an account to report incidents, join volunteers, and help more dogs find safe homes.</p>
                <div className="flex justify-center gap-4">
                    <a href="#" className="px-6 py-3 rounded-full font-semibold shadow-xl transition hover:shadow-2xl hover:scale-[1.02] focus:ring-4 focus:ring-red-200" style={{ backgroundColor: PRIMARY, color: "#fff" }}>
                        Login / Register
                    </a>
                    <a href="#how" className="px-6 py-3 rounded-full border border-gray-300 text-gray-700 hover:bg-gray-100 transition">
                        Learn how it works
                    </a>
                </div>
            </div>
        </section>
    );
}

function Footer() {
    return (
        <footer className="bg-gray-900 text-white">
            <div className="max-w-7xl mx-auto px-6 py-12">
                <div className="grid md:grid-cols-4 gap-8">
                    <div className="col-span-2">
                        <div className="flex items-center gap-3 mb-4">
                            <PawPrint className="w-7 h-7" style={{ color: PRIMARY }} />
                            <div>
                                <div className="font-semibold text-lg">PawBridge</div>
                                <div className="text-xs text-gray-400">Compassion in action</div>
                            </div>
                        </div>

                        <p className="text-gray-400 max-w-md">
                            PawBridge is a demo platform built for community-driven rescue and adoption coordination.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-red-200 font-semibold mb-3">Quick Links</h4>
                        <ul className="text-gray-400 space-y-2 text-sm">
                            <li><a href="#how" className="hover:text-white transition">How it works</a></li>
                            <li><a href="#impact" className="hover:text-white transition">Impact</a></li>
                            <li><a href="#mission" className="hover:text-white transition">Mission</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-red-200 font-semibold mb-3">Contact</h4>
                        <p className="text-gray-400 text-sm">info@pawbridge.org<br />+91 98765 43210</p>
                    </div>
                </div>

                <div className="text-center text-xs text-gray-500 mt-8">© {new Date().getFullYear()} PawBridge. All rights reserved.</div>
            </div>
        </footer>
    );
}

export default function LandingPage() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // simple 1.6s splash demo to show paw animation
        const t = setTimeout(() => setLoading(false), 1600);
        return () => clearTimeout(t);
    }, []);

    function handleLogin() {
        // placeholder — integrate with your auth flow
        alert("Show login/register modal or navigate to auth route.");
    }

    return (
        <div className="min-h-screen" style={{ fontFamily: FONT_FAMILY, background: BG }}>
            {/* CSS Animations & Smooth Scroll */}
            <style>{`
        html { scroll-behavior: smooth; }
        .animate-float { animation: float 8s ease-in-out infinite; }
        .animate-float-slow { animation: float 12s ease-in-out infinite; }
        @keyframes float {
          0% { transform: translateY(0) rotate(0deg); opacity: 0.9; }
          50% { transform: translateY(-14px) rotate(6deg); opacity: 0.7; }
          100% { transform: translateY(0) rotate(0deg); opacity: 0.9; }
        }
        
        /* Utility for On-Scroll/Entry Animation */
        .animate-fade-in { animation: fade-in 0.8s ease-out forwards; opacity: 0; }
        .animate-fade-in-up { animation: fade-in-up 0.9s ease-out forwards; opacity: 0; }

        @keyframes fade-in { 
            from { opacity: 0; } 
            to { opacity: 1; } 
        }
        @keyframes fade-in-up {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        /* Delay utilities (requires PostCSS setup, but defined here for visual intent) */
        .delay-200 { animation-delay: 0.2s; }
        .delay-400 { animation-delay: 0.4s; }
        .delay-600 { animation-delay: 0.6s; }
      `}</style>

            <Navbar onLogin={handleLogin} />

            {/* Loading paw splash */}
            {loading ? (
                <div className="w-full h-[80vh] flex flex-col items-center justify-center bg-white">
                    <LoadingPaw size={90} />
                    <div className="mt-6 text-gray-600">Warming up the wagging tails…</div>
                </div>
            ) : (
                <>
                    <main className="w-full">
                        <HeroSection onLogin={handleLogin} />
                        <AboutSection />
                        <WhySection />
                        <HowItWorks />
                        <ImpactSection />
                        <Testimonials />
                        <FinalCta />
                    </main>

                    <Footer />
                </>
            )}
        </div>
    );
}
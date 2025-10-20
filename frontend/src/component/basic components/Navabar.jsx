import { LuDog, LuLogOut, LuLogIn } from "react-icons/lu";
import { useState, useEffect } from "react";

function Navbar() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [scrolled, setScrolled] = useState(false); // State for scroll detection

    // Effect to handle scroll animation
    useEffect(() => {
        const handleScroll = () => {
            // Set 'scrolled' to true if the user scrolls past 50 pixels
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);

        // Cleanup the event listener on component unmount
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const buttonText = isLoggedIn ? "Logout" : "Login";
    const ButtonIcon = isLoggedIn ? LuLogOut : LuLogIn;

    // Dynamically update the header class based on scroll state
    const headerClasses = `
        sticky top-0 z-10 border-b border-gray-200 shadow-sm transition-all duration-300 ease-in-out
        ${scrolled 
            ? 'bg-white/95 backdrop-blur-md opacity-100 transform translate-y-0 shadow-lg' 
            : 'bg-white opacity-95 transform -translate-y-px shadow-sm'
        }
    `;

    // Function for smooth scrolling (placeholder, assuming usage with nav links)
    const smoothScroll = (e, targetId) => {
        e.preventDefault();
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70, // Adjust for navbar height (approx. 70px)
                behavior: 'smooth'
            });
        }
    };


    return (
        <header className={headerClasses}>
            <div className="flex justify-between items-center max-w-7xl mx-auto px-6 py-3">
                {/* Logo */}
                <div className="flex items-center gap-2">
                    <div className="p-2 rounded-full bg-[#D54644]/10">
                        <LuDog className="text-3xl text-[#D54644]" />
                    </div>
                    <h1 className="text-2xl md:text-3xl font-semibold text-gray-800 tracking-tight">
                        PawBridge
                    </h1>
                </div>

                {/* Tagline */}
                <div className="hidden md:block">
                    <p className="text-gray-600 text-sm md:text-base font-medium">
                        Building bridges between paws and people.
                    </p>
                </div>

                {/* Action Button */}
                <button
                    onClick={() => setIsLoggedIn(!isLoggedIn)}
                    className="flex items-center gap-2 px-5 py-2 bg-[#D54644] text-white font-medium rounded-full
                                 shadow-md hover:shadow-lg transition-all duration-300 ease-in-out
                                 hover:scale-[1.04] active:scale-[0.98] focus:outline-none focus:ring-4 focus:ring-red-200"
                >
                    <ButtonIcon className="text-lg" />
                    {buttonText}
                </button>
            </div>
            
            {/* Example Nav Links (If you had them) */}
            {/* <nav className="hidden md:flex items-center gap-6 text-gray-600 px-6 max-w-7xl mx-auto">
                <a 
                    href="#mission" 
                    onClick={(e) => smoothScroll(e, 'mission')} 
                    className="hover:text-[#D54644] transition py-1"
                >
                    Our Mission
                </a>
            </nav> */}
        </header>
    );
}

export default Navbar;
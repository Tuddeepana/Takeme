"use client";

import React, {useEffect, useState} from "react";
import Image from "next/image";
import img from "@/assets/logo.png";

const NavBar: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    // Handle scrolling effect
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Handle smooth scrolling
    const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
        e.preventDefault();
        setIsMenuOpen(false);
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({behavior: 'smooth'});
        }
    };

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'}`}>
            <div className="container mx-auto flex w-full px-4 justify-between items-center">
                <Image src={img.src} alt="Takemelk" width={60} height={60} />
                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-8">
                    <a href="#hero"
                       onClick={(e) => scrollToSection(e, 'hero')}
                       className="text-black font-inter text-[1rem] hover:text-[#93F0BD] transition-colors duration-300">
                        Home
                    </a>
                    <a href="#services"
                       onClick={(e) => scrollToSection(e, 'services')}
                       className="text-black font-inter text-[1rem] hover:text-[#93F0BD] transition-colors duration-300">
                        Our Services
                    </a>
                    <a href="#fleet"
                       onClick={(e) => scrollToSection(e, 'fleet')}
                       className="text-black font-inter text-[1rem] hover:text-[#93F0BD] transition-colors duration-300">
                        Our Fleet
                    </a>
                    <a href="#reviews"
                       onClick={(e) => scrollToSection(e, 'reviews')}
                       className="text-black font-inter text-[1rem] hover:text-[#93F0BD] transition-colors duration-300">
                        Reviews
                    </a>
                    <a href="#contact"
                       onClick={(e) => scrollToSection(e, 'contact')}
                       className="text-black font-inter text-[1rem] hover:text-[#93F0BD] transition-colors duration-300">
                        Contact Us
                    </a>
                    <a href="#hero"
                       onClick={(e) => scrollToSection(e, 'hero')}
                       className="flex p-[0.6rem_1rem] justify-center items-center rounded-[0.625rem] bg-black text-white text-[1rem] hover:bg-[#93F0BD] hover:text-black transition-colors duration-300">
                        Book A Ride
                    </a>
                </div>

                {/* Mobile Hamburger Button */}
                <button
                    className="md:hidden flex flex-col justify-center items-center w-10 h-10 relative focus:outline-none"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label="Toggle menu"
                >
                    <span
                        className={`block w-6 h-0.5 bg-black transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
                    <span
                        className={`block w-6 h-0.5 bg-black mt-1.5 transition-opacity duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
                    <span
                        className={`block w-6 h-0.5 bg-black mt-1.5 transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <div
                className={`fixed inset-0 bg-white z-40 pt-20 px-6 md:hidden transform transition-transform duration-300 ease-in-out ${isMenuOpen ? 'translate-y-0' : '-translate-y-full'}`}>
                <div className="flex flex-col space-y-6">
                    <a href="#hero"
                       onClick={(e) => scrollToSection(e, 'hero')}
                       className="text-black text-xl py-2 border-b border-gray-100">
                        Home
                    </a>
                    <a href="#services"
                       onClick={(e) => scrollToSection(e, 'services')}
                       className="text-black text-xl py-2 border-b border-gray-100">
                        Our Services
                    </a>
                    <a href="#fleet"
                       onClick={(e) => scrollToSection(e, 'fleet')}
                       className="text-black text-xl py-2 border-b border-gray-100">
                        Our Fleet
                    </a>
                    <a href="#reviews"
                       onClick={(e) => scrollToSection(e, 'reviews')}
                       className="text-black text-xl py-2 border-b border-gray-100">
                        Reviews
                    </a>
                    <a href="#contact"
                       onClick={(e) => scrollToSection(e, 'contact')}
                       className="text-black text-xl py-2 border-b border-gray-100">
                        Contact Us
                    </a>
                    <a href="#hero"
                       onClick={(e) => scrollToSection(e, 'hero')}
                       className="flex p-4 justify-center items-center rounded-lg bg-black text-white text-xl mt-4 hover:bg-[#93F0BD] hover:text-black transition-colors duration-300">
                        Book A Ride
                    </a>
                </div>
            </div>
        </nav>
    );
};

export default NavBar;
"use client";
 
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
 
const sections = [
  "home",
  "features",
  "screenshot",
  "contact",
  "terms",
  "privacy",
  "FR",
];
 
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const pathname = usePathname();
  const router = useRouter();
 
  /* header bg change */
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
    };
 
    // ✅ INITIAL CHECK (IMPORTANT)
    onScroll();
 
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
 
  useEffect(() => {
    if (pathname === "/privacy") {
      setActiveSection("privacy");
    } else if (pathname === "/terms") {
      setActiveSection("terms");
    } else if (pathname === "/FR") {
      setActiveSection("FR");
    } else if (pathname === "/") {
      // Home page pe hai to check karo hash hai ya nahi
      if (window.location.hash) {
        const sectionId = window.location.hash.substring(1);
        setActiveSection(sectionId);
      } else {
        setActiveSection("home");
      }
    }
  }, [pathname]);
 
  // ✅ Check for hash in URL and scroll to section after navigation
  useEffect(() => {
    if (pathname === "/" && window.location.hash) {
      const sectionId = window.location.hash.substring(1);
      setActiveSection(sectionId);
     
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    }
  }, [pathname]);
 
  /* scroll spy - only on home page */
  useEffect(() => {
    if (pathname !== "/") return;
 
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
            // Update URL hash without scrolling
            if (entry.target.id !== "home") {
              window.history.replaceState(null, "", `#${entry.target.id}`);
            } else {
              window.history.replaceState(null, "", "/");
            }
          }
        });
      },
      { threshold: 0.6 }
    );
 
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
 
    return () => observer.disconnect();
  }, [pathname]);
 
  // ✅ Handle navigation to home page sections from other pages
  const handleSectionClick = (e, sectionId) => {
    e.preventDefault();
   
    if (pathname !== "/") {
      // If not on home page, navigate to home page with hash
      router.push(`/#${sectionId}`);
    } else {
      // If already on home page, just scroll
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
    setMenuOpen(false);
  };
 
  const linkClass = (id) =>
    `nav-link transition-colors duration-300 ${
      scrolled ? "text-[rgba(55,55,55,0.8)]" : "text-white"
    } ${activeSection === id ? "active" : ""}`;
 
  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-md scrolled" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-20">
        {/* Logo */}
        <Link href="/">
          <Image
            src={scrolled ? "/images/dark_logo.svg" : "/images/white_logo.svg"}
            alt="Logo"
            width={165}
            height={40}
          />
        </Link>
 
        {/* ✅ Desktop Nav → ONLY lg and above */}
        <nav className="hidden lg:flex items-center space-x-6 uppercase text-[15px] font-light">
          <Link href="/" className={linkClass("home")}>
            Home
          </Link>
          <Link
            href="#features"
            className={linkClass("features")}
            onClick={(e) => handleSectionClick(e, "features")}
          >
            Features
          </Link>
          <Link
            href="#screenshot"
            className={linkClass("screenshot")}
            onClick={(e) => handleSectionClick(e, "screenshot")}
          >
            Screenshot
          </Link>
          <Link
            href="#contact"
            className={linkClass("contact")}
            onClick={(e) => handleSectionClick(e, "contact")}
          >
            Contact
          </Link>
          <Link href="/privacy" className={linkClass("privacy")}>
            Policy
          </Link>
          <Link href="/terms" className={linkClass("terms")}>
            Terms
          </Link>
          <Link href="/FR" className={linkClass("FR")}>
            Francais
          </Link>
        </nav>
 
        {/* Hamburger → md & iPad */}
        <button
          onClick={() => setMenuOpen((p) => !p)}
          className="lg:hidden focus:outline-none"
        >
          <svg
            className={`w-6 h-6 transition-colors ${
              scrolled ? "text-gray-800" : "text-white"
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>
 
      {/* ✅ Mobile / iPad Menu — smooth animation */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ease-in-out bg-white shadow-md
          ${menuOpen ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0"}
        `}
      >
        <nav className="flex flex-col space-y-4 p-6 uppercase text-gray-700">
          <Link href="/" onClick={() => setMenuOpen(false)}>
            Home
          </Link>
          <Link
            href="#features"
            onClick={(e) => handleSectionClick(e, "features")}
          >
            Features
          </Link>
          <Link
            href="#screenshot"
            onClick={(e) => handleSectionClick(e, "screenshot")}
          >
            Screenshot
          </Link>
          <Link
            href="#contact"
            onClick={(e) => handleSectionClick(e, "contact")}
          >
            Contact
          </Link>
          <Link href="/privacy" onClick={() => setMenuOpen(false)}>
            Policy
          </Link>
          <Link href="/terms" onClick={() => setMenuOpen(false)}>
            Terms
          </Link>
          <Link href="/FR" onClick={() => setMenuOpen(false)}>
            Francais
          </Link>
        </nav>
      </div>
    </header>
  );
}
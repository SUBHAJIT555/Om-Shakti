"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import CTAButton from "../ui/CTAButton";
import { LetterSwapPingPong } from "../ui/LetterSwap";
import { TermsModal } from "../ui/TermsModal";
import { PrivacyModal } from "../ui/PrivacyModal";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "../ui/sticky-footer";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "../ui/sheet";

const socialLinks = [
  { title: 'Facebook', href: '#', icon: FacebookIcon },
  { title: 'Instagram', href: '#', icon: InstagramIcon },
  { title: 'WhatsApp', href: '#', icon: WhatsAppIcon },
];

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [currentHash, setCurrentHash] = useState("");

  // Track hash changes for active link detection
  useEffect(() => {
    const updateHash = () => {
      setCurrentHash(window.location.hash);
    };

    // Set initial hash
    updateHash();

    // Listen for hash changes
    window.addEventListener("hashchange", updateHash);
    // Also listen for scroll events in case hash changes programmatically
    window.addEventListener("scroll", updateHash, { passive: true });

    return () => {
      window.removeEventListener("hashchange", updateHash);
      window.removeEventListener("scroll", updateHash);
    };
  }, []);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "About", href: "#about-us" },
    { label: "Philosophy", href: "#philosophy" },
    { label: "Testimonials", href: "#testimonials" },
  ];

  // Prevent body scroll when sheet is open
  useEffect(() => {
    if (isOpen) {
      const originalStyle = window.getComputedStyle(document.body).overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = originalStyle;
      };
    }
  }, [isOpen]);

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname !== "/") return;
    if (window.scrollY > 0) {
      e.preventDefault();
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 w-full z-50 bg-transparent lg:bg-transparent">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 bg-white/10 lg:bg-transparent backdrop-blur-sm lg:backdrop-blur-none ">
        <div className="flex items-center gap-2 font-bold text-lg">
          <span className="text-2xl font-merriweather font-bold text-neutral-900 lg:text-white">Om Shakti</span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center">
          <div className="flex items-center gap-1 p-px bg-white/10 backdrop-blur-sm rounded-full ring-1 ring-black/10 ring-offset-2 ring-offset-transparent!">
            {navItems.map((item) => {
              const isActive = item.href === "/"
                ? pathname === "/" && !currentHash
                : currentHash === item.href;
              const isHome = item.href === "/";
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={isHome ? handleHomeClick : undefined}
                  className={`
                    px-6 py-2 rounded-full text-sm font-medium font-merriweather tracking-wide transition-all
                    ${isActive
                      ? "bg-black text-white"
                      : "text-white hover:text-white mix-blend-difference"
                    }
                  `}
                >
                  <LetterSwapPingPong
                    label={item.label}
                    reverse={true}
                    className="inline-block"
                  />
                </Link>
              );
            })}
          </div>
        </div>

        {/* Desktop CTA Button */}
        <div className="hidden lg:block">
          <CTAButton className="font-merriweather font-bold text-black cursor-pointer" label="Contact Us Now" href="#contact" />
        </div>

        {/* Mobile Menu */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <button
              className="lg:hidden text-orange-500 hover:text-orange-600 transition-colors "
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6" />
            </button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-[300px] sm:w-[400px] duration-0! rounded-tl-2xl rounded-bl-2xl "
            style={{
              animationDuration: '0ms',
              transitionDuration: '0ms',
              backgroundImage: `
        radial-gradient(125% 125% at 50% 10%, #ffffff 40%, #f59e0b 100%)
      `,
              backgroundSize: "100% 100%",
            }}

          >
            <div className="p-6">
              <AnimatePresence>
                {isOpen && (
                  <>
                    <SheetHeader>
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                      >
                        <SheetTitle className="text-left flex items-center gap-2 text-2xl text-neutral-900 font-merriweather">
                          <motion.span
                            className="text-2xl"
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ duration: 0.5, delay: 0.1, ease: [0.34, 1.56, 0.64, 1] }}
                          >
                            🌴
                          </motion.span>
                          <span>Om Shakti</span>
                        </SheetTitle>
                      </motion.div>
                    </SheetHeader>
                    <nav className="flex flex-col gap-4 mt-8">
                      {navItems.map((item, index) => {
                        const isActive = item.href === "/"
                          ? pathname === "/" && !currentHash
                          : currentHash === item.href;
                        const isHome = item.href === "/";
                        return (
                          <motion.div
                            key={item.label}
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              duration: 0.5,
                              delay: 0.2 + index * 0.1,
                              ease: [0.23, 1, 0.32, 1]
                            }}
                          >
                            <SheetClose asChild>
                              <Link
                                href={item.href}
                                onClick={isHome ? handleHomeClick : undefined}
                                className={`
                                  block px-4 py-3 rounded-lg text-base font-medium transition-all duration-300
                                  ${isActive
                                    ? "text-neutral-900 font-black! font-merriweather"
                                    : "text-neutral-900 hover:bg-neutral-100 hover:shadow-sm font-merriweather"
                                  }
                                `}
                              >
                                <motion.span
                                  whileHover={{ x: 5 }}
                                  transition={{ duration: 0.2 }}
                                  className="inline-block"
                                >
                                  {item.label}
                                </motion.span>
                              </Link>
                            </SheetClose>
                          </motion.div>
                        );
                      })}
                      <motion.div
                        className="mt-4 pt-4 border-t border-neutral-200"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.5,
                          delay: 0.2 + navItems.length * 0.1,
                          ease: [0.23, 1, 0.32, 1]
                        }}
                      >
                        <SheetClose asChild>
                          <motion.div
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            transition={{ duration: 0.2 }}
                          >
                            <CTAButton className="font-merriweather" label="Contact Us" variant="light" />
                          </motion.div>
                        </SheetClose>
                      </motion.div>
                    </nav>

                    {/* Mobile Footer */}
                    <motion.div
                      className="mt-auto pt-6"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.5,
                        delay: 0.2 + navItems.length * 0.1 + 0.2,
                        ease: [0.23, 1, 0.32, 1]
                      }}
                    >
                      {/* Social Media */}
                      <div className="mb-4">
                        <h4 className="text-xs font-semibold text-neutral-600 mb-3 font-lora uppercase tracking-wider">Follow Us</h4>
                        <div className="flex gap-3">
                          {socialLinks.map((link) => {
                            const IconComponent = link.icon;
                            return (
                              <a
                                key={link.title}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-neutral-700 hover:text-neutral-900 transition-colors duration-200"
                                aria-label={link.title}
                              >
                                <IconComponent className="h-5 w-5" />
                              </a>
                            );
                          })}
                        </div>
                      </div>

                      {/* Terms & Privacy Links */}
                      <div className="flex gap-4 mb-4">
                        <PrivacyModal
                          trigger={
                            <button className="text-xs text-neutral-600 hover:text-neutral-900 transition-colors font-lora underline-offset-2 hover:underline">
                              Privacy Policy
                            </button>
                          }
                        />
                        <TermsModal
                          trigger={
                            <button className="text-xs text-neutral-600 hover:text-neutral-900 transition-colors font-lora underline-offset-2 hover:underline">
                              Terms & Conditions
                            </button>
                          }
                        />
                      </div>

                      {/* Copyright */}
                      <p className="text-xs text-neutral-500 font-lora">
                        © {new Date().getFullYear()} Om Shakti. All rights reserved.
                      </p>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
}

'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUp, X } from 'lucide-react'

// WhatsApp Icon Component
const WhatsAppIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
        <path d="M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9l-5.05 .9" />
        <path d="M9 10a.5 .5 0 0 0 1 0v-1a.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1" />
    </svg>
)

export function FloatingActionButtons() {
    const [isVisible, setIsVisible] = useState(false)
    const [isWhatsAppHovered, setIsWhatsAppHovered] = useState(false)
    const [isTooltipManuallyClosed, setIsTooltipManuallyClosed] = useState(false)
    const [hasHoverSupport, setHasHoverSupport] = useState(false)
    
    const whatsappNumber = "+971503264698"
    const whatsappMessage = "Hello! I'm interested in learning more about Om Shakti's Vedic puja services."

    // Detect if device supports hover (desktop)
    useEffect(() => {
        const checkHoverSupport = () => {
            if (window.matchMedia("(hover: hover)").matches) {
                setHasHoverSupport(true)
            } else {
                setHasHoverSupport(false)
            }
        }

        checkHoverSupport()
        window.addEventListener('resize', checkHoverSupport)
        return () => window.removeEventListener('resize', checkHoverSupport)
    }, [])

    // Set the scroll event listener
    useEffect(() => {
        // Show button when page is scrolled up to given distance
        const checkVisibility = (scrollPosition: number) => {
            if (scrollPosition > 300) {
                setIsVisible(true)
            } else {
                setIsVisible(false)
            }
        }

        // Native scroll handler
        const handleNativeScroll = () => {
            checkVisibility(window.scrollY)
        }

        window.addEventListener('scroll', handleNativeScroll, { passive: true })
        // Initial check
        handleNativeScroll()
        
        return () => {
            window.removeEventListener('scroll', handleNativeScroll)
        }
    }, [])

    // Scroll to top smoothly
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        })
    }

    const handleWhatsAppClick = () => {
        const url = `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(whatsappMessage)}`
        window.open(url, '_blank', 'noopener,noreferrer')
    }

    return (
        <div className="fixed bottom-6 right-3 sm:bottom-8 sm:right-8 z-50 flex flex-col gap-3 sm:gap-4">
            {/* Scroll to Top Button */}
            <AnimatePresence>
                {isVisible && (
                    <motion.button
                        initial={{ opacity: 0, y: 200 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 200 }}
                        transition={{ duration: 0.3 }}
                        onClick={scrollToTop}
                        className="p-1 sm:p-2 rounded-md bg-zinc-500/30 backdrop-blur-sm text-zinc-200 border border-zinc-300/30 shadow-lg hover:bg-zinc-500 transition-colors duration-300 hover:border-zinc-400 cursor-pointer"
                        aria-label="Scroll to top"
                    >
                        <ArrowUp className="w-4 h-4 sm:w-6 sm:h-6" />
                    </motion.button>
                )}
            </AnimatePresence>

            {/* WhatsApp Button with Tooltip - Always visible */}
            <div
                className="relative"
                onMouseEnter={() => {
                    if (hasHoverSupport) {
                        setIsWhatsAppHovered(true)
                    }
                }}
                onMouseLeave={() => {
                    if (hasHoverSupport) {
                        setIsWhatsAppHovered(false)
                    }
                }}
                onClick={() => {
                    // On touch devices, toggle tooltip on click
                    if (!hasHoverSupport && !isTooltipManuallyClosed) {
                        setIsWhatsAppHovered(true)
                    }
                }}
            >
                <motion.button
                    initial={{ opacity: 0, y: 200 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                    onClick={(e) => {
                        // Prevent tooltip toggle when clicking the button itself
                        e.stopPropagation()
                        handleWhatsAppClick()
                    }}
                    className="p-1 sm:p-2 rounded-md bg-zinc-500/30 backdrop-blur-sm text-green-400 border border-zinc-300/30 shadow-lg hover:bg-zinc-500 transition-colors duration-300 hover:border-zinc-400 cursor-pointer"
                    aria-label="Contact us on WhatsApp"
                >
                    <WhatsAppIcon className="w-4 h-4 sm:w-6 sm:h-6" />
                </motion.button>

                {/* Tooltip - Only show on desktop hover or mobile click (if not manually closed) */}
                <AnimatePresence>
                    {isWhatsAppHovered && !isTooltipManuallyClosed && (
                        <motion.div
                            initial={{ opacity: 0, x: 10, scale: 0.9 }}
                            animate={{ opacity: 1, x: 0, scale: 1 }}
                            exit={{ opacity: 0, x: 10, scale: 0.9 }}
                            transition={{ duration: 0.2, ease: 'easeOut' }}
                            className="absolute right-full mr-3 top-1/2 -translate-y-1/2 z-30 max-w-[200px] sm:max-w-none"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="bg-zinc-800/95 backdrop-blur-sm text-zinc-200 text-xs sm:text-sm font-lora px-3 py-2 rounded-md border border-zinc-600/50 shadow-xl whitespace-normal sm:whitespace-nowrap relative">
                                <span className="pr-6 sm:pr-0">
                                    Connect through WhatsApp for faster response
                                </span>
                                {/* Close button for mobile/touch devices */}
                                {!hasHoverSupport && (
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            setIsTooltipManuallyClosed(true)
                                            setIsWhatsAppHovered(false)
                                        }}
                                        className="absolute top-1 right-1 sm:hidden p-1 rounded hover:bg-zinc-700/50 transition-colors"
                                        aria-label="Close tooltip"
                                    >
                                        <X className="w-3 h-3 text-zinc-400" />
                                    </button>
                                )}
                                {/* Arrow pointing right to button */}
                                <div className="absolute left-full top-1/2 -translate-y-1/2 w-0 h-0 border-t-4 border-t-transparent border-b-4 border-b-transparent border-l-4 border-l-zinc-800/95"></div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    )
}

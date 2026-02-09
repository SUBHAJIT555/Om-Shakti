'use client'

import React, { useEffect, useRef } from 'react'
import { Parallax } from 'react-parallax'
import { gsap } from 'gsap'
import HeroImage from '@/public/ayodhya-ram-mandir-shot.webp'

const Hero = () => {
    // Using a high-quality image of Hindu temple/Vedic rituals
    const heroImage = HeroImage.src

    const headingRef = useRef<HTMLHeadingElement>(null)
    const paragraphRef = useRef<HTMLParagraphElement>(null)
    const containerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Animate heading with word-by-word stagger
            if (headingRef.current) {
                const originalText = headingRef.current.textContent || ''
                const words = originalText.split(' ')

                // Clear and rebuild with spans
                headingRef.current.innerHTML = words
                    .map((word) => `<span class="inline-block">${word}</span>`)
                    .join(' ')

                const wordElements = headingRef.current.querySelectorAll('span')

                // Set initial state for each word
                gsap.set(wordElements, {
                    opacity: 0,
                    y: 50
                })

                // Animate words in
                gsap.to(wordElements, {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    stagger: 0.05,
                    ease: 'power3.out',
                    delay: 0.3
                })
            }

            // Set initial state and animate paragraph
            if (paragraphRef.current) {
                gsap.set(paragraphRef.current, {
                    opacity: 0,
                    y: 50
                })

                gsap.to(paragraphRef.current, {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    ease: 'power3.out',
                    delay: 0.8
                })
            }
        }, containerRef)

        return () => ctx.revert()
    }, [])

    return (
        <div className="relative w-full h-screen overflow-hidden">
            <Parallax
                bgImage={heroImage}
                strength={300}
                className="w-full h-full hero-parallax-bg"
                bgImageStyle={{
                    objectFit: 'cover',
                    objectPosition: 'center center',
                    width: '100%',
                    height: '100%',
                    minHeight: '100vh',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center center',
                    backgroundRepeat: 'no-repeat'
                }}
            >
                <div className="absolute inset-0 bg-linear-to-r from-black/70 via-black/50 to-transparent z-2" />

                <div ref={containerRef} className="relative h-screen flex items-center justify-start px-4 sm:px-6 lg:px-8 xl:px-12">
                    <div className="max-w-5xl text-white z-10">
                        <h1
                            ref={headingRef}
                            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-merriweather font-bold leading-tight mb-6 drop-shadow-lg"

                        >
                            Pure Vedic Rituals, Performed with Devotion
                        </h1>
                        <p
                            ref={paragraphRef}
                            className="text-lg sm:text-xl md:text-2xl leading-relaxed font-lora text-white/95 drop-shadow-md max-w-5xl"
                        >
                            Om Shakti offers authentic Hindu pujas, path, jaap, hawan, and dosh nivaran rituals performed strictly as per Vedic traditions. Led by Pandit Manoj Shastri, we serve homes, offices, temples, and special occasions across Dubai with complete faith, discipline, and spiritual purity.
                        </p>
                    </div>
                </div>
            </Parallax>
        </div>
    )
}

export default Hero;
'use client'

import React from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import HeroImage from '@/public/ayodhya-ram-mandir-shot.webp'

const PhilosophySection = () => {
    const philosophyPoints = [
        {
            text: "Correct Vedic mantras",
            icon: "/Philosophy/CorrectVedicMantras.svg"
        },
        {
            text: "Proper vidhi & niyam",
            icon: "/Philosophy/ProperVidhi&Niyam.svg"
        },
        {
            text: "Clear sankalp",
            icon: "/Philosophy/CleanSankalp.svg"
        },
        {
            text: "Pure bhakti and intention",
            icon: "/Philosophy/PureBhaktiAndIntention.svg"
        }
    ]

    return (
        <section id="philosophy" className="w-full py-16 sm:py-20 md:py-24 lg:py-28 px-4 sm:px-6 md:px-8 lg:px-12 relative overflow-hidden">
            <div className="relative z-10 mx-auto">
                {/* Label */}
                <motion.div
                    className="flex justify-start sm:justify-start  md:justify-start lg:justify-center mb-6 sm:mb-8"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="inline-flex items-center px-4 py-2 rounded-full font-merriweather border border-neutral-200 bg-gray-50">
                        <span className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl font-medium text-gray-700">
                            Our Philosophy
                        </span>
                    </div>
                </motion.div>

                {/* Left-Right Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
                    {/* Left Side - Image */}
                    <motion.div
                        className="relative h-[400px] sm:h-[500px] lg:h-[600px]  overflow-hidden border border-neutral-200 rounded-md ring ring-neutral-200 ring-offset-4 md:ring-offset-8"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <Image
                            src={HeroImage.src}
                            alt="Vedic Rituals"
                            fill
                            className="object-cover"
                            sizes="(max-width: 1024px) 100vw, 50vw"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
                    </motion.div>

                    {/* Right Side - Content */}
                    <motion.div
                        className="space-y-6 sm:space-y-8 text-left"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                    >
                        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-merriweather font-bold text-gray-900 text-left">
                            Vedic Discipline with True Bhakti
                        </h2>

                        <p className="text-lg sm:text-xl md:text-2xl font-lora text-gray-700 leading-relaxed text-left">
                            At Om Shakti, we believe that a puja is effective only when performed with:
                        </p>

                        {/* Philosophy Points */}
                        <ul className="space-y-4 sm:space-y-5">
                            {philosophyPoints.map((point, index) => (
                                <motion.li
                                    key={index}
                                    className="flex items-start gap-4"
                                    initial={{ opacity: 0, x: 30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                                >
                                    <div className="shrink-0 w-8 h-8 sm:w-12 sm:h-12  flex items-center justify-center  rounded-full shadow-md">
                                        <Image
                                            src={point.icon}
                                            alt={point.text}
                                            width={24}
                                            height={24}
                                            className="w-full h-full object-contain"
                                        />
                                    </div>
                                    <p className="text-base sm:text-lg md:text-xl font-lora text-gray-700 pt-1 sm:pt-2">
                                        {point.text}
                                    </p>
                                </motion.li>
                            ))}
                        </ul>

                        <p className="text-lg sm:text-xl md:text-2xl font-lora text-gray-700 leading-relaxed pt-4 text-left">
                            Every ritual is customized based on the devotee&apos;s purpose - be it peace, prosperity, protection, health, or obstacle removal - while remaining rooted in traditional scriptures.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

export default PhilosophySection

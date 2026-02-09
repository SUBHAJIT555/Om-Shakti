'use client'

import React from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'

import { Accordion } from './ui/accordion'
import HeroImage from '@/public/ayodhya-ram-mandir-shot.webp'

const ApproachSection = () => {
    const approachSteps = [
        {
            title: "Understanding the devotee's requirement",
            content: "We begin by listening carefully to understand your specific needs, concerns, and spiritual goals. This helps us recommend the most appropriate puja or ritual for your situation."
        },
        {
            title: "Selecting the right puja, path, or jaap",
            content: "Based on your requirements, we select the most suitable puja, path, or jaap from our extensive knowledge of Vedic traditions, ensuring alignment with your spiritual objectives."
        },
        {
            title: "Advising on muhurat and preparations",
            content: "We guide you on the auspicious timing (muhurat) and necessary preparations, including required materials, proper setup, and any specific observances needed for the ritual."
        },
        {
            title: "Performing rituals calmly and systematically",
            content: "Each ritual is performed with complete focus, following proper vidhi and niyam. We maintain a calm, systematic approach, ensuring every mantra and step is executed correctly."
        },
        {
            title: "Explaining the significance of each step",
            content: "Throughout the puja, we explain the meaning and significance of each step, helping you understand and connect with the spiritual purpose of the ritual."
        }
    ]

    return (
        <section className="w-full py-16 sm:py-20 md:py-24 lg:py-28 px-4 sm:px-6 md:px-8 lg:px-12 relative overflow-hidden">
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
                            Our Approach
                        </span>
                    </div>
                </motion.div>

                {/* Main Heading */}
                <motion.h2
                    className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-merriweather font-bold text-gray-900 text-left sm:text-left ms:text-left lg:text-center mb-8 sm:mb-10 md:mb-12"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    How We Perform Every Pooja
                </motion.h2>

                {/* Left-Right Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-start mb-12 sm:mb-16">
                    {/* Left Side - Accordion */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                    >
                        <div className=" p-0 sm:p-8">
                            <Accordion items={approachSteps} />
                        </div>
                    </motion.div>

                    {/* Right Side - Image */}
                    <motion.div
                        className="relative h-[400px] sm:h-[500px] lg:h-[600px]  overflow-hidden border border-neutral-200 rounded-md ring ring-neutral-200 ring-offset-4 md:ring-offset-8"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        <Image
                            src={HeroImage.src}
                            alt="Puja Ritual"
                            fill
                            className="object-cover"
                            sizes="(max-width: 1024px) 100vw, 50vw"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
                    </motion.div>
                </div>

                {/* Closing Statement */}
                <motion.p
                    className="text-lg sm:text-xl md:text-2xl font-lora font-bold text-gray-700 text-center mx-auto leading-relaxed mb-10 sm:mb-12"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                >
                    &quot; We guide devotees before, during, and after the puja so the spiritual purpose is clearly understood and respected. &quot;
                </motion.p>


            </div>
        </section>
    )
}

export default ApproachSection

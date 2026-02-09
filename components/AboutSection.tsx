'use client'

import React from 'react'
import CTAButton from './ui/CTAButton'
import { motion } from 'framer-motion'
import { DitherShader } from './ui/dither-shader'

const AboutSection = () => {

    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.1
            }
        }
    }

    const itemVariants = {
        hidden: {
            opacity: 0,
            y: 50
        },
        visible: {
            opacity: 1,
            y: 0
        }
    }

    const headingLineVariants = {
        hidden: {
            opacity: 0,
            y: 30
        },
        visible: {
            opacity: 1,
            y: 0
        }
    }

    // Enhanced paragraph animation
    const paragraphVariants = {
        hidden: {
            opacity: 0,
            y: 80,
            filter: 'blur(10px)'
        },
        visible: {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)'
        }
    }

    // Enhanced button animation with more dramatic effect
    const buttonVariants = {
        hidden: {
            opacity: 0,
            scale: 0.6,
            y: 50,
            rotate: -5
        },
        visible: {
            opacity: 1,
            scale: 1,
            y: 0,
            rotate: 0
        }
    }

    return (
        <section id="about-us" className="w-full py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-12 relative">
            {/* Fixed Background with Dither Shader */}
            <div className="absolute inset-0 z-0 w-full h-full">
                <div className="relative w-full h-full">
                    <DitherShader
                        src="/AbouBg.svg"
                        gridSize={1}
                        ditherMode="bayer"
                        colorMode="original"
                        threshold={0.1}
                        objectFit="cover"
                        objectPosition="center"
                        className="h-full w-full"
                        brightness={0.1}
                    />
                    {/* Dark overlay to reduce brightness - only affects background */}
                    {/* <div className="absolute inset-0 bg-black/20 pointer-events-none" /> */}
                </div>
            </div>

            
            <div className="relative z-10">
            <motion.div
                className="max-w-7xl mx-auto text-left sm:text-center"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.1, margin: "-50px" }}
            >
                {/* About label pill */}
                <motion.div
                    className="inline-flex items-center px-3 py-1.5 sm:px-4 sm:py-2 md:px-6 md:py-2.5 rounded-full font-merriweather  bg-white/10 backdrop-blur-sm mb-4 sm:mb-6 md:mb-8 sm:mx-auto shadow-md border border-white/60"
                    variants={itemVariants}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    <span className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl font-medium text-gray-700">
                        About Om Shakti
                    </span>
                </motion.div>

                {/* Main heading */}
                <motion.h2
                    className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-merriweather font-bold text-black leading-tight sm:leading-tight md:leading-tight mb-4 sm:mb-5 md:mb-6 px-2 sm:px-4 text-left sm:text-center drop-shadow-lg"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, amount: 0.1, margin: "-50px" }}
                    variants={{
                        hidden: { opacity: 0 },
                        visible: {
                            opacity: 1,
                            transition: {
                                staggerChildren: 0.15,
                                delayChildren: 0.1
                            }
                        }
                    }}
                >
                    <motion.span
                        className="block"
                        variants={headingLineVariants}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                    >
                        Om Shakti is a spiritual service
                    </motion.span>
                    <motion.span
                        className="block"
                        variants={headingLineVariants}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                    >
                        dedicated to preserving and practicing
                    </motion.span>
                    <motion.span
                        className="block"
                        variants={headingLineVariants}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                    >
                        pure Vedic rituals in their true form.
                    </motion.span>
                </motion.h2>

                {/* Description paragraph */}
                <motion.div
                    className="max-w-7xl mx-auto mb-8 sm:mb-10 md:mb-12 px-2 sm:px-4 md:px-6"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, amount: 0.2, margin: "-50px" }}
                    variants={paragraphVariants}
                    transition={{
                        duration: 1,
                        ease: [0.25, 0.46, 0.45, 0.94],
                        delay: 0.3
                    }}
                >
                    <p className="text-base sm:text-lg md:text-xl lg:text-xl font-lora text-gray-800 leading-relaxed sm:leading-relaxed md:leading-relaxed text-left sm:text-center mb-4 sm:mb-6 md:mb-8 drop-shadow-md">
                        Founded and led by <span className="font-semibold">Pandit Manoj Shastri</span>, Om Shakti provides authentic Hindu pujas, path, jaap, hawan, and dosh nivaran rituals across Dubai, performed strictly according to shastra and parampara.
                    </p>

                    <p className="text-base sm:text-lg md:text-xl lg:text-xl font-lora text-gray-800 leading-relaxed sm:leading-relaxed md:leading-relaxed text-left sm:text-center mb-4 sm:mb-6 md:mb-8 drop-shadow-md">
                        Pandit Manoj Shastri brings years of experience in conducting religious ceremonies for homes, businesses, offices, and families, ensuring every ritual is done with correct mantras, proper sankalp, and auspicious muhurat. Each puja is approached not as a formality, but as a sacred responsibility.
                    </p>

                    <motion.div
                        className=""
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false, amount: 0.2, margin: "-50px" }}
                        transition={{
                            duration: 0.8,
                            delay: 0.8,
                            ease: "easeOut"
                        }}
                    >
                        <p className="text-base sm:text-lg md:text-xl lg:text-xl font-lora font-semibold text-gray-900 text-left sm:text-center drop-shadow-md">
                            Our focus is not speed or shortcuts - our focus is spiritual correctness.
                        </p>
                    </motion.div>
                </motion.div>

                {/* CTA Button */}
                <motion.div
                    className="flex justify-start sm:justify-center font-merriweather px-4"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, amount: 0.2, margin: "-50px" }}
                    variants={buttonVariants}
                    transition={{
                        duration: 0.8,
                        ease: [0.34, 1.56, 0.64, 1],
                        delay: 0.5
                    }}
                >
                    <CTAButton className='font-merriweather font-bold cursor-pointer text-black' variant='default' label="Contact for Details" href="#contact" />
                </motion.div>
            </motion.div>
            </div>
        </section>
    )
}

export default AboutSection;
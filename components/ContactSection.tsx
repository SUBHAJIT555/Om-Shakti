'use client'

import React, { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { services } from '@/data/services'

const ContactSection = () => {
    const dateInputRef = useRef<HTMLInputElement>(null)
    const [formData, setFormData] = useState({
        fullName: '',
        mobileNumber: '',
        poojaType: '',
        preferredDate: '',
        location: '',
        message: ''
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        // Handle form submission here
        console.log('Form submitted:', formData)
        // You can add API call or WhatsApp integration here
    }

    return (
        <section id="contact" className="w-full py-16 sm:py-20 md:py-24 lg:py-28 px-4 sm:px-6 md:px-8 lg:px-12 relative overflow-visible">
            <div className="relative z-10 mx-auto max-w-6xl">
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
                            Contact Us
                        </span>
                    </div>
                </motion.div>

                {/* Main Heading */}
                <motion.h2
                    className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-merriweather font-bold text-gray-900 text-left sm:text-left ms:text-left lg:text-center mb-6 sm:mb-8 md:mb-10"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    Book Your Divine Ritual :<br /> <span className='text-neutral-600'>Begin Your Sacred Journey.</span> 
                </motion.h2>

                {/* Description */}
                <motion.p
                    className="text-lg sm:text-xl md:text-2xl font-lora text-gray-700 text-left sm:text-left ms:text-left lg:text-center mb-8 sm:mb-10 md:mb-12 max-w-6xl mx-auto leading-relaxed"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                >
                    <strong>Om Shakti</strong> is a trusted Vedic pooja service in Dubai, led by <strong>Pandit Manoj Shastri</strong>. We offer authentic Hindu rituals including <strong>pooja, path, jaap, hawan, and dosh nivaran,</strong> performed strictly according to Vedic traditions. Our aim is to preserve sacred rituals in their pure form and help devotees experience <strong>peace, prosperity, and divine blessings</strong> through proper mantra and vidhi.
                </motion.p>

                {/* Form */}
                <motion.div
                    className="bg-white rounded-2xl shadow-xl border border-gray-200 p-6 sm:p-8 md:p-10 lg:p-12 ring ring-neutral-200 ring-offset-4 md:ring-offset-8"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                >
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Full Name */}
                        <div>
                            <label htmlFor="fullName" className="block text-sm sm:text-base font-lora font-semibold text-gray-900 mb-2">
                                Full Name <span className="text-amber-600">*</span>
                            </label>
                            <input
                                type="text"
                                id="fullName"
                                name="fullName"
                                value={formData.fullName}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 outline-none transition-all font-lora text-gray-900 text-base sm:text-lg"
                                placeholder="Enter your full name"
                            />
                        </div>

                        {/* Mobile Number */}
                        <div>
                            <label htmlFor="mobileNumber" className="block text-sm sm:text-base font-lora font-semibold text-gray-900 mb-2">
                                Mobile Number <span className="text-amber-600">*</span>
                            </label>
                            <input
                                type="tel"
                                id="mobileNumber"
                                name="mobileNumber"
                                value={formData.mobileNumber}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 outline-none transition-all font-lora text-gray-900 text-base sm:text-lg"
                                placeholder="Enter your mobile number"
                            />
                        </div>

                        {/* pooja Type Dropdown */}
                        <div>
                            <label htmlFor="poojaType" className="block text-sm sm:text-base font-lora font-semibold text-gray-900 mb-2">
                                Pooja Type <span className="text-amber-600">*</span>
                            </label>
                            <select
                                id="poojaType"
                                name="poojaType"
                                value={formData.poojaType}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 outline-none transition-all font-lora text-gray-900 text-base sm:text-lg bg-white"
                            >
                                <option value="">Select a pooja type</option>
                                {services.map((service) => (
                                    <option key={service.id} value={service.title}>
                                        {service.title}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Preferred Date */}
                        <div>
                            <label htmlFor="preferredDate" className="block text-sm sm:text-base font-lora font-semibold text-gray-900 mb-2">
                                Preferred Date <span className="text-amber-600">*</span>
                            </label>
                            <div 
                                className="relative cursor-pointer"
                                onClick={() => dateInputRef.current?.showPicker?.() || dateInputRef.current?.focus()}
                            >
                                <input
                                    ref={dateInputRef}
                                    type="date"
                                    id="preferredDate"
                                    name="preferredDate"
                                    value={formData.preferredDate}
                                    onChange={handleChange}
                                    required
                                    min={new Date().toISOString().split('T')[0]}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 outline-none transition-all font-lora text-gray-900 text-base sm:text-lg cursor-pointer"
                                    style={{ cursor: 'pointer' }}
                                />
                            </div>
                        </div>

                        {/* Location */}
                        <div>
                            <label htmlFor="location" className="block text-sm sm:text-base font-lora font-semibold text-gray-900 mb-2">
                                Location <span className="text-amber-600">*</span>
                            </label>
                            <input
                                type="text"
                                id="location"
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 outline-none transition-all font-lora text-gray-900 text-base sm:text-lg"
                                placeholder="Enter your location (e.g., Dubai, UAE)"
                            />
                        </div>

                        {/* Message */}
                        <div>
                            <label htmlFor="message" className="block text-sm sm:text-base font-lora font-semibold text-gray-900 mb-2">
                                Message
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                rows={5}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 outline-none transition-all font-lora text-gray-900 text-base sm:text-lg resize-none"
                                placeholder="Any additional details or special requests..."
                            />
                        </div>

                        {/* Submit Button */}
                        <div className="pt-4">
                            <button
                                type="submit"
                                className="w-full sm:w-auto px-8 py-4 bg-amber-600 hover:bg-amber-700 text-white font-lora font-semibold text-lg sm:text-xl rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                            >
                                Submit Request
                            </button>
                        </div>
                    </form>
                </motion.div>
            </div>
        </section>
    )
}

export default ContactSection

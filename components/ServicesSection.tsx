'use client'

import React, { useState, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import { services, ctaTexts } from '@/data/services'
import ServicesGrid from './ServicesGrid'
import { ServiceModal } from './ServiceModal'
import { BookingModal, type BookingFormData } from './BookingModal'

const initialBookingForm: BookingFormData = {
    fullName: '',
    contactNumber: '',
    address: '',
    preferredDate: '',
    message: '',
}

const ServicesSection = () => {
    const [selectedService, setSelectedService] = useState<number | null>(null)
    const [isBookingFormOpen, setIsBookingFormOpen] = useState(false)
    const [bookingServiceTitle, setBookingServiceTitle] = useState<string>('')
    const [bookingFormData, setBookingFormData] = useState<BookingFormData>(initialBookingForm)
    const bookingDateInputRef = useRef<HTMLInputElement>(null)

    const openModal = useCallback((id: number) => setSelectedService(id), [])
    const closeModal = useCallback(() => setSelectedService(null), [])

    const handleWhatsApp = useCallback((serviceTitle: string) => {
        const message = encodeURIComponent(
            `Hello! I'm interested in booking ${serviceTitle}. Please let me know about availability.`
        )
        window.open(`https://wa.me/971501234567?text=${message}`, '_blank')
    }, [])

    const handleBookPuja = useCallback((serviceTitle: string) => {
        setBookingServiceTitle(serviceTitle)
        closeModal()
        setIsBookingFormOpen(true)
    }, [closeModal])

    const closeBookingForm = () => {
        setIsBookingFormOpen(false)
        setBookingFormData(initialBookingForm)
    }

    const handleBookingFormChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target
        setBookingFormData((prev) => ({ ...prev, [name]: value }))
    }

    const handleBookingSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        console.log('Booking submitted:', { service: bookingServiceTitle, ...bookingFormData })
        closeBookingForm()
        closeModal()
    }

    const selectedServiceData = selectedService !== null
        ? services.find((s) => s.id === selectedService)
        : null

    return (
        <section id="services" className="w-full relative overflow-visible">
            <div className="relative z-10 px-4 sm:px-6 md:px-8 lg:px-12 py-12 sm:py-16 md:py-20 lg:py-24">
                <motion.div
                    className="flex justify-start sm:justify-start  md:justify-start lg:justify-center mb-6 sm:mb-8"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="inline-flex items-center px-4 py-2 rounded-full font-merriweather border border-neutral-200 bg-gray-50">
                        <span className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl font-medium text-gray-700">
                            Our Services
                        </span>
                    </div>
                </motion.div>
                <motion.div
                    className="flex flex-col justify-start sm:justify-start  md:justify-start lg:justify-center items-start sm:items-start ms:items-start lg:items-center gap-4 mb-12 sm:mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-merriweather font-bold text-black">
                        Our Pooja & Ritual Services
                    </h2>
                    <p className="text-gray-600 text-base sm:text-lg md:text-xl font-lora text-left sm:text-left ms:text-left lg:text-center max-w-3xl">
                        We offer a wide range of puja and ritual services to help you connect with your
                        spiritual side.
                    </p>
                </motion.div>

                <ServicesGrid services={services} onSelectService={openModal} />

                {selectedServiceData && (
                    <ServiceModal
                        service={selectedServiceData}
                        open={true}
                        onOpenChange={(open) => !open && closeModal()}
                        onWhatsApp={handleWhatsApp}
                        onBookPuja={handleBookPuja}
                        primaryCtaLabel={ctaTexts.primary}
                    />
                )}

                {isBookingFormOpen && (
                    <BookingModal
                        open={isBookingFormOpen}
                        onOpenChange={(open) => !open && closeBookingForm()}
                        serviceTitle={bookingServiceTitle}
                        formData={bookingFormData}
                        onFormChange={handleBookingFormChange}
                        onSubmit={handleBookingSubmit}
                        dateInputRef={bookingDateInputRef}
                    />
                )}
            </div>
        </section>
    )
}

export default ServicesSection

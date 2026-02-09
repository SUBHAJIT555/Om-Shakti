'use client'

import React, { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from './ui/dialog'

import CTAButton from './ui/CTAButton'
import DitherShader from './ui/dither-shader'
import { services, ctaTexts } from '@/data/services'
import { cn } from '@/lib/utils'


const ServicesSection = () => {
    const [selectedService, setSelectedService] = useState<number | null>(null)
    const [hoveredCard, setHoveredCard] = useState<number | null>(null)
    const [isBookingFormOpen, setIsBookingFormOpen] = useState(false)
    const [bookingServiceTitle, setBookingServiceTitle] = useState<string>('')
    const [bookingFormData, setBookingFormData] = useState({
        fullName: '',
        contactNumber: '',
        address: '',
        preferredDate: '',
        message: ''
    })
    const bookingDateInputRef = useRef<HTMLInputElement>(null)
    const scrollContentRef = useRef<HTMLDivElement>(null)
    const bookingFormScrollRef = useRef<HTMLDivElement>(null)

    const openModal = (id: number) => {
        setSelectedService(id)
    }

    const closeModal = () => {
        setSelectedService(null)
    }

    const handleWhatsApp = (serviceTitle: string) => {
        const message = encodeURIComponent(`Hello! I'm interested in booking ${serviceTitle}. Please let me know about availability.`)
        const whatsappUrl = `https://wa.me/971501234567?text=${message}` // Replace with actual WhatsApp number
        window.open(whatsappUrl, '_blank')
    }

    const handleBookPuja = (serviceTitle: string) => {
        setBookingServiceTitle(serviceTitle)
        closeModal() // Close the service details modal
        setIsBookingFormOpen(true)
    }

    const closeBookingForm = () => {
        setIsBookingFormOpen(false)
        setBookingFormData({
            fullName: '',
            contactNumber: '',
            address: '',
            preferredDate: '',
            message: ''
        })
    }

    const handleBookingFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target
        setBookingFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleBookingSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        // Handle form submission here
        console.log('Booking submitted:', {
            service: bookingServiceTitle,
            ...bookingFormData
        })
        // You can add API call or WhatsApp integration here
        // After submission, close the form
        closeBookingForm()
        closeModal() // Also close the service details modal
    }

    return (
        <section id="services" className='w-full relative overflow-visible'>
            {/* Content - Scrollable over background */}
            <div className='relative z-10 px-4 sm:px-6 md:px-8 lg:px-12 py-12 sm:py-16 md:py-20 lg:py-24'>
                {/* Section header */}
                <motion.div
                    className="flex flex-col justify-center items-center gap-4 mb-12 sm:mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className='text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-merriweather font-bold text-center text-black'>
                        Our Puja & Ritual Services
                    </h2>
                    <p className='text-gray-600 text-base sm:text-lg md:text-xl font-lora text-center max-w-3xl'>
                        We offer a wide range of puja and ritual services to help you connect with your spiritual side.
                    </p>
                </motion.div>

                {/* Modern Card Grid Layout */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
                    {services.map((service, index) => {
                        const isHovered = hoveredCard === service.id

                        return (
                            <motion.div
                                key={service.id}
                                className="group relative"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.5, delay: index * 0.03 }}
                                onMouseEnter={() => setHoveredCard(service.id)}
                                onMouseLeave={() => setHoveredCard(null)}
                            >
                                <motion.div
                                    className="relative h-[400px] sm:h-[450px] rounded-lg overflow-hidden cursor-pointer shadow-lg ring-1 ring-zinc-300 ring-offset-4 md:ring-offset-8  transition-shadow duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] hover:shadow-2xl"

                                    transition={{
                                        duration: 0.6,
                                        ease: [0.23, 1, 0.32, 1] // Custom cubic-bezier for buttery smooth
                                    }}
                                    onClick={() => openModal(service.id)}
                                >
                                    {/* Background Image */}
                                    <div className="absolute inset-0">
                                        {service.image ? (
                                            <Image
                                                src={service.image}
                                                alt={service.title}
                                                fill
                                                className={cn('object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]',
                                                    isHovered ? 'scale-110' : 'scale-100')
                                                }
                                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                                            />
                                        ) : null}
                                        {/* Gradient overlay */}
                                        <div className={cn('absolute inset-0 bg-linear-to-t from-black/90 via-black/60 to-black/20 transition-opacity duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]',
                                            isHovered ? 'opacity-100' : 'opacity-80'

                                        )} />
                                    </div>

                                    {/* Content Overlay */}
                                    <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8">
                                        {/* Content */}
                                        <div className="space-y-3">
                                            {/* Title */}
                                            <motion.h3
                                                className="text-2xl sm:text-3xl font-merriweather font-bold text-white"
                                                initial={{ opacity: 0, x: -20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: index * 0.05 + 0.3 }}
                                            >
                                                {service.title}
                                            </motion.h3>

                                            {/* Description */}
                                            <motion.p
                                                className={cn('text-sm sm:text-base font-lora text-white/90 transition-all duration-800 ease-[cubic-bezier(0.23,1,0.32,1)]',
                                                    isHovered ? 'line-clamp-none opacity-100' : 'line-clamp-2 opacity-90'

                                                )}
                                            >
                                                {service.gridDescription}
                                            </motion.p>

                                            {/* Know More Button */}
                                            <div className="lg:hidden opacity-100 max-h-32 mt-3">
                                                <CTAButton
                                                    variant="dark"
                                                    className="font-merriweather font-light cursor-pointer"
                                                    label="Know More"
                                                />
                                            </div>

                                            <motion.div
                                                className={cn('hidden lg:block overflow-hidden transition-all duration-800 ease-[cubic-bezier(0.23,1,0.32,1)]',
                                                    isHovered ? 'opacity-100 max-h-32 mt-3' : 'opacity-0 max-h-0 mt-0'
                                                    // 'group-hover:opacity-100 group-hover:max-h-32 group-hover:mt-3'
                                                )}
                                                initial={false}
                                                animate={isHovered ? {
                                                    opacity: 1,
                                                } : {
                                                    opacity: 0,
                                                }}
                                                transition={{
                                                    duration: 0.7,
                                                    ease: [0.23, 1, 0.32, 1],
                                                    delay: isHovered ? 0.25 : 0
                                                }}
                                            >
                                                <CTAButton
                                                    variant="dark"
                                                    className="font-merriweather font-light cursor-pointer"
                                                    label="Know More"
                                                />
                                            </motion.div>
                                        </div>
                                    </div>

                                    {/* Hover Glow Effect */}
                                    <div className={cn('absolute inset-0 rounded-2xl ring-2 ring-white/20 transition-opacity duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] pointer-events-none',
                                        isHovered ? 'opacity-100' : 'opacity-0',

                                    )} />
                                </motion.div>
                            </motion.div>
                        )
                    })}

                    {/* Promotional Block for Last Row - Desktop Only */}
                    <motion.div
                        className="hidden xl:block xl:col-span-2"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.5, delay: 22 * 0.03 }}
                    >
                        <motion.div
                            className="relative h-[400px] sm:h-[450px] rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 bg-white  border border-neutral-300/50 ring-1 ring-neutral-300 ring-offset-4 md:ring-offset-8"
                            transition={{ duration: 0.3 }}
                        >

                            {/* Content */}
                            <div className="absolute inset-0 flex flex-col justify-center items-center p-8 sm:p-12 text-center">
                                <motion.div
                                    className="space-y-6"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, delay: 0.2 }}
                                >
                                    {/* Icon/Emoji */}
                                    <div className="text-6xl sm:text-7xl mb-4"></div>

                                    {/* Heading */}
                                    <h3 className="text-3xl sm:text-4xl font-merriweather font-bold text-black">
                                        Every mantra has meaning. Every ritual has purpose.
                                    </h3>

                                    {/* Description */}
                                    <p className="text-base sm:text-lg font-lora text-neutral-700 max-w-md mx-auto leading-relaxed">
                                        Connect with ancient Vedic traditions and receive spiritual guidance for your journey.
                                    </p>

                                    {/* CTA Button */}
                                    <div className="flex justify-center">
                                        <CTAButton className='font-merriweather font-medium' label="Contact Us Today" variant="light" href="#contact" />
                                    </div>
                                </motion.div>
                            </div>


                        </motion.div>
                    </motion.div>
                </div>

                {/* Dialog Modal */}
                {selectedService !== null && (() => {
                    const service = services.find(s => s.id === selectedService);
                    if (!service) return null;

                    return (
                        <Dialog open={true} onOpenChange={(open) => !open && closeModal()}>
                            <DialogContent
                                className="flex flex-col gap-0 p-0 h-[85vh] lg:h-[95vh] max-h-screen mx-auto w-11/12 lg:max-w-3xl sm:mx-4 overflow-hidden [&>button:last-child]:top-3 sm:[&>button:last-child]:top-4 [&>button:last-child]:right-3 sm:[&>button:last-child]:right-4 [&>button:last-child]:bg-white/90 [&>button:last-child]:backdrop-blur-sm [&>button:last-child]:hover:bg-white"
                                onWheel={(e) => {
                                    // Prevent scroll from propagating to background
                                    e.stopPropagation();
                                }}
                            >
                                <DialogHeader className="contents space-y-0 text-left shrink-0">
                                    {/* Hero Image Section - Cover Top with Dither Shader */}
                                    <div className="relative h-64 sm:h-80 md:h-96 w-full overflow-hidden shrink-0">
                                        {service.image ? (
                                            <>
                                                <DitherShader
                                                    src={service.image}
                                                    gridSize={1}
                                                    ditherMode="bayer"
                                                    colorMode="original"
                                                    threshold={0.1}
                                                    objectFit="cover"
                                                    objectPosition="top"
                                                    className="h-full w-full"
                                                />
                                            </>
                                        ) : (
                                            <div className="absolute inset-0 bg-linear-to-br from-amber-50 via-orange-50 to-amber-100"></div>
                                        )}

                                        {/* Gradient Overlay for text readability */}
                                        <div className="absolute inset-0 bg-linear-to-b from-black/20 via-transparent to-black/60"></div>

                                        {/* Title Section */}
                                        <div className="absolute inset-0 flex items-end pb-8 px-8">
                                            <div className="w-full">
                                                <DialogTitle className="text-4xl sm:text-5xl font-merriweather font-bold text-white leading-tight mb-2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
                                                    {service.title}
                                                </DialogTitle>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Scrollable Content */}
                                    <div
                                        ref={scrollContentRef}
                                        className="overflow-y-auto overscroll-contain flex-1 bg-linear-to-b from-white to-amber-50/30 scrollbar-hide min-h-0"
                                        style={{
                                            WebkitOverflowScrolling: 'touch',
                                            scrollBehavior: 'smooth',
                                            scrollbarWidth: 'none',
                                            msOverflowStyle: 'none'
                                        }}
                                        onWheel={(e) => {
                                            // Allow scrolling within this container
                                            const target = e.currentTarget;
                                            const { scrollTop, scrollHeight, clientHeight } = target;
                                            const isAtTop = scrollTop === 0;
                                            const isAtBottom = scrollTop + clientHeight >= scrollHeight - 1;

                                            // If scrolling up at top or down at bottom, prevent default
                                            if ((e.deltaY < 0 && isAtTop) || (e.deltaY > 0 && isAtBottom)) {
                                                e.preventDefault();
                                            }
                                            e.stopPropagation();
                                        }}
                                        onTouchMove={(e) => {
                                            // Allow touch scrolling
                                            e.stopPropagation();
                                        }}
                                    >
                                        <div className="p-4 sm:p-6 md:p-8 lg:p-10 xl:p-12 space-y-6 sm:space-y-8 md:space-y-10 lg:space-y-12">
                                            {/* Purpose */}
                                            <div className="relative">

                                                <div className="">
                                                    <h3 className="text-[10px] sm:text-xs font-bold text-amber-600 font-lora uppercase tracking-[0.2em] mb-3 sm:mb-4 flex items-center gap-2">
                                                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-amber-500"></span>
                                                        Purpose
                                                    </h3>
                                                    <p className="text-base sm:text-lg md:text-xl font-lora text-gray-800 leading-relaxed font-light">
                                                        {service.modal.purpose}
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Benefits */}
                                            <div className="relative">
                                                <div className="">
                                                    <h3 className="text-[10px] sm:text-xs font-bold text-amber-600 font-lora uppercase tracking-[0.2em] mb-4 sm:mb-6 flex items-center gap-2">
                                                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-amber-500"></span>
                                                        Benefits
                                                    </h3>
                                                    <div className="flex flex-col">
                                                        {service.modal.benefits.map((benefit, idx) => (
                                                            <div
                                                                key={idx}
                                                                className={`group flex items-start gap-4 sm:gap-5 py-4 sm:py-5 ${idx !== service.modal.benefits.length - 1 ? 'border-b border-neutral-300' : ''}`}
                                                            >
                                                                <div className="shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-linear-to-br from-amber-400 to-orange-500 flex items-center justify-center font-merriweather font-bold text-white text-sm sm:text-base shadow-md">
                                                                    {idx + 1}
                                                                </div>
                                                                <span className="text-sm sm:text-base md:text-lg font-lora text-gray-700 leading-relaxed group-hover:text-gray-900 transition-colors">{benefit}</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Performed For */}
                                            <div className="relative">

                                                <div className="">
                                                    <h3 className="text-[10px] sm:text-xs font-bold text-amber-600 font-lora uppercase tracking-[0.2em] mb-4 sm:mb-6 flex items-center gap-2">
                                                        <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-amber-500"></span>
                                                        Performed For
                                                    </h3>
                                                    <div className="flex flex-wrap gap-2 sm:gap-3">
                                                        {service.modal.performedFor.map((item, idx) => (
                                                            <span
                                                                key={idx}
                                                                className="inline-flex items-center px-3 py-1.5 sm:px-4 sm:py-2 md:px-5 md:py-2.5 border-b border-neutral-300  text-xs sm:text-sm md:text-base font-medium font-lora text-gray-800"
                                                            >
                                                                {item}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </DialogHeader>

                                {/* Footer with Two Buttons - Sticky */}
                                <DialogFooter className="sticky bottom-0 left-0 right-0 px-3 sm:px-4 md:px-6 py-3 sm:py-4 md:py-5 flex-row justify-between items-center gap-2 sm:gap-3 shrink-0 z-20">
                                    <CTAButton
                                        label="WhatsApp"
                                        onClick={() => handleWhatsApp(service.title)}
                                        className="flex-1 sm:flex-none w-full sm:w-auto font-merriweather font-light cursor-pointer"
                                        variant="light"
                                    />
                                    <CTAButton
                                        label={ctaTexts.primary}
                                        onClick={() => handleBookPuja(service.title)}
                                        className="flex-1 sm:flex-none w-full sm:w-auto font-merriweather font-light cursor-pointer"
                                        variant="dark"
                                    />
                                    {/* <Button
                                        onClick={() => handleBookPuja(service.title)}
                                        className="w-full sm:w-auto bg-linear-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white font-merriweather font-light ring-1 ring-amber-600 ring-offset-2 cursor-pointer shadow-lg hover:shadow-xl transition-all duration-300 text-sm sm:text-base px-4 sm:px-6 py-2 sm:py-2.5"
                                    >
                                        {ctaTexts.primary}
                                    </Button> */}
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                    );
                })()}

                {/* Booking Form Dialog */}
                {isBookingFormOpen && (
                    <Dialog open={isBookingFormOpen} onOpenChange={(open) => !open && closeBookingForm()}>
                        <DialogContent
                            className="flex flex-col gap-0 p-0 h-[85vh] lg:h-[95vh] max-h-screen mx-auto w-11/12 lg:max-w-2xl sm:mx-4 overflow-hidden [&>button:last-child]:top-3 sm:[&>button:last-child]:top-4 [&>button:last-child]:right-3 sm:[&>button:last-child]:right-4 [&>button:last-child]:bg-white/90 [&>button:last-child]:backdrop-blur-sm [&>button:last-child]:hover:bg-white"
                            onWheel={(e) => {
                                // Prevent scroll from propagating to background
                                e.stopPropagation();
                            }}
                        >
                            <DialogHeader className="p-6 sm:p-8 border-b border-gray-200 shrink-0">
                                <DialogTitle className="text-2xl sm:text-3xl font-merriweather font-bold text-gray-900">
                                    Book {bookingServiceTitle}
                                </DialogTitle>
                            </DialogHeader>

                            {/* Scrollable Content */}
                            <div
                                ref={bookingFormScrollRef}
                                className="overflow-y-auto overscroll-contain flex-1 bg-linear-to-b from-white to-amber-50/30 scrollbar-hide min-h-0"
                                style={{
                                    WebkitOverflowScrolling: 'touch',
                                    scrollBehavior: 'smooth',
                                    scrollbarWidth: 'none',
                                    msOverflowStyle: 'none'
                                }}
                                onWheel={(e) => {
                                    // Allow scrolling within this container
                                    const target = e.currentTarget;
                                    const { scrollTop, scrollHeight, clientHeight } = target;
                                    const isAtTop = scrollTop === 0;
                                    const isAtBottom = scrollTop + clientHeight >= scrollHeight - 1;

                                    // If scrolling up at top or down at bottom, prevent default
                                    if ((e.deltaY < 0 && isAtTop) || (e.deltaY > 0 && isAtBottom)) {
                                        e.preventDefault();
                                    }
                                    e.stopPropagation();
                                }}
                                onTouchMove={(e) => {
                                    // Allow touch scrolling
                                    e.stopPropagation();
                                }}
                            >
                                <form onSubmit={handleBookingSubmit} className="p-6 sm:p-8 space-y-6">
                                    {/* Full Name */}
                                    <div>
                                        <label htmlFor="bookingFullName" className="block text-sm sm:text-base font-lora font-semibold text-gray-900 mb-2">
                                            Full Name <span className="text-amber-600">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            id="bookingFullName"
                                            name="fullName"
                                            value={bookingFormData.fullName}
                                            onChange={handleBookingFormChange}
                                            required
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 outline-none transition-all font-lora text-gray-900 text-base sm:text-lg"
                                            placeholder="Enter your full name"
                                        />
                                    </div>

                                    {/* Contact Number */}
                                    <div>
                                        <label htmlFor="bookingContactNumber" className="block text-sm sm:text-base font-lora font-semibold text-gray-900 mb-2">
                                            Contact Number <span className="text-amber-600">*</span>
                                        </label>
                                        <input
                                            type="tel"
                                            id="bookingContactNumber"
                                            name="contactNumber"
                                            value={bookingFormData.contactNumber}
                                            onChange={handleBookingFormChange}
                                            required
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 outline-none transition-all font-lora text-gray-900 text-base sm:text-lg"
                                            placeholder="Enter your contact number"
                                        />
                                    </div>

                                    {/* Address */}
                                    <div>
                                        <label htmlFor="bookingAddress" className="block text-sm sm:text-base font-lora font-semibold text-gray-900 mb-2">
                                            Address <span className="text-amber-600">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            id="bookingAddress"
                                            name="address"
                                            value={bookingFormData.address}
                                            onChange={handleBookingFormChange}
                                            required
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 outline-none transition-all font-lora text-gray-900 text-base sm:text-lg"
                                            placeholder="Enter your address"
                                        />
                                    </div>

                                    {/* Preferred Date */}
                                    <div>
                                        <label htmlFor="bookingPreferredDate" className="block text-sm sm:text-base font-lora font-semibold text-gray-900 mb-2">
                                            Preferred Date <span className="text-amber-600">*</span>
                                        </label>
                                        <div
                                            className="relative cursor-pointer"
                                            onClick={() => bookingDateInputRef.current?.showPicker?.() || bookingDateInputRef.current?.focus()}
                                        >
                                            <input
                                                ref={bookingDateInputRef}
                                                type="date"
                                                id="bookingPreferredDate"
                                                name="preferredDate"
                                                value={bookingFormData.preferredDate}
                                                onChange={handleBookingFormChange}
                                                required
                                                min={new Date().toISOString().split('T')[0]}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 outline-none transition-all font-lora text-gray-900 text-base sm:text-lg cursor-pointer"
                                                style={{ cursor: 'pointer' }}
                                            />
                                        </div>
                                    </div>

                                    {/* Message */}
                                    <div>
                                        <label htmlFor="bookingMessage" className="block text-sm sm:text-base font-lora font-semibold text-gray-900 mb-2">
                                            Message
                                        </label>
                                        <textarea
                                            id="bookingMessage"
                                            name="message"
                                            value={bookingFormData.message}
                                            onChange={handleBookingFormChange}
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
                                            Submit
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </DialogContent>
                    </Dialog>
                )}
            </div>
        </section>
    )
}

export default ServicesSection

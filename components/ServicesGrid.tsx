'use client'

import React, { memo } from 'react'
import { motion } from 'framer-motion'
import CTAButton from './ui/CTAButton'
import ServiceCard from './ServiceCard'
import type { Service } from '@/data/services'

interface ServicesGridProps {
  services: Service[]
  onSelectService: (id: number) => void
}

function ServicesGrid({ services, onSelectService }: ServicesGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
      {services.map((service, index) => (
        <ServiceCard
          key={service.id}
          service={service}
          index={index}
          onSelect={onSelectService}
        />
      ))}

      {/* Promotional Block for Last Row - Desktop Only */}
      <motion.div
        className="hidden xl:block xl:col-span-2"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.5, delay: 22 * 0.03 }}
      >
        <motion.div
          className="relative h-[400px] sm:h-[450px] rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 bg-white border border-neutral-300/50 ring-1 ring-neutral-300 ring-offset-4 md:ring-offset-8"
          transition={{ duration: 0.3 }}
        >
          <div className="absolute inset-0 flex flex-col justify-center items-center p-8 sm:p-12 text-center">
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="text-6xl sm:text-7xl mb-4" />
              <h3 className="text-3xl sm:text-4xl font-merriweather font-bold text-black">
                Every mantra has meaning. Every ritual has purpose.
              </h3>
              <p className="text-base sm:text-lg font-lora text-neutral-700 max-w-md mx-auto leading-relaxed">
                Connect with ancient Vedic traditions and receive spiritual guidance for your journey.
              </p>
              <div className="flex justify-center">
                <CTAButton
                  className="font-merriweather font-medium"
                  label="Contact Us Today"
                  variant="light"
                  href="#contact"
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default memo(ServicesGrid)
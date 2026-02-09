'use client'

import React, { memo } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import CTAButton from './ui/CTAButton'
import { cn } from '@/lib/utils'
import type { Service } from '@/data/services'

interface ServiceCardProps {
  service: Service
  index: number
  onSelect: (id: number) => void
}

function ServiceCardComponent({ service, index, onSelect }: ServiceCardProps) {
  return (
    <motion.div
      className="group relative"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.03 }}
    >
      <motion.div
        className="relative h-[400px] sm:h-[450px] rounded-lg overflow-hidden cursor-pointer shadow-lg ring-1 ring-zinc-300 ring-offset-4 md:ring-offset-8 transition-shadow duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] hover:shadow-2xl"
        transition={{
          duration: 0.6,
          ease: [0.23, 1, 0.32, 1],
        }}
        onClick={() => onSelect(service.id)}
      >
        {/* Background Image */}
        <div className="absolute inset-0">
          {service.image ? (
            <Image
              src={service.image}
              alt={service.title}
              fill
              className={cn(
                'object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]',
                'group-hover:scale-110'
              )}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
            />
          ) : null}
          <div
            className={cn(
              'absolute inset-0 bg-linear-to-t from-black/90 via-black/60 to-black/20 transition-opacity duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]',
              'group-hover:opacity-100'
            )}
          />
        </div>

        {/* Content Overlay */}
        <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8">
          <div className="space-y-3">
            <motion.h3
              className="text-2xl sm:text-3xl font-merriweather font-bold text-white"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 + 0.3 }}
            >
              {service.title}
            </motion.h3>
            <motion.p
              className={cn(
                'text-sm sm:text-base font-lora text-white/90 transition-all duration-800 ease-[cubic-bezier(0.23,1,0.32,1)]',
                'group-hover:line-clamp-none group-hover:opacity-100'
              )}
            >
              {service.gridDescription}
            </motion.p>
            <div className="lg:hidden opacity-100 max-h-32 mt-3">
              <CTAButton
                variant="dark"
                className="font-merriweather font-light cursor-pointer"
                label="Know More"
              />
            </div>
            <div
              className={cn(
                'hidden lg:block overflow-hidden',
                'opacity-0 max-h-0 mt-0',
                'transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]',
                'group-hover:opacity-100 group-hover:max-h-32 group-hover:mt-3',
                'delay-500 group-hover:delay-300'
              )}
            >
              <CTAButton
                variant="dark"
                className="font-merriweather font-light cursor-pointer"
                label="Know More"
              />
            </div>
          </div>
        </div>

        <div
          className={cn(
            'absolute inset-0 rounded-2xl ring-2 ring-white/20 transition-opacity duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] pointer-events-none',
            'group-hover:opacity-100'
          )}
        />
      </motion.div>
    </motion.div>
  )
}

export default memo(ServiceCardComponent)

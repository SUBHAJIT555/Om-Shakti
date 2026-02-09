'use client'

import React, { useRef } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from './ui/dialog'
import CTAButton from './ui/CTAButton'
const DitherShader = dynamic(() => import('./ui/dither-shader'), {
  ssr: false,
})
import type { Service } from '@/data/services'
import dynamic from 'next/dynamic'

interface ServiceModalProps {
  service: Service
  open: boolean
  onOpenChange: (open: boolean) => void
  onWhatsApp: (title: string) => void
  onBookPuja: (title: string) => void
  primaryCtaLabel: string
}

const scrollContainerStyle = {
  WebkitOverflowScrolling: 'touch' as const,
  scrollBehavior: 'smooth' as const,
  scrollbarWidth: 'none' as const,
  msOverflowStyle: 'none' as const,
}

function handleScrollContainerWheel(e: React.WheelEvent<HTMLDivElement>) {
  const target = e.currentTarget
  const { scrollTop, scrollHeight, clientHeight } = target
  const isAtTop = scrollTop === 0
  const isAtBottom = scrollTop + clientHeight >= scrollHeight - 1
  if ((e.deltaY < 0 && isAtTop) || (e.deltaY > 0 && isAtBottom)) {
    e.preventDefault()
  }
  e.stopPropagation()
}

export function ServiceModal({
  service,
  open,
  onOpenChange,
  onWhatsApp,
  onBookPuja,
  primaryCtaLabel,
}: ServiceModalProps) {
  const scrollContentRef = useRef<HTMLDivElement>(null)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="flex flex-col gap-0 p-0 h-[85vh] lg:h-[95vh] max-h-screen mx-auto w-11/12 lg:max-w-3xl sm:mx-4 overflow-hidden [&>button:last-child]:top-3 sm:[&>button:last-child]:top-4 [&>button:last-child]:right-3 sm:[&>button:last-child]:right-4 [&>button:last-child]:bg-white/90 [&>button:last-child]:backdrop-blur-sm [&>button:last-child]:hover:bg-white"
        onWheel={(e) => e.stopPropagation()}
      >
        <DialogHeader className="contents space-y-0 text-left shrink-0">
          <div className="relative h-64 sm:h-80 md:h-96 w-full overflow-hidden shrink-0">
            {service.image ? (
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
            ) : (
              <div className="absolute inset-0 bg-linear-to-br from-amber-50 via-orange-50 to-amber-100" />
            )}
            <div className="absolute inset-0 bg-linear-to-b from-black/20 via-transparent to-black/60" />
            <div className="absolute inset-0 flex items-end pb-8 px-8">
              <div className="w-full">
                <DialogTitle className="text-4xl sm:text-5xl font-merriweather font-bold text-white leading-tight mb-2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
                  {service.title}
                </DialogTitle>
              </div>
            </div>
          </div>

          <div
            ref={scrollContentRef}
            className="overflow-y-auto overscroll-contain flex-1 bg-linear-to-b from-white to-amber-50/30 scrollbar-hide min-h-0"
            style={scrollContainerStyle}
            onWheel={handleScrollContainerWheel}
            onTouchMove={(e) => e.stopPropagation()}
          >
            <div className="p-4 sm:p-6 md:p-8 lg:p-10 xl:p-12 space-y-6 sm:space-y-8 md:space-y-10 lg:space-y-12">
              <div className="relative">
                <div>
                  <h3 className="text-[10px] sm:text-xs font-bold text-amber-600 font-lora uppercase tracking-[0.2em] mb-3 sm:mb-4 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-amber-500" />
                    Purpose
                  </h3>
                  <p className="text-base sm:text-lg md:text-xl font-lora text-gray-800 leading-relaxed font-light">
                    {service.modal.purpose}
                  </p>
                </div>
              </div>

              <div className="relative">
                <div>
                  <h3 className="text-[10px] sm:text-xs font-bold text-amber-600 font-lora uppercase tracking-[0.2em] mb-4 sm:mb-6 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-amber-500" />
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
                        <span className="text-sm sm:text-base md:text-lg font-lora text-gray-700 leading-relaxed group-hover:text-gray-900 transition-colors">
                          {benefit}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="relative">
                <div>
                  <h3 className="text-[10px] sm:text-xs font-bold text-amber-600 font-lora uppercase tracking-[0.2em] mb-4 sm:mb-6 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-amber-500" />
                    Performed For
                  </h3>
                  <div className="flex flex-wrap gap-2 sm:gap-3">
                    {service.modal.performedFor.map((item, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center px-3 py-1.5 sm:px-4 sm:py-2 md:px-5 md:py-2.5 border-b border-neutral-300 text-xs sm:text-sm md:text-base font-medium font-lora text-gray-800"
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

        <DialogFooter className="sticky bottom-0 left-0 right-0 px-3 sm:px-4 md:px-6 py-3 sm:py-4 md:py-5 flex-row justify-between items-center gap-2 sm:gap-3 shrink-0 z-20">
          <CTAButton
            label="WhatsApp"
            onClick={() => onWhatsApp(service.title)}
            className="flex-1 sm:flex-none w-full sm:w-auto font-merriweather font-light cursor-pointer"
            variant="light"
          />
          <CTAButton
            label={primaryCtaLabel}
            onClick={() => onBookPuja(service.title)}
            className="flex-1 sm:flex-none w-full sm:w-auto font-merriweather font-light cursor-pointer"
            variant="dark"
          />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

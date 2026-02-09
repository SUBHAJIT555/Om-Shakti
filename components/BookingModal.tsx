'use client'

import React, { RefObject } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from './ui/dialog'

export interface BookingFormData {
  fullName: string
  contactNumber: string
  address: string
  preferredDate: string
  message: string
}

interface BookingModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  serviceTitle: string
  formData: BookingFormData
  onFormChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
  onSubmit: (e: React.FormEvent) => void
  dateInputRef: RefObject<HTMLInputElement | null>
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

export function BookingModal({
  open,
  onOpenChange,
  serviceTitle,
  formData,
  onFormChange,
  onSubmit,
  dateInputRef,
}: BookingModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="flex flex-col gap-0 p-0 h-[85vh] lg:h-[95vh] max-h-screen mx-auto w-11/12 lg:max-w-2xl sm:mx-4 overflow-hidden [&>button:last-child]:top-3 sm:[&>button:last-child]:top-4 [&>button:last-child]:right-3 sm:[&>button:last-child]:right-4 [&>button:last-child]:bg-white/90 [&>button:last-child]:backdrop-blur-sm [&>button:last-child]:hover:bg-white"
        onWheel={(e) => e.stopPropagation()}
      >
        <DialogHeader className="p-6 sm:p-8 border-b border-gray-200 shrink-0">
          <DialogTitle className="text-2xl sm:text-3xl font-merriweather font-bold text-gray-900">
            Book {serviceTitle}
          </DialogTitle>
        </DialogHeader>

        <div
          className="overflow-y-auto overscroll-contain flex-1 bg-linear-to-b from-white to-amber-50/30 scrollbar-hide min-h-0"
          style={scrollContainerStyle}
          onWheel={handleScrollContainerWheel}
          onTouchMove={(e) => e.stopPropagation()}
        >
          <form onSubmit={onSubmit} className="p-6 sm:p-8 space-y-6">
            <div>
              <label
                htmlFor="bookingFullName"
                className="block text-sm sm:text-base font-lora font-semibold text-gray-900 mb-2"
              >
                Full Name <span className="text-amber-600">*</span>
              </label>
              <input
                type="text"
                id="bookingFullName"
                name="fullName"
                value={formData.fullName}
                onChange={onFormChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 outline-none transition-all font-lora text-gray-900 text-base sm:text-lg"
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label
                htmlFor="bookingContactNumber"
                className="block text-sm sm:text-base font-lora font-semibold text-gray-900 mb-2"
              >
                Contact Number <span className="text-amber-600">*</span>
              </label>
              <input
                type="tel"
                id="bookingContactNumber"
                name="contactNumber"
                value={formData.contactNumber}
                onChange={onFormChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 outline-none transition-all font-lora text-gray-900 text-base sm:text-lg"
                placeholder="Enter your contact number"
              />
            </div>

            <div>
              <label
                htmlFor="bookingAddress"
                className="block text-sm sm:text-base font-lora font-semibold text-gray-900 mb-2"
              >
                Address <span className="text-amber-600">*</span>
              </label>
              <input
                type="text"
                id="bookingAddress"
                name="address"
                value={formData.address}
                onChange={onFormChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 outline-none transition-all font-lora text-gray-900 text-base sm:text-lg"
                placeholder="Enter your address"
              />
            </div>

            <div>
              <label
                htmlFor="bookingPreferredDate"
                className="block text-sm sm:text-base font-lora font-semibold text-gray-900 mb-2"
              >
                Preferred Date <span className="text-amber-600">*</span>
              </label>
              <div
                className="relative cursor-pointer"
                onClick={() =>
                  dateInputRef.current?.showPicker?.() || dateInputRef.current?.focus()
                }
              >
                <input
                  ref={dateInputRef}
                  type="date"
                  id="bookingPreferredDate"
                  name="preferredDate"
                  value={formData.preferredDate}
                  onChange={onFormChange}
                  required
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 outline-none transition-all font-lora text-gray-900 text-base sm:text-lg cursor-pointer"
                  style={{ cursor: 'pointer' }}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="bookingMessage"
                className="block text-sm sm:text-base font-lora font-semibold text-gray-900 mb-2"
              >
                Message
              </label>
              <textarea
                id="bookingMessage"
                name="message"
                value={formData.message}
                onChange={onFormChange}
                rows={5}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 outline-none transition-all font-lora text-gray-900 text-base sm:text-lg resize-none"
                placeholder="Any additional details or special requests..."
              />
            </div>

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
  )
}

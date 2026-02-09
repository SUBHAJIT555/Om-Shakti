"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useRef } from "react";

interface TermsModalProps {
  trigger: React.ReactNode;
}

export function TermsModal({ trigger }: TermsModalProps) {
  const scrollContentRef = useRef<HTMLDivElement>(null);

  return (
    <Dialog>
      <DialogTrigger asChild>
        {trigger}
      </DialogTrigger>
      <DialogContent 
        className="flex flex-col gap-0 p-0 h-[85vh] lg:h-[95vh] max-h-screen mx-auto w-11/12 lg:max-w-3xl sm:mx-4 overflow-hidden [&>button:last-child]:top-3 sm:[&>button:last-child]:top-4 [&>button:last-child]:right-3 sm:[&>button:last-child]:right-4 [&>button:last-child]:bg-white/90 [&>button:last-child]:backdrop-blur-sm [&>button:last-child]:hover:bg-white"
        onWheel={(e) => {
          // Prevent scroll from propagating to background
          e.stopPropagation();
        }}
      >
        <DialogHeader className="contents space-y-0 text-left shrink-0">
          <DialogTitle className="border-b border-gray-200 px-6 py-4 text-base font-merriweather font-bold text-gray-900 shrink-0">
            Terms & Conditions
          </DialogTitle>
          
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
            <DialogDescription asChild>
              <div className="p-4 sm:p-6 md:p-8 lg:p-10 xl:p-12">
                <div className="space-y-4 font-lora text-gray-700 [&_strong]:font-semibold [&_strong]:text-gray-900">
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <p>
                        <strong>1. Acceptance of Terms</strong>
                      </p>
                      <p>
                        By accessing and using Om Shakti&apos;s website and services, you agree to comply with and be bound by these Terms and Conditions. If you do not agree with any part of these terms, please discontinue use of our services immediately.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>2. About Our Services</strong>
                      </p>
                      <p>
                        Om Shakti, led by Pandit Manoj Shastri, provides authentic Vedic puja services including pooja, path, jaap, hawan, and dosh nivaran rituals. Our services are performed strictly according to Vedic traditions and are available for homes, offices, temples, and special occasions in Dubai, UAE.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>3. Service Booking and Payment</strong>
                      </p>
                      <ul className="list-disc pl-6 space-y-1">
                        <li>All service bookings must be confirmed through our official channels (website, phone, or WhatsApp)</li>
                        <li>Payment terms will be discussed and agreed upon at the time of booking</li>
                        <li>Advance payment may be required for certain services</li>
                        <li>All payments should be made through authorized payment methods only</li>
                        <li>Receipts will be provided for all transactions</li>
                      </ul>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>4. Scheduling and Cancellation</strong>
                      </p>
                      <ul className="list-disc pl-6 space-y-1">
                        <li>Service dates and times are subject to availability and mutual agreement</li>
                        <li>We recommend booking at least 3-5 days in advance, especially for special occasions</li>
                        <li>Cancellations must be communicated at least 24 hours before the scheduled service</li>
                        <li>Late cancellations or no-shows may incur charges as per the agreed terms</li>
                        <li>We reserve the right to reschedule services due to unforeseen circumstances, with prior notice</li>
                      </ul>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>5. Service Requirements and Preparation</strong>
                      </p>
                      <ul className="list-disc pl-6 space-y-1">
                        <li>Clients are responsible for providing accurate information regarding the purpose of the puja</li>
                        <li>Required materials (samagri) will be discussed during booking - clients may provide or purchase through us</li>
                        <li>A clean and appropriate space should be prepared for the ritual</li>
                        <li>Clients should inform us of any specific requirements, dietary restrictions, or special requests in advance</li>
                      </ul>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>6. Spiritual and Religious Disclaimer</strong>
                      </p>
                      <p>
                        Our puja services are performed with utmost devotion and adherence to Vedic traditions. However, we do not guarantee specific outcomes, results, or spiritual benefits. The effectiveness of rituals depends on various factors including faith, karma, and divine will. We perform rituals with sincerity and proper vidhi (procedure), but results are subject to individual circumstances and spiritual factors beyond our control.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>7. Limitation of Liability</strong>
                      </p>
                      <p>
                        Om Shakti and Pandit Manoj Shastri shall not be liable for any direct, indirect, incidental, consequential, or spiritual damages arising from the use of our services. We provide services &ldquo;as is&rdquo; with sincere devotion and proper procedures, but we do not warrant specific outcomes or results.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>8. Code of Conduct</strong>
                      </p>
                      <ul className="list-disc pl-6 space-y-1">
                        <li>Clients and attendees must maintain respect and decorum during rituals</li>
                        <li>Photography or video recording may be allowed with prior permission</li>
                        <li>Clients should follow any guidelines provided by Panditji regarding participation</li>
                        <li>Any disruptive behavior will not be tolerated and may result in termination of service</li>
                      </ul>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>9. Privacy and Confidentiality</strong>
                      </p>
                      <p>
                        We respect your privacy and maintain confidentiality regarding personal information shared for puja purposes. Your contact details, intentions (sankalp), and personal matters discussed will be kept private and used only for service delivery.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>10. Intellectual Property</strong>
                      </p>
                      <p>
                        All content on this website, including text, images, and descriptions of services, is the property of Om Shakti. You may not reproduce, distribute, or use our content for commercial purposes without explicit written permission.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>11. Modifications to Terms</strong>
                      </p>
                      <p>
                        Om Shakti reserves the right to modify these terms and conditions at any time. Continued use of our services after changes constitutes acceptance of the updated terms. We recommend reviewing these terms periodically.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>12. Governing Law and Jurisdiction</strong>
                      </p>
                      <p>
                        These terms are governed by the laws of the United Arab Emirates (UAE). Any disputes arising from these terms or our services shall be subject to the exclusive jurisdiction of the courts of Dubai, UAE.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>13. Contact Information</strong>
                      </p>
                      <p>
                        For any questions, concerns, or clarifications regarding these terms or our services, please contact us through our official channels. We are committed to providing transparent and respectful service to all devotees.
                      </p>
                    </div>

                    <div className="space-y-1 pt-4 border-t border-gray-200">
                      <p className="text-sm text-gray-600 italic">
                        <strong>Note:</strong> These terms are subject to change. Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </DialogDescription>
          </div>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}

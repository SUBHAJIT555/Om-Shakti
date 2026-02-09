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

interface PrivacyModalProps {
  trigger: React.ReactNode;
}

export function PrivacyModal({ trigger }: PrivacyModalProps) {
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
            Privacy Policy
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
                        <strong>1. Introduction</strong>
                      </p>
                      <p>
                        Om Shakti (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) is committed to protecting your privacy and maintaining the confidentiality of your personal and spiritual information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our Vedic puja services, website, or contact us.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>2. Information We Collect</strong>
                      </p>
                      <p>We collect the following types of information:</p>
                      <ul className="list-disc pl-6 space-y-1 mt-2">
                        <li><strong>Personal Information:</strong> Name, phone number, email address, residential/office address, and contact preferences</li>
                        <li><strong>Service Information:</strong> Type of puja requested, preferred dates and times, location of service, and special requirements</li>
                        <li><strong>Spiritual Information:</strong> Sankalp (intention/purpose), specific prayers or requests, family details for rituals, and any spiritual concerns you share with us</li>
                        <li><strong>Payment Information:</strong> Transaction details, payment method (processed securely through authorized payment gateways)</li>
                        <li><strong>Communication Records:</strong> Records of conversations, messages, emails, and WhatsApp communications</li>
                        <li><strong>Website Usage:</strong> IP address, browser type, device information, and pages visited (collected through cookies and analytics)</li>
                      </ul>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>3. How We Use Your Information</strong>
                      </p>
                      <p>We use your information for the following purposes:</p>
                      <ul className="list-disc pl-6 space-y-1 mt-2">
                        <li>To provide and schedule Vedic puja services as requested</li>
                        <li>To prepare appropriate rituals based on your sankalp and intentions</li>
                        <li>To communicate with you regarding service bookings, confirmations, and updates</li>
                        <li>To process payments and provide receipts</li>
                        <li>To maintain records of services performed (for your reference and our records)</li>
                        <li>To improve our services and website functionality</li>
                        <li>To comply with legal obligations and UAE regulations</li>
                        <li>To send you service-related information, spiritual guidance, or festival greetings (with your consent)</li>
                      </ul>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>4. Confidentiality of Spiritual Information</strong>
                      </p>
                      <p>
                        We understand the sensitive and personal nature of spiritual information, including your sankalp, prayers, and personal intentions. All spiritual information shared with us is treated with the utmost confidentiality and respect. This information is used solely for the purpose of performing appropriate rituals and is never disclosed to third parties without your explicit consent, except as required by law.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>5. Information Sharing and Disclosure</strong>
                      </p>
                      <p>We do not sell, trade, or rent your personal or spiritual information. We may share your information only in the following circumstances:</p>
                      <ul className="list-disc pl-6 space-y-1 mt-2">
                        <li><strong>Service Providers:</strong> With trusted service providers who assist us in operating our business (payment processors, website hosting) under strict confidentiality agreements</li>
                        <li><strong>Legal Requirements:</strong> When required by UAE law, court order, or government regulations</li>
                        <li><strong>Protection of Rights:</strong> To protect our rights, property, or safety, or that of our clients</li>
                        <li><strong>With Your Consent:</strong> When you explicitly authorize us to share information</li>
                      </ul>
                      <p className="mt-2">
                        <strong>Note:</strong> Spiritual information (sankalp, prayers, intentions) is never shared with third parties except as legally required.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>6. Data Security</strong>
                      </p>
                      <p>
                        We implement appropriate technical and organizational security measures to protect your personal and spiritual information against unauthorized access, alteration, disclosure, or destruction. This includes secure storage of records, encrypted communications, and restricted access to sensitive information. However, no method of transmission over the Internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>7. Data Retention</strong>
                      </p>
                      <p>
                        We retain your personal and service information for as long as necessary to provide our services, maintain records, comply with legal obligations, and resolve disputes. Spiritual information (sankalp, intentions) is retained only as long as necessary for service delivery and may be securely deleted upon your request, subject to legal requirements.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>8. Cookies and Tracking Technologies</strong>
                      </p>
                      <p>
                        Our website uses cookies and similar tracking technologies to enhance your browsing experience, analyze website traffic, and understand user preferences. You can control cookie settings through your browser preferences. However, disabling cookies may affect website functionality.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>9. Your Privacy Rights (UAE)</strong>
                      </p>
                      <p>Under UAE data protection laws, you have the right to:</p>
                      <ul className="list-disc pl-6 space-y-1 mt-2">
                        <li>Access and receive a copy of your personal information</li>
                        <li>Request correction of inaccurate or incomplete information</li>
                        <li>Request deletion of your personal information (subject to legal retention requirements)</li>
                        <li>Object to processing of your information in certain circumstances</li>
                        <li>Request restriction of processing</li>
                        <li>Withdraw consent for data processing (where applicable)</li>
                      </ul>
                      <p className="mt-2">
                        To exercise these rights, please contact us through our official channels.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>10. Third-Party Links</strong>
                      </p>
                      <p>
                        Our website may contain links to third-party websites (social media, payment gateways). We are not responsible for the privacy practices of these external sites. We encourage you to review their privacy policies before providing any information.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>11. Children&apos;s Privacy</strong>
                      </p>
                      <p>
                        Our services are available to all ages, including children, when accompanied by parents or guardians. For pujas involving children, we collect information only with parental consent. We do not knowingly collect personal information from children without appropriate parental authorization.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>12. International Data Transfers</strong>
                      </p>
                      <p>
                        Your information is primarily stored and processed in the United Arab Emirates (UAE). If we need to transfer data outside the UAE, we ensure appropriate safeguards are in place to protect your information in accordance with this Privacy Policy and applicable laws.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>13. Changes to This Privacy Policy</strong>
                      </p>
                      <p>
                        We may update this Privacy Policy from time to time to reflect changes in our practices, services, or legal requirements. We will notify you of significant changes by posting the updated policy on our website and updating the &ldquo;Last Updated&rdquo; date. Your continued use of our services after changes constitutes acceptance of the updated policy.
                      </p>
                    </div>

                    <div className="space-y-1">
                      <p>
                        <strong>14. Contact Us</strong>
                      </p>
                      <p>
                        If you have any questions, concerns, or requests regarding this Privacy Policy or how we handle your information, please contact us through:
                      </p>
                      <ul className="list-disc pl-6 space-y-1 mt-2">
                        <li>Our website contact form</li>
                        <li>Phone or WhatsApp (as provided on our website)</li>
                        <li>Email (if provided on our website)</li>
                      </ul>
                      <p className="mt-2">
                        We are committed to addressing your privacy concerns promptly and respectfully.
                      </p>
                    </div>

                    <div className="space-y-1 pt-4 border-t border-gray-200">
                      <p className="text-sm text-gray-600 italic">
                        <strong>Last Updated:</strong> {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                      </p>
                      <p className="text-sm text-gray-600 italic mt-1">
                        Om Shakti respects your privacy and maintains strict confidentiality of all personal and spiritual information shared with us.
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

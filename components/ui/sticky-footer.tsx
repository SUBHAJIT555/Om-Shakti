'use client'
import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { motion, useReducedMotion } from 'motion/react';
// Social Media Icons as SVG Components
export const FacebookIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
        <path d="M7 10v4h3v7h4v-7h3l1 -4h-4v-2a1 1 0 0 1 1 -1h3v-4h-3a5 5 0 0 0 -5 5v2h-3" />
    </svg>
);

export const InstagramIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
        <path d="M4 8a4 4 0 0 1 4 -4h8a4 4 0 0 1 4 4v8a4 4 0 0 1 -4 4h-8a4 4 0 0 1 -4 -4l0 -8" />
        <path d="M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" />
        <path d="M16.5 7.5v.01" />
    </svg>
);

export const WhatsAppIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
        <path d="M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9l-5.05 .9" />
        <path d="M9 10a.5 .5 0 0 0 1 0v-1a.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1" />
    </svg>
);
import { services } from '@/data/services';
import { LetterSwapPingPong } from './LetterSwap';
import { TermsModal } from './TermsModal';
import { PrivacyModal } from './PrivacyModal';

type StickyFooterProps = React.ComponentProps<'footer'>;

const menuLinks = [
    { title: 'Home', href: '/' },
    { title: 'About', href: '#about-us' },
    { title: 'Services', href: '#services' },
    { title: 'Philosophy', href: '#philosophy' },
    { title: 'Testimonials', href: '#testimonials' },
    { title: 'Contact', href: '#contact' },
];

const socialLinks = [
    { title: 'Facebook', href: '#', icon: FacebookIcon },
    { title: 'Instagram', href: '#', icon: InstagramIcon },
    { title: 'WhatsApp', href: '#', icon: WhatsAppIcon },
];

export function StickyFooter({ className, ...props }: StickyFooterProps) {
    // Split services for responsive layout
    const servicesPerColumn = Math.ceil(services.length / 3);
    const servicesCol1 = services.slice(0, servicesPerColumn);
    const servicesCol2 = services.slice(servicesPerColumn, servicesPerColumn * 2);
    const servicesCol3 = services.slice(servicesPerColumn * 2);
    // Combined col2+col3 for lg breakpoint (1024px-1279px)
    const servicesCol2Combined = [...servicesCol2, ...servicesCol3];

    return (
        <footer
            className={cn('relative h-[720px] bg-black w-full', className)}
            style={{ clipPath: 'polygon(0% 0, 100% 0%, 100% 100%, 0 100%)' }}
            {...props}
        >
            {/* Ember Glow Background - Reduced intensity */}
            <div
                className="absolute inset-0 z-0"
                style={{
                    backgroundImage: `
                                    radial-gradient(circle at 50% 100%, rgba(255, 69, 0, 0.4) 0%, transparent 60%),
                                    radial-gradient(circle at 50% 100%, rgba(255, 140, 0, 0.25) 0%, transparent 70%),
                                    radial-gradient(circle at 50% 100%, rgba(255, 215, 0, 0.2) 0%, transparent 80%)
                                `,
                }}
            />
            <div className="fixed bottom-0 h-[720px] w-full">
                <div className="sticky top-[calc(100vh-720px)] h-full overflow-y-auto">

                    <div className="relative flex size-full flex-col justify-between gap-5 border-t">


                        {/* Content */}
                        <div className="relative z-10 px-4 py-12 md:px-8 lg:px-12 xl:px-16">
                            <div className="mx-auto max-w-7xl">
                                {/* Main Footer Content */}
                                <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-12 xl:gap-20">
                                    {/* Left Section - Menu */}
                                    <AnimatedContainer delay={0.1}>
                                        <div className="space-y-8">
                                            <div>
                                                <h3 className="text-base md:text-lg font-bold uppercase tracking-wider text-white mb-6 font-lora drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
                                                    Menu
                                                </h3>
                                                <ul className="space-y-3">
                                                    {menuLinks.map((link) => (
                                                        <li key={link.href}>
                                                            <Link
                                                                href={link.href}
                                                                className="relative inline-block text-gray-200 hover:text-white transition-colors duration-200 font-lora text-base drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)] after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-px after:bg-white after:origin-center after:scale-x-0 after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100"
                                                            >
                                                                <LetterSwapPingPong
                                                                    label={link.title}
                                                                    reverse={true}
                                                                    className="inline-block"
                                                                />
                                                            </Link>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>

                                            {/* Social Media */}
                                            <div className="pt-4">
                                                <h3 className="text-base md:text-lg font-bold uppercase tracking-wider text-white mb-4 font-lora drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
                                                    Social Media
                                                </h3>
                                                <div className="flex gap-3">
                                                    {socialLinks.map((link) => {
                                                        const IconComponent = link.icon;
                                                        return (
                                                            <a
                                                                key={link.title}
                                                                href={link.href}
                                                                className="text-gray-200 hover:text-white transition-colors duration-200 drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]"
                                                                aria-label={link.title}
                                                            >
                                                                <IconComponent className="h-5 w-5" />
                                                            </a>
                                                        );
                                                    })}
                                                </div>
                                            </div>
                                        </div>
                                    </AnimatedContainer>

                                    {/* Right Section - Services - Hidden on mobile/tablet */}
                                    <AnimatedContainer delay={0.2} className="hidden lg:block">
                                        <div>
                                            <h3 className="text-base md:text-lg font-bold uppercase tracking-wider text-white mb-6 font-lora drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
                                                Services
                                            </h3>

                                            {/* Services grid - 2 columns at lg (1024px), 3 columns at xl (1280px) */}
                                            <div className="grid grid-cols-2 xl:grid-cols-3 gap-x-6 lg:gap-x-8 xl:gap-x-10 gap-y-2">
                                                {/* Column 1 - Always visible */}
                                                <ul className="space-y-2">
                                                    {servicesCol1.map((service) => (
                                                        <li key={service.id}>
                                                            <Link
                                                                href={`/services#service-${service.id}`}
                                                                className="relative inline-block text-gray-200 hover:text-white transition-colors duration-200 font-lora text-sm lg:text-xs xl:text-sm whitespace-nowrap drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)] after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-px after:bg-white after:origin-center after:scale-x-0 after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100"
                                                            >
                                                                <LetterSwapPingPong
                                                                    label={service.title}
                                                                    reverse={true}
                                                                    className="inline-block"
                                                                />
                                                            </Link>
                                                        </li>
                                                    ))}
                                                </ul>

                                                {/* Column 2 - Combined col2+col3 at lg, separate col2 at xl */}
                                                {/* lg breakpoint: Show combined col2+col3 */}
                                                <ul className="space-y-2 xl:hidden">
                                                    {servicesCol2Combined.map((service) => (
                                                        <li key={service.id}>
                                                            <Link
                                                                href={`/services#service-${service.id}`}
                                                                className="relative inline-block text-gray-200 hover:text-white transition-colors duration-200 font-lora text-sm lg:text-xs whitespace-nowrap drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)] after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-px after:bg-white after:origin-center after:scale-x-0 after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100"
                                                            >
                                                                <LetterSwapPingPong
                                                                    label={service.title}
                                                                    reverse={true}
                                                                    className="inline-block"
                                                                />
                                                            </Link>
                                                        </li>
                                                    ))}
                                                </ul>
                                                {/* xl breakpoint: Show only col2 */}
                                                <ul className="hidden xl:block space-y-2">
                                                    {servicesCol2.map((service) => (
                                                        <li key={service.id}>
                                                            <Link
                                                                href={`/services#service-${service.id}`}
                                                                className="relative inline-block text-gray-200 hover:text-white transition-colors duration-200 font-lora text-sm whitespace-nowrap drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)] after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-px after:bg-white after:origin-center after:scale-x-0 after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100"
                                                            >
                                                                <LetterSwapPingPong
                                                                    label={service.title}
                                                                    reverse={true}
                                                                    className="inline-block"
                                                                />
                                                            </Link>
                                                        </li>
                                                    ))}
                                                </ul>

                                                {/* Column 3 - Only visible at xl (1280px+) */}
                                                <ul className="hidden xl:block space-y-2">
                                                    {servicesCol3.map((service) => (
                                                        <li key={service.id}>
                                                            <Link
                                                                href={`/services#service-${service.id}`}
                                                                className="relative inline-block text-gray-200 hover:text-white transition-colors duration-200 font-lora text-sm whitespace-nowrap drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)] after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-px after:bg-white after:origin-center after:scale-x-0 after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100"
                                                            >
                                                                <LetterSwapPingPong
                                                                    label={service.title}
                                                                    reverse={true}
                                                                    className="inline-block"
                                                                />
                                                            </Link>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                    </AnimatedContainer>
                                </div>

                                {/* Bottom Section - Copyright */}
                                <AnimatedContainer delay={0.3}>
                                    <div className="mt-16 pt-8 border-t border-neutral-400">
                                        <div className="flex flex-col items-center gap-4 text-sm text-gray-300 md:flex-row md:justify-between">
                                            <div className="font-lora drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)] flex items-center flex-wrap justify-center md:justify-start gap-x-1 gap-y-0 leading-relaxed">
                                                <span className="whitespace-nowrap">© {new Date().getFullYear()} Om Shakti. All rights reserved.</span>
                                                <span className="whitespace-nowrap">Made with</span>
                                                <span className="inline-flex items-center mx-0.5 shrink-0" aria-label="love" title="love">
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="icon icon-tabler icons-tabler-filled icon-tabler-heart" style={{ display: "inline-block", verticalAlign: "middle" }}>
                                                        <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                                                        <path d="M6.979 3.074a6 6 0 0 1 4.988 1.425l.037 .033l.034 -.03a6 6 0 0 1 4.733 -1.44l.246 .036a6 6 0 0 1 3.364 10.008l-.18 .185l-.048 .041l-7.45 7.379a1 1 0 0 1 -1.313 .082l-.094 -.082l-7.493 -7.422a6 6 0 0 1 3.176 -10.215z" />
                                                    </svg>
                                                </span>
                                                <span className="whitespace-nowrap">By:</span>
                                                <a 
                                                    href="https://codecobble.com" 
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="relative inline-block hover:text-white transition-colors drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)] after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-px after:bg-white after:origin-center after:scale-x-0 after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100 cursor-pointer whitespace-nowrap"
                                                >
                                                    <LetterSwapPingPong
                                                        label="CodeCobble"
                                                        reverse={true}
                                                        className="inline-block"
                                                    />
                                                </a>
                                            </div>
                                            <div className="flex gap-4 sm:gap-6 font-lora justify-center md:justify-end">
                                                <PrivacyModal
                                                    trigger={
                                                        <button className="relative inline-block hover:text-white transition-colors drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)] after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-px after:bg-white after:origin-center after:scale-x-0 after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100 cursor-pointer">
                                                            <LetterSwapPingPong
                                                                label="Privacy Policy"
                                                                reverse={true}
                                                                className="inline-block"
                                                            />
                                                        </button>
                                                    }
                                                />
                                                <TermsModal
                                                    trigger={
                                                        <button className="relative inline-block hover:text-white transition-colors drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)] after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-px after:bg-white after:origin-center after:scale-x-0 after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100 cursor-pointer">
                                                            <LetterSwapPingPong
                                                                label="Terms & Conditions"
                                                                reverse={true}
                                                                className="inline-block"
                                                            />
                                                        </button>
                                                    }
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </AnimatedContainer>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}

type AnimatedContainerProps = React.ComponentProps<typeof motion.div> & {
    children?: React.ReactNode;
    delay?: number;
};

function AnimatedContainer({
    delay = 0.1,
    children,
    ...props
}: AnimatedContainerProps) {
    const shouldReduceMotion = useReducedMotion();

    if (shouldReduceMotion) {
        return <div {...(props as React.DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement>)}>{children}</div>;
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay, duration: 0.6 }}
            {...props}
        >
            {children}
        </motion.div>
    );
}

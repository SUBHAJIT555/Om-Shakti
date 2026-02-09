'use client'

import React, { useState } from 'react';
import { motion } from "framer-motion";
import Image from 'next/image';

// --- Types ---
interface Testimonial {
  text: string;
  image: string;
  name: string;
  role: string;
}

// --- Data ---
const testimonials: Testimonial[] = [
  {
    text: "Pandit Manoj Shastri performed Ganesh Pooja at our new office. The ceremony was conducted with utmost devotion and authenticity. We felt blessed and our business has been flourishing since.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150",
    name: "Priya Sharma",
    role: "Business Owner",
  },
  {
    text: "The Laxmi Pooja performed at our home brought immense peace and positivity. Panditji explained every ritual beautifully, making us understand the significance. Highly recommended!",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150&h=150",
    name: "Rajesh Kumar",
    role: "Home Owner",
  },
  {
    text: "We had Satyanarayan Katha performed for our family. The entire ceremony was conducted as per Vedic traditions. Pandit Manoj Shastri's knowledge and devotion are truly remarkable.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150&h=150",
    name: "Anita Patel",
    role: "Homemaker",
  },
  {
    text: "Om Shakti performed a beautiful Hawan ceremony at our temple. The mantras, the fire, everything was perfect. The spiritual energy was palpable throughout the ceremony.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150",
    name: "Vikram Singh",
    role: "Temple Trustee",
  },
  {
    text: "The Griha Pravesh Pooja was conducted with such precision and devotion. Panditji ensured every ritual was performed correctly. Our new home feels truly blessed.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150",
    name: "Meera Nair",
    role: "Home Owner",
  },
  {
    text: "We booked Navgrah Shanti Pooja and the results were amazing. The negative energies were cleared and we felt a sense of peace. Pandit Manoj Shastri is truly knowledgeable.",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=150&h=150",
    name: "Sunita Reddy",
    role: "Family Member",
  },
  {
    text: "The Rudrabhishek performed was absolutely divine. The chanting, the rituals, everything was authentic and powerful. We felt connected to the divine energy.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150",
    name: "Amit Verma",
    role: "Devotee",
  },
  {
    text: "Panditji performed our wedding ceremonies with such grace and authenticity. Every ritual was explained and performed perfectly. It made our special day even more meaningful.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150",
    name: "Kavita & Rohan",
    role: "Newlyweds",
  },
  {
    text: "The Maha Mrityunjaya Jaap performed for my father's health was powerful. The positive energy was incredible. Thank you Om Shakti for bringing peace to our family.",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150&h=150",
    name: "Deepak Joshi",
    role: "Son",
  },
];

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

// --- Sub-Components ---
const TestimonialsColumn = (props: {
  className?: string;
  testimonials: Testimonial[];
  duration?: number;
  columnId: string;
  isPaused: boolean;
  hoveredCardId: string | null;
  onCardHover: (cardId: string | null) => void;
}) => {
  return (
    <div className={props.className}>
      <motion.ul
        animate={props.isPaused ? false : { translateY: "-50%" }}
        transition={{
          duration: props.duration || 10,
          repeat: props.isPaused ? 0 : Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="flex flex-col gap-6 pb-6 bg-transparent transition-colors duration-300 list-none m-0 p-0"
      >
        {[
          ...new Array(2).fill(0).map((_, index) => (
            <React.Fragment key={index}>
              {props.testimonials.map(({ text, image, name, role }, i) => {
                const cardId = `${props.columnId}-${i}`;
                const isHovered = props.hoveredCardId === cardId;
                const isBlurred = props.hoveredCardId !== null && !isHovered;
                
                return (
                <motion.li 
                  key={`${index}-${i}`}
                  aria-hidden={index === 1 ? "true" : "false"}
                  tabIndex={index === 1 ? -1 : 0}
                  onMouseEnter={() => props.onCardHover(cardId)}
                  onMouseLeave={() => props.onCardHover(null)}
                  whileHover={{ 

                    
                    transition: { type: "spring", stiffness: 400, damping: 17 }
                  }}
                  whileFocus={{ 
                    scale: 1.03,
                    y: -8,
                    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.12), 0 10px 10px -5px rgba(0, 0, 0, 0.04), 0 0 0 1px rgba(0, 0, 0, 0.05)",
                    transition: { type: "spring", stiffness: 400, damping: 17 }
                  }}
                  className={`relative p-10 rounded-3xl border border-neutral-200 shadow-lg shadow-black/5 max-w-xs w-full bg-white transition-all duration-300 cursor-default select-none group ring ring-offset-4 ring-neutral-300 overflow-hidden ${
                    isBlurred ? 'blur-sm opacity-100' : 'blur-0 opacity-100'
                  }`} 
                >
                  {/* Dashed Bottom Fade Grid Background */}
                  <div
                    className="absolute inset-0 z-0 rounded-3xl"
                    style={{
                      backgroundImage: `
                        linear-gradient(to right, #e7e5e4 1px, transparent 1px),
                        linear-gradient(to bottom, #e7e5e4 1px, transparent 1px)
                      `,
                      backgroundSize: "10px 10px",
                      backgroundPosition: "0 0, 0 0",
                      maskImage: `
                        repeating-linear-gradient(
                          to right,
                          black 0px,
                          black 3px,
                          transparent 3px,
                          transparent 8px
                        ),
                        repeating-linear-gradient(
                          to bottom,
                          black 0px,
                          black 3px,
                          transparent 3px,
                          transparent 8px
                        ),
                        radial-gradient(ellipse 100% 80% at 50% 100%, #000 50%, transparent 90%)
                      `,
                      WebkitMaskImage: `
                        repeating-linear-gradient(
                          to right,
                          black 0px,
                          black 3px,
                          transparent 3px,
                          transparent 8px
                        ),
                        repeating-linear-gradient(
                          to bottom,
                          black 0px,
                          black 3px,
                          transparent 3px,
                          transparent 8px
                        ),
                        radial-gradient(ellipse 100% 80% at 50% 100%, #000 50%, transparent 90%)
                      `,
                      maskComposite: "intersect",
                      WebkitMaskComposite: "source-in",
                    }}
                  />
                  
                  {/* Content */}
                  <div className="relative z-10">
                    <blockquote className="m-0 p-0">
                      <p className="text-neutral-600 leading-relaxed font-lora font-normal m-0 transition-colors duration-300">
                        {text}
                      </p>
                      <footer className="flex items-center gap-3 mt-6">
                        <Image
                          width={40}
                          height={40}
                          src={image}
                          alt={`Avatar of ${name}`}
                          className="h-10 w-10 rounded-full object-cover ring-2 ring-neutral-100 group-hover:ring-amber-500/30 transition-all duration-300 ease-in-out"
                          unoptimized
                        />
                        <div className="flex flex-col">
                          <cite className="font-merriweather font-semibold not-italic tracking-tight leading-5 text-neutral-900 transition-colors duration-300">
                            {name}
                          </cite>
                          <span className="text-sm leading-5 tracking-tight text-neutral-500 mt-0.5 font-lora transition-colors duration-300">
                            {role}
                          </span>
                        </div>
                      </footer>
                    </blockquote>
                  </div>
                </motion.li>
                );
              })}
            </React.Fragment>
          )),
        ]}
      </motion.ul>
    </div>
  );
};

const TestimonialsSection = () => {
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);

  const handleCardHover = (cardId: string | null) => {
    setHoveredCardId(cardId);
  };

  return (
    <section 
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="w-full relative overflow-visible"
    >
      {/* Content - Scrollable over background */}
      <div className="relative z-10 py-24">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ 
            duration: 1.2, 
            ease: [0.16, 1, 0.3, 1],
            opacity: { duration: 0.8 }
          }}
          className="container px-4 sm:px-6 md:px-8 lg:px-12 mx-auto"
        >
        <div className="flex flex-col text-left sm:text-left ms:text-left lg:text-center justify-start sm:justify-start  md:justify-start lg:justify-center items-start sm:items-start ms:items-start lg:items-center max-w-4xl mx-auto mb-16">
          <div className="flex justify-start sm:justify-start  md:justify-start lg:justify-center">
              <div className="border border-neutral-300 py-1 px-4 rounded-full  font-semibold tracking-wide uppercase text-neutral-600 bg-neutral-100/50 transition-colors font-lora text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl">
              Testimonials
            </div>
          </div>

            <h2 id="testimonials-heading" className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-merriweather font-bold tracking-tight mt-6 text-left sm:text-left ms:text-left lg:text-center text-neutral-900">
            What our devotees say
          </h2>
          <p className="text-left sm:text-left ms:text-left lg:text-center mt-5 text-neutral-500 text-xl sm:text-2xl leading-relaxed font-lora">
            Discover how our authentic Vedic rituals have brought peace, prosperity, and blessings to families across Dubai.
          </p>
        </div>

        <div 
          className="flex justify-center gap-6 mt-10 mask-[linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)] max-h-[740px] overflow-hidden"
          role="region"
          aria-label="Scrolling Testimonials"
        >
          <TestimonialsColumn 
            testimonials={firstColumn} 
            duration={15} 
            columnId="column1"
            isPaused={hoveredCardId !== null}
            hoveredCardId={hoveredCardId}
            onCardHover={handleCardHover}
          />
          <TestimonialsColumn 
            testimonials={secondColumn} 
            className="hidden md:block" 
            duration={19} 
            columnId="column2"
            isPaused={hoveredCardId !== null}
            hoveredCardId={hoveredCardId}
            onCardHover={handleCardHover}
          />
          <TestimonialsColumn 
            testimonials={thirdColumn} 
            className="hidden lg:block" 
            duration={17} 
            columnId="column3"
            isPaused={hoveredCardId !== null}
            hoveredCardId={hoveredCardId}
            onCardHover={handleCardHover}
          />
        </div>
      </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

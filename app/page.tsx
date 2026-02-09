import Hero from '@/components/Hero'
import AboutSection from '@/components/AboutSection'
import PhilosophySection from '@/components/PhilosophySection'
import ApproachSection from '@/components/ApproachSection'
import ServicesSection from '@/components/ServicesSection'
import TestimonialsSection from '@/components/TestimonialsSection'
import ContactSection from '@/components/ContactSection'

export default function Home() {
  return (
    <div>
      <Hero />
      {/* Unified sticky background wrapper for all sections */}
      <div className="relative">
        {/* CSS for responsive radial gradient size */}
        <style dangerouslySetInnerHTML={{
          __html: `
            .unified-bg {
              --gradient-size: 250px;
            }
            @media (min-width: 640px) {
              .unified-bg {
                --gradient-size: 400px;
              }
            }
            @media (min-width: 1024px) {
              .unified-bg {
                --gradient-size: 600px;
              }
            }
          `
        }} />

        {/* Sticky background - Fixed while scrolling */}
        <div
          className="sticky top-0 left-0 right-0 h-screen w-full z-0 pointer-events-none -mb-[100vh] unified-bg"
          style={{
            backgroundImage: `
              linear-gradient(to right, #f0f0f0 1px, transparent 1px),
              linear-gradient(to bottom, #f0f0f0 1px, transparent 1px),
              radial-gradient(circle var(--gradient-size) at 0% 50%, rgba(255, 113, 18, 0.3), transparent),
              radial-gradient(circle var(--gradient-size) at 100% 50%, rgba(255, 113, 18, 0.3), transparent)
            `,

          }}
        />

        {/* Content sections - Scrollable over background */}
        <div className="relative z-10">
          <AboutSection />
          <PhilosophySection />
          <ApproachSection />
          <ServicesSection />
          <TestimonialsSection />
          <ContactSection />
        </div>
      </div>
    </div>
  );
}

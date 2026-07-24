import React from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PositioningSection } from './components/PositioningSection';
import { AboutSection } from './components/AboutSection';
import { SpecialtiesSection } from './components/SpecialtiesSection';
import { TreatmentsSection } from './components/TreatmentsSection';
import { PersonalizedCareSection } from './components/PersonalizedCareSection';
import { MentorshipSection } from './components/MentorshipSection';
import { DifferentialsSection } from './components/DifferentialsSection';
import { ImpactQuoteSection } from './components/ImpactQuoteSection';
import { TreatmentQuizSection } from './components/TreatmentQuizModal';
import { GallerySection } from './components/GallerySection';
import { ContactLocationSection } from './components/ContactLocationSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#2C221E] font-sans antialiased selection:bg-[#E2C982]/30">
      {/* Header Navigation */}
      <Header />

      <main>
        {/* Hero Section with Prominent Circular Portrait */}
        <HeroSection />

        {/* Positioning Statement Section */}
        <PositioningSection />

        {/* About Doctor Section */}
        <AboutSection />

        {/* Specialties (Facial, Corporal, Capilar) */}
        <SpecialtiesSection />

        {/* Treatments Catalog & Modals */}
        <TreatmentsSection />

        {/* Personalized Care 3 Pillars */}
        <PersonalizedCareSection />

        {/* Mentorship & Teaching */}
        <MentorshipSection />

        {/* Brand Differentials */}
        <DifferentialsSection />

        {/* Impact Quote Banner */}
        <ImpactQuoteSection />

        {/* Interactive Treatment Guide Quiz */}
        <TreatmentQuizSection />

        {/* Clinic & Ambiance Gallery */}
        <GallerySection />

        {/* Location (Santana SP) & Contact */}
        <ContactLocationSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp Action Button */}
      <FloatingWhatsApp />
    </div>
  );
}

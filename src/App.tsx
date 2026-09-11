import React, { useState } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { QuotesSection } from "./components/QuotesSection";
import { RumahCahayaSection } from "./components/RumahCahayaSection";
import { ThreePillarsSection } from "./components/ThreePillarsSection";
import { FoundingMembersSection } from "./components/FoundingMembersSection";
import { NewsSection } from "./components/NewsSection";
import { HeroNominationForm } from "./components/HeroNominationForm";
import { RecentNominations } from "./components/RecentNominations";
import { AboutLegalSection } from "./components/AboutLegalSection";
import { Footer } from "./components/Footer";

export default function App() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleNominationSuccess = () => {
    setRefreshTrigger((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fafaf8] text-gray-900 font-sans selection:bg-[#163024] selection:text-white">
      {/* Official Navigation Bar */}
      <Navbar />

      {/* Main Landing Page Content */}
      <main className="flex-grow">
        {/* 1. Hero Showcase */}
        <Hero />

        {/* 2. Official Video Quotes */}
        <QuotesSection />

        {/* 3. 3 Pillars of PHSI (Housing, Poverty, Education) */}
        <ThreePillarsSection />

        {/* 4. Rumah Cahaya (Noor House Project) Deep Dive */}
        <RumahCahayaSection />

        {/* 5. Founding Members Structure & Executive Directory */}
        <FoundingMembersSection />

        {/* 6. Official News & Video Documentation (Admin Protected Upload) */}
        <NewsSection />

        {/* 7. Form Nominasi Pahlawan Hilang Indonesia (Secured Form) */}
        <HeroNominationForm onSuccess={handleNominationSuccess} />

        {/* 7. Transparent Recent Hero Nominations Ticker */}
        <RecentNominations refreshTrigger={refreshTrigger} />

        {/* 8. Legal Profile & Deed of Establishment */}
        <AboutLegalSection />
      </main>

      {/* Official Footer with Social Media & Defensive Domains */}
      <Footer />
    </div>
  );
}

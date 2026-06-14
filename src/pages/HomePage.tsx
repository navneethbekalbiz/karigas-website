/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import NewHeroSection from '../components/NewHeroSection';
import BrandsMarquee from '../components/BrandsMarquee';
import HeroSection from '../components/HeroSection';
import MinimalistSection from '../components/MinimalistSection';
import StatsRow from '../components/StatsRow';
import ServicesSection from '../components/ServicesSection';
import PoojaRoomSection from '../components/PoojaRoomSection';
import YoutubeBentoGrid from '../components/YoutubeBentoGrid';
import AwardsSection from '../components/AwardsSection';
import TestimonialAccordion from '../components/TestimonialAccordion';
import FAQSection from '../components/FAQSection';
import FooterContact from '../components/FooterContact';

export default function HomePage() {
  return (
    <>
      <NewHeroSection />
      <BrandsMarquee />
      <HeroSection />
      <MinimalistSection />
      <StatsRow />
      <ServicesSection />
      <PoojaRoomSection />
      <YoutubeBentoGrid />
      <AwardsSection />
      <TestimonialAccordion />
      <FAQSection />
      <FooterContact />
    </>
  );
}

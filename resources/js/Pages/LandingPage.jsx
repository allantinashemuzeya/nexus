import React from 'react';
import GuestLayout from '@/Layouts/GuestLayout';
import HeroSection from '@/Components/Public/HeroSection';
import ProgramsGrid from '@/Components/Public/ProgramsGrid';
import SuccessStories from '@/Components/Public/SuccessStories';
import PricingPlans from '@/Components/Public/PricingPlans';
import FaqAccordion from '@/Components/Public/FaqAccordion';
import PageFooter from '@/Components/Public/PageFooter';

export default function LandingPage({ auth, programs, successStories, pricingPlans, faqs }) {
    return (
        <GuestLayout auth={auth}>
            <HeroSection />
            <ProgramsGrid programs={programs} />
            <SuccessStories successStories={successStories} />
            <PricingPlans pricingPlans={pricingPlans} />
            <FaqAccordion faqs={faqs} />
            <PageFooter />
        </GuestLayout>
    );
}

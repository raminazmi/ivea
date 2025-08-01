// src/Pages/Home.tsx
import React from 'react';
import Hero from '@/Components/LandingPage/Hero';
import FeaturedOffers from '@/Components/LandingPage/FeaturedOffers';
import PreparingForSummer from '@/Components/LandingPage/PreparingForSummer';
import CategoryShowcase from '@/Components/LandingPage/CategoryShowcase';
import ProjectShowcase from '@/Components/LandingPage/ProjectShowcase';
import AppLayout from '@/Components/LandingPage/Layout/AppLayout';
import { PageProps } from '@inertiajs/core';
import ContactUs from '@/Components/LandingPage/ContactUs';
import SectionTitle from '@/Components/SectionTitle';


const Home = () => {
    return (
        <AppLayout>
            <Hero />
            <FeaturedOffers />
            <PreparingForSummer />
            <CategoryShowcase />
            <SectionTitle text="قائمة المشاريع" />
            <ProjectShowcase />
            <ContactUs />
        </AppLayout>
    );
};

export default Home;
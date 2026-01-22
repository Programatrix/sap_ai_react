import { HeroSection } from '../components/Landing/HeroSection.tsx';
import { FeaturesSection } from '../components/Landing/FeaturesSection.tsx';
import { UseCasesSection } from '../components/Landing/UseCasesSection.tsx';
import { CallToAction } from '../components/Landing/CallToAction.tsx';
import { useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext.tsx';
import { useNavigate } from 'react-router-dom';

export const LandingPage = () => {
    const { isAuthenticated } = useAuth();
    const navigate = useNavigate();

    // Auto-redirect if already logged in? 
    // Usually for public landing pages we might want to stay on landing but offer a "Go to App" button.
    // However, if the user explicitly hits root and has session, redirecting is often better UX for apps.
    useEffect(() => {
        if (isAuthenticated) {
            navigate('/app');
        }
    }, [isAuthenticated, navigate]);

    return (
        <div className="flex flex-col">
            <HeroSection />
            <FeaturesSection />
            <UseCasesSection />
            <CallToAction />
        </div>
    );
};

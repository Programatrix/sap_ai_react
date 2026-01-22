import { LandingNav } from '../components/Landing/LandingNav.tsx';
import { LandingFooter } from '../components/Landing/LandingFooter.tsx';
import { Outlet } from 'react-router-dom';

export const LandingLayout = () => {
    return (
        <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-blue-100 selection:text-blue-900">
            <LandingNav />
            <main>
                <Outlet />
            </main>
            <LandingFooter />
        </div>
    );
};

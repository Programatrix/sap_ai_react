import { Link } from 'react-router-dom';
import { Bot, Menu, X } from 'lucide-react';
import { useState } from 'react';

export const LandingNav = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white shadow-sm shadow-blue-200">
                            <Bot size={20} />
                        </div>
                        <span className="font-bold text-xl tracking-tight text-slate-900">Velmind AI</span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-8">
                        <a href="#features" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition">Características</a>
                        <a href="#benefits" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition">Beneficios</a>
                        <a href="#testimonials" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition">Testimonios</a>

                        <div className="flex items-center gap-3 ml-4">
                            <Link to="/login" className="text-sm font-medium text-slate-700 hover:text-blue-600 px-3 py-2 transition">
                                Iniciar Sesión
                            </Link>
                            <Link to="/login" className="text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg shadow-sm shadow-blue-200 transition transform active:scale-95">
                                Probar Gratis
                            </Link>
                        </div>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-white border-b border-slate-100 animate-in slide-in-from-top-2">
                    <div className="px-4 pt-2 pb-6 space-y-2">
                        <a
                            href="#features"
                            className="block px-3 py-2 text-base font-medium text-slate-600 hover:bg-slate-50 rounded-lg"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Características
                        </a>
                        <a
                            href="#benefits"
                            className="block px-3 py-2 text-base font-medium text-slate-600 hover:bg-slate-50 rounded-lg"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Beneficios
                        </a>
                        <div className="pt-4 mt-4 border-t border-slate-100 flex flex-col gap-3">
                            <Link
                                to="/login"
                                className="w-full text-center px-4 py-2 text-slate-700 font-medium border border-slate-200 rounded-lg hover:bg-slate-50"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Iniciar Sesión
                            </Link>
                            <Link
                                to="/login"
                                className="w-full text-center px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 shadow-sm"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Probar Gratis
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};

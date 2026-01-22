import { ArrowRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';

export const HeroSection = () => {
    return (
        <section className="relative pt-20 pb-32 overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
                <div className="absolute top-20 left-10 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl opacity-50 mix-blend-multiply animate-blob"></div>
                <div className="absolute top-20 right-10 w-96 h-96 bg-indigo-400/20 rounded-full blur-3xl opacity-50 mix-blend-multiply animate-blob animation-delay-2000"></div>
                <div className="absolute -bottom-32 left-1/2 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl opacity-50 mix-blend-multiply animate-blob animation-delay-4000"></div>
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-semibold mb-8 animate-fade-in-up">
                    <span className="flex h-2 w-2 rounded-full bg-blue-600"></span>
                    Nueva versión 2.0 disponible
                </div>

                <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 mb-6 drop-shadow-sm animate-fade-in-up animation-delay-100">
                    Habla con tu <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">ERP</span>
                </h1>

                <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-600 mb-10 leading-relaxed animate-fade-in-up animation-delay-200">
                    Conviértete en un experto sin escribir SQL. Velmind AI traduce tus preguntas en consultas complejas para SAP Business One al instante.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up animation-delay-300">
                    <Link
                        to="/login"
                        className="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl shadow-lg shadow-blue-200 hover:bg-blue-700 hover:shadow-blue-300 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2"
                    >
                        Probar Gratis <ArrowRight size={20} />
                    </Link>
                    <button
                        className="w-full sm:w-auto px-8 py-4 bg-white text-slate-700 font-semibold rounded-xl border border-slate-200 shadow-sm hover:bg-slate-50 hover:border-slate-300 transition-all flex items-center justify-center gap-2"
                        onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}
                    >
                        <Play size={20} className="fill-slate-700" /> Ver Demo
                    </button>
                </div>

                {/* Dashboard Screenshot Mockup */}
                <div className="mt-20 relative mx-auto max-w-5xl rounded-2xl bg-slate-900 p-2 shadow-2xl shadow-blue-900/20 ring-1 ring-slate-900/10 animate-fade-in-up animation-delay-400">
                    <div className="rounded-xl overflow-hidden bg-white border border-slate-200">
                        {/* Placeholder for an actual screenshot */}
                        <div className="aspect-[16/9] bg-slate-50 relative flex items-center justify-center group overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-tr from-slate-100 to-slate-50"></div>
                            <div className="relative text-center p-8">
                                <div className="mb-4 inline-flex p-4 rounded-2xl bg-white shadow-lg">
                                    <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center">
                                        <div className="w-10 h-10 rounded-full bg-blue-600 animate-pulse"></div>
                                    </div>
                                </div>
                                <h3 className="text-xl font-bold text-slate-800">Dashboard Interactivo</h3>
                                <p className="text-slate-500">Visualización de datos en tiempo real</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

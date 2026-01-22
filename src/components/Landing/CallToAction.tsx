import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export const CallToAction = () => {
    return (
        <section className="py-24 bg-blue-600 overflow-hidden relative">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl"></div>

            <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
                <h2 className="text-4xl font-bold mb-6">¿Listo para transformar tu operación?</h2>
                <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
                    Únete a las empresas que ya están tomando decisiones más rápidas e inteligentes con Velmind AI.
                </p>

                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <Link
                        to="/login"
                        className="px-8 py-4 bg-white text-blue-600 font-bold rounded-xl shadow-xl hover:bg-blue-50 transition transform hover:-translate-y-1 flex items-center justify-center gap-2"
                    >
                        Comenzar Ahora <ArrowRight size={20} />
                    </Link>
                    <a
                        href="mailto:ventas@velmind.ai"
                        className="px-8 py-4 bg-blue-700 text-white font-semibold rounded-xl border border-blue-500 hover:bg-blue-800 transition flex items-center justify-center"
                    >
                        Contactar Ventas
                    </a>
                </div>

                <p className="mt-8 text-sm text-blue-200">
                    Sin tarjeta de crédito requerida para demo • Setup en 5 minutos
                </p>
            </div>
        </section>
    );
};

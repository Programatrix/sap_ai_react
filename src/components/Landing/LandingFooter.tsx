import { Bot, Github, Twitter, Linkedin } from 'lucide-react';

export const LandingFooter = () => {
    return (
        <footer className="bg-slate-50 border-t border-slate-200 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
                                <Bot size={20} />
                            </div>
                            <span className="font-bold text-xl text-slate-900">Velmind AI</span>
                        </div>
                        <p className="text-slate-500 text-sm leading-relaxed mb-6">
                            Tu asistente inteligente para SAP Business One. Convierte preguntas en insights instantáneos.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="text-slate-400 hover:text-blue-600 transition"><Twitter size={20} /></a>
                            <a href="#" className="text-slate-400 hover:text-blue-600 transition"><Github size={20} /></a>
                            <a href="#" className="text-slate-400 hover:text-blue-600 transition"><Linkedin size={20} /></a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-semibold text-slate-900 mb-4">Producto</h4>
                        <ul className="space-y-3 text-sm text-slate-600">
                            <li><a href="#features" className="hover:text-blue-600 transition">Características</a></li>
                            <li><a href="#security" className="hover:text-blue-600 transition">Seguridad</a></li>
                            <li><a href="#pricing" className="hover:text-blue-600 transition">Precios</a></li>
                            <li><a href="#roadmap" className="hover:text-blue-600 transition">Roadmap</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-slate-900 mb-4">Recursos</h4>
                        <ul className="space-y-3 text-sm text-slate-600">
                            <li><a href="#" className="hover:text-blue-600 transition">Documentación</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition">API Reference</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition">Blog</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition">Comunidad</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-slate-900 mb-4">Legal</h4>
                        <ul className="space-y-3 text-sm text-slate-600">
                            <li><a href="#" className="hover:text-blue-600 transition">Privacidad</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition">Términos</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition">Cookies</a></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-slate-400 text-sm">
                        © {new Date().getFullYear()} Velmind AI. Todos los derechos reservados.
                    </p>
                    <div className="flex gap-6 text-sm text-slate-500">
                        <span>Hecho con ❤️ para SAP B1</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

import { Zap, Brain, History, ShieldCheck } from 'lucide-react';

const features = [
    {
        icon: <Zap className="w-6 h-6 text-amber-500" />,
        title: "Respuestas en segundos",
        description: "Olvídate de esperar por reportes. Consulta y obtén resultados al instante, acelerando la toma de decisiones."
    },
    {
        icon: <Brain className="w-6 h-6 text-purple-500" />,
        title: "IA entrenada en SAP B1",
        description: "Modelo especializado que entiende tus estructuras de tablas (OINV, OCRD...), datos y lógica de negocio específica."
    },
    {
        icon: <History className="w-6 h-6 text-blue-500" />,
        title: "Historial y reutilización",
        description: "Accede a tus consultas anteriores. Edita, refina y vuelve a ejecutar sin perder el contexto de tu trabajo."
    },
    {
        icon: <ShieldCheck className="w-6 h-6 text-emerald-500" />,
        title: "Seguridad empresarial",
        description: "Integración segura 'Read-Only' por defecto. Tus datos sensibles nunca salen de tu entorno seguro."
    }
];

export const FeaturesSection = () => {
    return (
        <section id="features" className="py-24 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold text-slate-900 mb-4">Todo lo que necesitas para dominar tus datos</h2>
                    <p className="text-lg text-slate-600">
                        Una plataforma diseñada para eliminar la fricción entre tus preguntas y las respuestas que tu ERP esconde.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, idx) => (
                        <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition duration-300">
                            <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center mb-6">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold text-slate-800 mb-3">{feature.title}</h3>
                            <p className="text-slate-600 leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

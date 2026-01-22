import { Search } from 'lucide-react';

const useCases = [
    {
        query: "Ventas por vendedor en Q4 2025",
        result: "Reporte generado: Top 3 vendedores superaron cuota."
    },
    {
        query: "¿Qué clientes no han comprado en 6 meses?",
        result: "Lista de 15 clientes inactivos con contacto principal."
    },
    {
        query: "Stock actual de artículos 'Bomba Hidráulica'",
        result: "Stock: 45 unidades en Almacén Principal."
    }
];

export const UseCasesSection = () => {
    return (
        <section id="demo" className="py-24 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-semibold mb-6">
                            Casos de Uso
                        </div>
                        <h2 className="text-4xl font-bold text-slate-900 mb-6">
                            Pregunta con naturalidad,<br />
                            <span className="text-indigo-600">obtén precisión técnica.</span>
                        </h2>
                        <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                            No necesitas saber nombres de tablas como <code className="bg-slate-100 px-1 py-0.5 rounded text-sm font-mono text-slate-700">OINV</code> o <code className="bg-slate-100 px-1 py-0.5 rounded text-sm font-mono text-slate-700">RDR1</code>.
                            Simplemente pregunta como si hablaras con un colega experto.
                        </p>

                        <div className="space-y-4">
                            {useCases.map((useCase, idx) => (
                                <div key={idx} className="flex gap-4 p-4 rounded-xl hover:bg-slate-50 transition border border-transparent hover:border-slate-100">
                                    <div className="flex-shrink-0 mt-1">
                                        <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                                            <Search size={16} />
                                        </div>
                                    </div>
                                    <div>
                                        <p className="font-semibold text-slate-800 mb-1">"{useCase.query}"</p>
                                        <p className="text-sm text-slate-500">{useCase.result}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-3xl transform rotate-3 opacity-20 blur-2xl"></div>
                        <div className="relative bg-slate-900 rounded-2xl shadow-2xl p-6 border border-slate-800">
                            {/* Terminal / Chat Interface Replica */}
                            <div className="flex items-center gap-2 mb-4 border-b border-slate-800 pb-4">
                                <div className="flex gap-1.5">
                                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                </div>
                                <span className="text-xs text-slate-400 font-mono ml-2">velmind-ai — chat</span>
                            </div>

                            <div className="space-y-6 font-mono text-sm max-h-[400px] overflow-hidden">
                                <div className="flex gap-4">
                                    <div className="w-8 h-8 rounded bg-indigo-600 flex items-center justify-center text-white shrink-0">U</div>
                                    <div className="text-slate-300 pt-1">
                                        Dame el top 5 artículos más vendidos en 2024 por ingreso total.
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center text-white shrink-0">AI</div>
                                    <div className="flex-1 space-y-3">
                                        <p className="text-slate-300 pt-1">Aquí tienes los 5 artículos con mayores ingresos en 2024:</p>

                                        <div className="bg-slate-800/50 rounded-lg p-3 border border-slate-700">
                                            <div className="grid grid-cols-3 gap-4 text-xs text-slate-500 mb-2 border-b border-slate-700 pb-2">
                                                <div>Artículo</div>
                                                <div className="text-right">Cantidad</div>
                                                <div className="text-right">Total</div>
                                            </div>
                                            <div className="space-y-2 text-xs text-slate-300">
                                                <div className="grid grid-cols-3 gap-4">
                                                    <div className="truncate">Imp. Láser Pro</div>
                                                    <div className="text-right">145</div>
                                                    <div className="text-right text-emerald-400">$45,200</div>
                                                </div>
                                                <div className="grid grid-cols-3 gap-4">
                                                    <div className="truncate">Servidor Rack 2U</div>
                                                    <div className="text-right">28</div>
                                                    <div className="text-right text-emerald-400">$38,900</div>
                                                </div>
                                                <div className="grid grid-cols-3 gap-4">
                                                    <div className="truncate">Licencia SAP B1</div>
                                                    <div className="text-right">12</div>
                                                    <div className="text-right text-emerald-400">$32,400</div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex gap-2 text-xs">
                                            <span className="px-2 py-1 bg-slate-800 rounded text-blue-400">SQL Generado</span>
                                            <span className="px-2 py-1 bg-slate-800 rounded text-slate-400">0.45s</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

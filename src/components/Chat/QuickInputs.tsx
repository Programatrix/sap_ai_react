import { Zap, BarChart3, TrendingUp, AlertTriangle, RefreshCw } from 'lucide-react';

interface QuickInputsProps {
    onSend: (text: string) => void;
}

export const QuickInputs = ({ onSend }: QuickInputsProps) => {
    return (
        <div className="mt-4 border-t border-slate-100 pt-6 pb-4 px-3">
            <h3 className="text-slate-500 text-[0.8rem] font-semibold mb-5 uppercase tracking-wider">
                Sugerencias
            </h3>

            <div className="space-y-6 text-sm">
                <div>
                    <p className="text-blue-600/80 text-xs font-semibold mb-2 tracking-wide uppercase">
                        Favoritos
                    </p>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs pl-1">
                        <button onClick={() => onSend("Ventas del mes")} className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 hover:bg-white border border-slate-200 hover:border-blue-300 rounded-full transition-colors text-slate-700">
                            <Zap size={12} className="text-amber-500" /> Ventas del mes
                        </button>
                        <button onClick={() => onSend("Pedidos pendientes")} className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 hover:bg-white border border-slate-200 hover:border-blue-300 rounded-full transition-colors text-slate-700">
                            <Zap size={12} className="text-amber-500" /> Pedidos pendientes
                        </button>
                    </div>
                </div>

                <div>
                    <p className="text-blue-600/80 text-xs font-semibold mb-2 tracking-wide uppercase">
                        Inventario
                    </p>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs pl-1">
                        <button onClick={() => onSend("Stock crítico")} className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 hover:bg-white border border-slate-200 hover:border-blue-300 rounded-full transition-colors text-slate-700">
                            <AlertTriangle size={12} className="text-red-500" /> Stock crítico
                        </button>
                        <button onClick={() => onSend("Reposición")} className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 hover:bg-white border border-slate-200 hover:border-blue-300 rounded-full transition-colors text-slate-700">
                            <RefreshCw size={12} className="text-blue-500" /> Reposición
                        </button>
                    </div>
                </div>

                <div>
                    <p className="text-blue-600/80 text-xs font-semibold mb-2 tracking-wide uppercase">
                        Finanzas
                    </p>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs pl-1">
                        <button onClick={() => onSend("Balance mensual")} className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 hover:bg-white border border-slate-200 hover:border-blue-300 rounded-full transition-colors text-slate-700">
                            <BarChart3 size={12} className="text-emerald-500" /> Balance mensual
                        </button>
                        <button onClick={() => onSend("Comparativa anual")} className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 hover:bg-white border border-slate-200 hover:border-blue-300 rounded-full transition-colors text-slate-700">
                            <TrendingUp size={12} className="text-indigo-500" /> Comparativa anual
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

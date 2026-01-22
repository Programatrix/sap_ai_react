import type { DashboardCardModel } from '../../../services/api/dashboard';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import clsx from 'clsx';

interface ComparativeWidgetProps {
    card: DashboardCardModel;
}

export const ComparativeWidget = ({ card }: ComparativeWidgetProps) => {
    const variation = card.variation || 0;
    const isPositive = variation > 0;
    const isNeutral = variation === 0;

    return (
        <div className="flex flex-col h-full justify-between">
            <div>
                <h3 className="text-sm font-medium text-slate-500">{card.title}</h3>
                <div className="mt-2 text-3xl font-bold text-slate-900">{card.value}</div>
            </div>

            <div className="flex items-center gap-3 mt-4">
                <div className={clsx(
                    "flex items-center gap-1 text-sm font-medium px-2 py-1 rounded-full",
                    isPositive ? "bg-emerald-50 text-emerald-700" :
                        isNeutral ? "bg-slate-50 text-slate-600" : "bg-red-50 text-red-700"
                )}>
                    {isPositive ? <TrendingUp size={14} /> :
                        isNeutral ? <Minus size={14} /> : <TrendingDown size={14} />}
                    {Math.abs(variation)}%
                </div>
                <span className="text-xs text-slate-400">vs mes anterior</span>
            </div>
        </div>
    );
};

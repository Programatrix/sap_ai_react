import type { DashboardCardModel } from '../../../services/api/dashboard';
import { DollarSign, ShoppingCart, Users, Activity } from 'lucide-react';

interface MetricWidgetProps {
    card: DashboardCardModel;
}

const getIcon = (iconName?: string) => {
    switch (iconName) {
        case 'DollarSign': return <DollarSign className="w-6 h-6 text-emerald-500" />;
        case 'ShoppingCart': return <ShoppingCart className="w-6 h-6 text-blue-500" />;
        case 'Users': return <Users className="w-6 h-6 text-purple-500" />;
        default: return <Activity className="w-6 h-6 text-slate-400" />;
    }
};

export const MetricWidget = ({ card }: MetricWidgetProps) => {
    return (
        <div className="flex flex-col h-full justify-between">
            <div className="flex justify-between items-start">
                <div>
                    <h3 className="text-sm font-medium text-slate-500">{card.title}</h3>
                    <div className="mt-1 text-2xl font-bold text-slate-900">{card.value}</div>
                </div>
                {card.typeIcon && (
                    <div className="p-2 bg-slate-50 rounded-lg">
                        {getIcon(card.typeIcon)}
                    </div>
                )}
            </div>
            {card.description && (
                <div className="mt-4 text-xs text-slate-400">
                    {card.description}
                </div>
            )}
        </div>
    );
};

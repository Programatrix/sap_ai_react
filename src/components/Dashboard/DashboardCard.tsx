import { type DashboardCardModel, DashboardCardType } from '../../services/api/dashboard';
import { MetricWidget } from './Widgets/MetricWidget';
import { ComparativeWidget } from './Widgets/ComparativeWidget';
import { MiniChartWidget } from './Widgets/MiniChartWidget';
import clsx from 'clsx';
import { RefreshCw } from 'lucide-react';

interface DashboardCardProps {
    card: DashboardCardModel;
    onRefresh?: (id: string) => void;
}

export const DashboardCard = ({ card, onRefresh }: DashboardCardProps) => {
    const renderWidget = () => {
        switch (card.cardType) {
            case DashboardCardType.ValueOnly:
                return <MetricWidget card={card} />;
            case DashboardCardType.Comparative:
                return <ComparativeWidget card={card} />;
            case DashboardCardType.MiniChart:
                return <MiniChartWidget card={card} />;
            default:
                return <div className="text-red-500">Tipo desconocido</div>;
        }
    };

    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-5 relative group hover:shadow-md transition-shadow">
            {/* Refresh Action (Visible on hover) */}
            {onRefresh && (
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onRefresh(card.id);
                    }}
                    className={clsx(
                        "absolute top-3 right-3 p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-all opacity-0 group-hover:opacity-100",
                        card.isLoading && "opacity-100 animate-spin text-blue-500"
                    )}
                >
                    <RefreshCw size={14} />
                </button>
            )}

            {renderWidget()}
        </div>
    );
};

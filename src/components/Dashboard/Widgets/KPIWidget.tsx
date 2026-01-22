import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import type { DashboardWidget } from '../../../types/dashboard.ts';

interface KPIWidgetProps {
    widget: DashboardWidget;
}

export const KPIWidget = ({ widget }: KPIWidgetProps) => {
    // Assuming data[0] contains the KPI value and potentially a label or trend
    // Fallback logic if data is empty
    const firstRow = widget.data?.[0] || {};
    const value = firstRow.Value ?? firstRow.value ?? 0;
    const label = firstRow.Label ?? firstRow.label ?? widget.title;
    const trend = firstRow.Trend ?? firstRow.trend ?? 0; // >0 up, <0 down, 0 neutral
    const unit = firstRow.Unit ?? firstRow.unit ?? '';

    const trendColor = trend > 0 ? 'text-emerald-500' : trend < 0 ? 'text-red-500' : 'text-slate-400';
    const trendIcon = trend > 0 ? <TrendingUp size={16} /> : trend < 0 ? <TrendingDown size={16} /> : <Minus size={16} />;

    return (
        <div className="h-full flex flex-col justify-between p-4 bg-white rounded-xl shadow-sm border border-slate-100">
            <div className="text-slate-500 text-sm font-medium uppercase tracking-wide truncate">
                {label}
            </div>

            <div className="flex items-end gap-2 mt-2">
                <div className="text-3xl font-bold text-slate-800">
                    {value}
                </div>
                {unit && (
                    <div className="text-sm font-semibold text-slate-400 mb-1.5">
                        {unit}
                    </div>
                )}
            </div>

            {trend !== 0 && (
                <div className={`flex items-center gap-1 text-xs font-semibold mt-2 ${trendColor}`}>
                    {trendIcon}
                    <span>{Math.abs(trend)}% vs last month</span>
                </div>
            )}
        </div>
    );
};

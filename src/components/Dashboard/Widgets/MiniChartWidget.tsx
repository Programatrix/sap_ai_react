import type { DashboardCardModel } from '../../../services/api/dashboard';
import { ResponsiveContainer, AreaChart, Area, Tooltip } from 'recharts';

interface MiniChartWidgetProps {
    card: DashboardCardModel;
}

export const MiniChartWidget = ({ card }: MiniChartWidgetProps) => {
    const data = card.chartData?.map((val, idx) => ({ i: idx, val })) || [];
    const isPositive = (card.variation || 0) >= 0;

    return (
        <div className="flex flex-col h-full">
            <div className="flex justify-between items-end mb-2">
                <div>
                    <h3 className="text-sm font-medium text-slate-500">{card.title}</h3>
                    <div className="text-xl font-bold text-slate-900">{card.value}</div>
                </div>
                {card.variation !== undefined && (
                    <div className={`text-xs font-medium ${isPositive ? 'text-emerald-600' : 'text-red-600'}`}>
                        {isPositive ? '+' : ''}{card.variation}%
                    </div>
                )}
            </div>

            <div className="flex-1 min-h-[60px] -mx-2">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id={`colorGradient-${card.id}`} x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor={isPositive ? "#10b981" : "#ef4444"} stopOpacity={0.1} />
                                <stop offset="95%" stopColor={isPositive ? "#10b981" : "#ef4444"} stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <Tooltip content={<></>} cursor={{ stroke: '#94a3b8', strokeWidth: 1 }} />
                        <Area
                            type="monotone"
                            dataKey="val"
                            stroke={isPositive ? "#10b981" : "#ef4444"}
                            strokeWidth={2}
                            fill={`url(#colorGradient-${card.id})`}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

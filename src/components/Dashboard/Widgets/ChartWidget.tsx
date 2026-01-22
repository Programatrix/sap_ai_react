import type { DashboardWidget } from '../../../types/dashboard.ts';
import { ResultChart } from '../../Chat/ResultChart.tsx';

interface ChartWidgetProps {
    widget: DashboardWidget;
}

export const ChartWidget = ({ widget }: ChartWidgetProps) => {
    return (
        <div className="h-full w-full bg-white rounded-xl shadow-sm border border-slate-100 p-2 flex flex-col">
            <div className="px-2 pt-2 mb-2">
                <h4 className="text-sm font-semibold text-slate-600">{widget.title}</h4>
            </div>
            <div className="flex-1 min-h-0">
                <ResultChart
                    data={widget.data}
                    initialType={widget.chartType || 'bar'}
                    title="" /* Title handled by widget header */
                />
            </div>
        </div>
    );
};

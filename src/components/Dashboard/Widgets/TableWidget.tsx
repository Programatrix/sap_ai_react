import type { DashboardWidget } from '../../../types/dashboard.ts';
import { ResultGrid } from '../../Chat/ResultGrid.tsx';

interface TableWidgetProps {
    widget: DashboardWidget;
}

export const TableWidget = ({ widget }: TableWidgetProps) => {
    return (
        <div className="h-full w-full bg-white rounded-xl shadow-sm border border-slate-100 p-2 flex flex-col">
            <div className="px-2 pt-2 mb-2">
                <h4 className="text-sm font-semibold text-slate-600">{widget.title}</h4>
            </div>
            <div className="flex-1 min-h-0 overflow-hidden">
                <ResultGrid
                    data={widget.data}
                />
            </div>
        </div>
    );
};

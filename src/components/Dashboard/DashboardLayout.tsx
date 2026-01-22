import type { DashboardWidget } from '../../types/dashboard.ts';
import { KPIWidget } from './Widgets/KPIWidget.tsx';
import { ChartWidget } from './Widgets/ChartWidget.tsx';
import { TableWidget } from './Widgets/TableWidget.tsx';
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';

import { ResponsiveGridLayout, useContainerWidth } from 'react-grid-layout';

interface DashboardLayoutProps {
    widgets: DashboardWidget[];
    onLayoutChange?: (layout: any[]) => void;
    isEditable?: boolean;
}

export const DashboardLayout = ({ widgets, onLayoutChange, isEditable = false }: DashboardLayoutProps) => {
    const { width, containerRef, mounted } = useContainerWidth();

    // Transform widgets to layout format
    const generateLayout = () => {
        return widgets.map(w => ({
            i: w.id,
            x: w.layout?.x ?? 0,
            y: w.layout?.y ?? 0,
            w: w.layout?.w ?? 4,
            h: w.layout?.h ?? 4
        }));
    };

    const renderWidget = (widget: DashboardWidget) => {
        switch (widget.type) {
            case 'kpi':
                return <KPIWidget widget={widget} />;
            case 'chart':
                return <ChartWidget widget={widget} />;
            case 'table':
                return <TableWidget widget={widget} />;
            default:
                return <div className="p-4 bg-red-50 text-red-500">Unknown Widget</div>;
        }
    };

    return (
        <div ref={containerRef} className="dashboard-layout mt-4">
            {mounted && (
                <ResponsiveGridLayout
                    className="layout"
                    width={width}
                    layouts={{ lg: generateLayout() }}
                    breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
                    cols={{ lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 }}
                    rowHeight={60}
                    dragConfig={{ enabled: isEditable }}
                    resizeConfig={{ enabled: isEditable }}
                    onLayoutChange={(layout: any) => onLayoutChange && onLayoutChange(layout)}
                    margin={[16, 16]}
                >
                    {widgets.map(widget => (
                        <div key={widget.id} className="relative group">
                            {/* Remove button (visible only in edit mode) */}
                            {isEditable && (
                                <div className="absolute top-2 right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button className="p-1 bg-white shadow rounded-full hover:bg-red-50 text-red-500">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                                    </button>
                                </div>
                            )}
                            {renderWidget(widget)}
                        </div>
                    ))}
                </ResponsiveGridLayout>
            )}
        </div>
    );
};

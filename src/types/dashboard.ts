export type WidgetType = 'chart' | 'table' | 'kpi';

export interface DashboardWidget {
    id: string;
    type: WidgetType;
    title: string;

    // Data & Config
    sql?: string;
    data: any[];
    chartType?: 'bar' | 'line' | 'pie' | 'area';
    mappings?: Record<string, string>;
    xAxis?: string;
    yAxis?: string;

    // Layout (react-grid-layout compatible)
    layout: {
        i: string;
        x: number;
        y: number;
        w: number;
        h: number;
    };
}

export interface WidgetRegistryItem {
    type: WidgetType;
    label: string;
    defaultW: number;
    defaultH: number;
    component: React.ComponentType<{ widget: DashboardWidget }>;
}

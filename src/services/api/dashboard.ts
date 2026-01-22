import { api } from './client.ts';
import type { ServiceResult } from './assistant.ts';
import type { DashboardWidget } from '../../types/dashboard.ts';

export const DashboardCardType = {
    ValueOnly: 0,
    Comparative: 1,
    MiniChart: 2
} as const;

export type DashboardCardType = typeof DashboardCardType[keyof typeof DashboardCardType];
export interface DashboardCardModel {
    id: string;
    title: string;
    value: string;
    variation?: number;
    description?: string;
    typeIcon?: string;
    unit?: string;
    chartData?: any[];
    isLoading?: boolean;
    cardType: any;
}

export const dashboardService = {
    async getWidgets(): Promise<ServiceResult<DashboardWidget[]>> {
        try {
            const response = await api.get<ServiceResult<any[]>>('/dashboard/widgets');
            if (response.data.success && response.data.data) {
                // Map Backend PascalCase to Frontend camelCase/Interface
                const mappedData = response.data.data.map((w: any) => ({
                    id: w.id || w.Id,
                    type: (w.type || w.Type || 'kpi').toLowerCase(),
                    title: w.title || w.Title,
                    sql: w.sql || w.Sql,
                    data: w.data || w.Data || [],
                    chartType: (w.chartType || w.ChartType || 'bar').toLowerCase(),
                    mappings: w.mappings || w.Mappings,
                    xAxis: w.xAxis || w.XAxis,
                    yAxis: w.yAxis || w.YAxis,
                    layout: {
                        i: w.id || w.Id,
                        x: w.x || w.X || 0,
                        y: w.y || w.Y || 0,
                        w: w.type === 'kpi' ? 4 : 6, // Default widths
                        h: w.type === 'kpi' ? 4 : 8  // Default heights
                    }
                }));
                return { success: true, data: mappedData };
            }
            return { success: false, message: response.data.message };
        } catch (error: any) {
            console.error('Error fetching widgets:', error);
            return { success: false, message: error.message || 'Error de conexión' };
        }
    },

    async saveLayout(layouts: any[]): Promise<ServiceResult<boolean>> {
        try {
            // Map back to simplified model for saving
            const updates = layouts.map(l => ({
                Id: l.i,
                X: l.x,
                Y: l.y
            }));
            await api.post('/dashboard/layout', updates);
            return { success: true, data: true };
        } catch (error: any) {
            console.error('Error saving layout:', error);
            return { success: false, message: error.message };
        }
    },

    // Legacy methods kept but potentially unused now
    async getKPIs(): Promise<ServiceResult<any[]>> { return { success: true, data: [] }; },
    async refreshKPI(_id: string): Promise<ServiceResult<any>> { return { success: false, message: 'Not implemented' }; }
};

import { useEffect, useState, useCallback } from 'react';
import { dashboardService } from '../services/api/dashboard.ts';
import { DashboardLayout } from '../components/Dashboard/DashboardLayout.tsx';
import { LayoutDashboard, RefreshCw, Save } from 'lucide-react';
import type { DashboardWidget } from '../types/dashboard';

export const DashboardPage = () => {
    const [widgets, setWidgets] = useState<DashboardWidget[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isEditable, setIsEditable] = useState(false);
    const [_hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

    const loadData = async () => {
        setIsLoading(true);
        const result = await dashboardService.getWidgets();
        if (result.success && result.data) {
            setWidgets(result.data);
        }
        setIsLoading(false);
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleLayoutChange = useCallback((layout: any[]) => {
        // Update local widget state with new layout
        setWidgets(prev => prev.map(w => {
            const l = layout.find((item: any) => item.i === w.id);
            if (l) {
                return { ...w, layout: { ...w.layout, x: l.x, y: l.y, w: l.w, h: l.h } };
            }
            return w;
        }));
        setHasUnsavedChanges(true);
    }, []);

    const handleSaveLayout = async () => {
        // Extract current layout from widgets
        const layoutData = widgets.map(w => ({
            i: w.layout.i,
            x: w.layout.x,
            y: w.layout.y
        }));

        await dashboardService.saveLayout(layoutData);
        setHasUnsavedChanges(false);
        setIsEditable(false);
    };

    return (
        <div className="p-6 max-w-[1600px] mx-auto">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-2">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                        <LayoutDashboard className="text-blue-600" />
                        Mi Cockpit Inteligente
                    </h1>
                    <p className="text-slate-500 mt-1">Monitoreo en tiempo real</p>
                </div>
                <div className="flex gap-2">
                    {isEditable ? (
                        <>
                            <button
                                onClick={handleSaveLayout}
                                className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 font-medium transition shadow-sm"
                            >
                                <Save size={18} />
                                <span>Guardar</span>
                            </button>
                            <button
                                onClick={() => { setIsEditable(false); loadData(); /* Revert */ }}
                                className="px-4 py-2 text-slate-600 hover:text-slate-800"
                            >
                                Cancelar
                            </button>
                        </>
                    ) : (
                        <button
                            onClick={() => setIsEditable(true)}
                            className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 font-medium transition"
                        >
                            <span>Editar Diseño</span>
                        </button>
                    )}

                    <button
                        onClick={loadData}
                        className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 font-medium transition"
                        title="Actualizar Datos"
                    >
                        <RefreshCw size={18} className={isLoading ? "animate-spin" : ""} />
                    </button>
                </div>
            </div>

            {/* Canvas */}
            {isLoading && widgets.length === 0 ? (
                <div className="flex justify-center py-20">
                    <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
                </div>
            ) : (
                <DashboardLayout
                    widgets={widgets}
                    onLayoutChange={isEditable ? handleLayoutChange : undefined}
                    isEditable={isEditable}
                />
            )}
        </div>
    );
};

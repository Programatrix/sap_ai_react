
import { useState, useMemo } from 'react';
import {
    BarChart, Bar, LineChart, Line, PieChart, Pie,
    XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell
} from 'recharts';
import { BarChart3, LineChart as LineChartIcon, PieChart as PieChartIcon, Settings2 } from 'lucide-react';

export type ChartType = 'bar' | 'line' | 'pie' | 'area';

interface ResultChartProps {
    data: any[];
    initialType?: ChartType;
    title?: string;
}

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#6366f1'];

export const ResultChart = ({ data, initialType = 'bar', title }: ResultChartProps) => {
    const [chartType, setChartType] = useState<ChartType>(initialType);
    const [xAxis, setXAxis] = useState<string>('');
    const [yAxis, setYAxis] = useState<string>('');
    const [showConfig, setShowConfig] = useState(true);

    // Extract available keys from the first data item
    const keys = useMemo(() => {
        if (!data || data.length === 0) return [];
        return Object.keys(data[0]);
    }, [data]);

    // Auto-select axes if not set
    useMemo(() => {
        if (keys.length > 0) {
            if (!xAxis) setXAxis(keys[0]);
            // Try to find a numeric column for Y axis
            if (!yAxis) {
                const numKey = keys.find(k => typeof data[0][k] === 'number');
                setYAxis(numKey || keys[1] || keys[0]);
            }
        }
    }, [keys, data, xAxis, yAxis]);

    if (!data || data.length === 0) {
        return <div className="p-4 text-slate-400 italic">No hay datos para visualizar.</div>;
    }

    const renderChart = () => {
        switch (chartType) {
            case 'line':
                return (
                    <LineChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                        <XAxis dataKey={xAxis} tick={{ fontSize: 12 }} />
                        <YAxis tick={{ fontSize: 12 }} />
                        <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                        <Legend />
                        <Line type="monotone" dataKey={yAxis} stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                    </LineChart>
                );
            case 'pie':
                return (
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey={yAxis}
                            nameKey={xAxis}
                        >
                            {data.map((_, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                    </PieChart>
                );
            case 'bar':
            default:
                return (
                    <BarChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                        <XAxis dataKey={xAxis} tick={{ fontSize: 12 }} />
                        <YAxis tick={{ fontSize: 12 }} />
                        <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                        <Legend />
                        <Bar dataKey={yAxis} fill="#3b82f6" radius={[4, 4, 0, 0]} />
                    </BarChart>
                );
        }
    };

    return (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden mt-4">
            {/* Header / Config Toggle */}
            <div className="flex items-center justify-between px-4 py-3 bg-slate-50 border-b border-slate-100">
                <h3 className="font-semibold text-slate-700 text-sm flex items-center gap-2">
                    {title || 'Visualización de Datos'}
                </h3>
                <button
                    onClick={() => setShowConfig(!showConfig)}
                    className={`p-1.5 rounded-md transition ${showConfig ? 'bg-blue-100 text-blue-600' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100'}`}
                >
                    <Settings2 size={16} />
                </button>
            </div>

            {/* Config Panel */}
            {showConfig && (
                <div className="p-4 border-b border-slate-100 bg-slate-50/50 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm animate-in fade-in slide-in-from-top-1">
                    <div>
                        <label className="block text-xs font-medium text-slate-500 mb-1">Tipo de Gráfico</label>
                        <div className="flex bg-white rounded-lg border border-slate-200 p-1">
                            <button
                                onClick={() => setChartType('bar')}
                                className={`flex-1 flex items-center justify-center py-1.5 rounded-md transition ${chartType === 'bar' ? 'bg-blue-50 text-blue-600 font-medium' : 'text-slate-500 hover:text-slate-700'}`}
                                title="Barras"
                            >
                                <BarChart3 size={16} />
                            </button>
                            <button
                                onClick={() => setChartType('line')}
                                className={`flex-1 flex items-center justify-center py-1.5 rounded-md transition ${chartType === 'line' ? 'bg-blue-50 text-blue-600 font-medium' : 'text-slate-500 hover:text-slate-700'}`}
                                title="Líneas"
                            >
                                <LineChartIcon size={16} />
                            </button>
                            <button
                                onClick={() => setChartType('pie')}
                                className={`flex-1 flex items-center justify-center py-1.5 rounded-md transition ${chartType === 'pie' ? 'bg-blue-50 text-blue-600 font-medium' : 'text-slate-500 hover:text-slate-700'}`}
                                title="Circular"
                            >
                                <PieChartIcon size={16} />
                            </button>
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-slate-500 mb-1">Eje X (Categoría)</label>
                        <select
                            value={xAxis}
                            onChange={(e) => setXAxis(e.target.value)}
                            className="w-full text-sm rounded-lg border-slate-200 focus:border-blue-500 focus:ring-blue-500"
                        >
                            {keys.map(k => <option key={k} value={k}>{k}</option>)}
                        </select>
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-slate-500 mb-1">Eje Y (Valor)</label>
                        <select
                            value={yAxis}
                            onChange={(e) => setYAxis(e.target.value)}
                            className="w-full text-sm rounded-lg border-slate-200 focus:border-blue-500 focus:ring-blue-500"
                        >
                            {keys.map(k => <option key={k} value={k}>{k}</option>)}
                        </select>
                    </div>
                </div>
            )}

            {/* Chart Area */}
            <div className="p-4 h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    {renderChart()}
                </ResponsiveContainer>
            </div>
        </div>
    );
};

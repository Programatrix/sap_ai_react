
import { useState } from 'react';
import { Download, Copy, Check, Table as TableIcon } from 'lucide-react';

interface ResultGridProps {
    data: any[];
    title?: string;
}

export const ResultGrid = ({ data, title }: ResultGridProps) => {
    const [copied, setCopied] = useState(false);

    if (!data || data.length === 0) {
        return <div className="p-4 text-slate-400 italic">No hay datos para mostrar.</div>;
    }

    const startColumns = Object.keys(data[0]);

    const formatValue = (val: any) => {
        if (val === null || val === undefined) return '';

        if (typeof val === 'boolean') {
            return val ? '✅' : '❌';
        }

        if (typeof val === 'number') {
            // Check if it looks like an integer or float
            if (Number.isInteger(val)) return val.toString();
            return val.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        }

        // Detectar fechas (ISO string simplificada)
        if (typeof val === 'string' && /^\d{4}-\d{2}-\d{2}T/.test(val)) {
            try {
                return new Date(val).toLocaleDateString('es-ES');
            } catch (e) {
                return val;
            }
        }

        return val.toString();
    };

    const handleCopyTable = () => {
        const headers = startColumns.join('\t');
        const rows = data.map(row =>
            startColumns.map(col => row[col]).join('\t')
        ).join('\n');

        navigator.clipboard.writeText(`${headers}\n${rows}`);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleExportCsv = () => {
        const headers = startColumns.join(',');
        const rows = data.map(row =>
            startColumns.map(col => {
                const val = row[col] === null || row[col] === undefined ? '' : row[col];
                const str = String(val);
                // Escape quotes
                if (str.includes(',') || str.includes('"') || str.includes('\n')) {
                    return `"${str.replace(/"/g, '""')}"`;
                }
                return str;
            }).join(',')
        ).join('\n');

        const blob = new Blob([`${headers}\n${rows}`], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', `export_${new Date().toISOString().slice(0, 10)}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden mt-4">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-slate-50 border-b border-slate-100">
                <div className="flex items-center gap-2">
                    <TableIcon size={16} className="text-blue-600" />
                    <span className="font-semibold text-slate-700 text-sm">{title || 'Resultados'}</span>
                    <span className="px-2 py-0.5 rounded-full bg-slate-200 text-xs font-medium text-slate-600">
                        {data.length} filas
                    </span>
                </div>

                <div className="flex items-center gap-1">
                    <button
                        onClick={handleCopyTable}
                        className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition flex items-center gap-1 text-xs font-medium"
                        title="Copiar Tabla"
                    >
                        {copied ? <Check size={14} /> : <Copy size={14} />}
                        <span className="hidden sm:inline">Copiar</span>
                    </button>
                    <button
                        onClick={handleExportCsv}
                        className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition flex items-center gap-1 text-xs font-medium"
                        title="Exportar CSV"
                    >
                        <Download size={14} />
                        <span className="hidden sm:inline">CSV</span>
                    </button>
                </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto max-h-[400px]">
                <table className="min-w-full text-sm text-left">
                    <thead className="bg-slate-50 text-xs text-slate-500 uppercase font-medium sticky top-0 z-10 shadow-sm">
                        <tr>
                            {startColumns.map(col => (
                                <th key={col} className="px-4 py-3 border-b border-slate-200 whitespace-nowrap">
                                    {col}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {data.map((row, idx) => (
                            <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                                {startColumns.map(col => (
                                    <td key={`${idx}-${col}`} className="px-4 py-2.5 text-slate-600 whitespace-nowrap">
                                        {formatValue(row[col])}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

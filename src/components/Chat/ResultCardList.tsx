
import { type ReactNode } from 'react';
import { Calendar, Hash, DollarSign, User } from 'lucide-react';

interface ResultCardListProps {
    data: any[];
    displayMode?: 'cards' | 'kpi';
}

const getIcon = (key: string): ReactNode => {
    const k = key.toLowerCase();
    if (k.includes('docnum') || k.includes('id')) return <Hash size={14} className="text-slate-400" />;
    if (k.includes('total') || k.includes('price') || k.includes('amount')) return <DollarSign size={14} className="text-emerald-500" />;
    if (k.includes('date') || k.includes('fecha')) return <Calendar size={14} className="text-slate-400" />;
    if (k.includes('cardcode') || k.includes('customer') || k.includes('client')) return <User size={14} className="text-blue-400" />;
    return <div className="w-3.5 h-3.5 rounded-full bg-slate-200" />;
};

export const ResultCardList = ({ data, displayMode: _displayMode = 'cards' }: ResultCardListProps) => {
    if (!data || data.length === 0) return null;

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
            {data.map((row, idx) => (
                <div
                    key={idx}
                    className="bg-slate-50 border border-slate-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow"
                >
                    <div className="space-y-2">
                        {Object.entries(row).map(([key, val]) => (
                            <div key={key} className="flex items-start gap-2 text-sm">
                                <div className="mt-0.5 shrink-0" title={key}>
                                    {getIcon(key)}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide truncate">
                                        {key}
                                    </div>
                                    <div className="text-slate-800 font-medium truncate" title={String(val)}>
                                        {String(val)}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};

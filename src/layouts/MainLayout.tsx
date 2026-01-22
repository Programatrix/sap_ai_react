import { useState } from 'react';
import { Outlet, useNavigate, useLocation, Link } from 'react-router-dom';
import { Bot, Menu, Settings, User, History, LogOut, LayoutDashboard, Plus } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext.tsx';
import clsx from 'clsx';

export const MainLayout = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [dropdownOpen, setDropdownOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const isActive = (path: string) => location.pathname === path || (path !== '/' && location.pathname.startsWith(path));

    return (
        <div className="flex flex-col h-screen bg-white text-slate-800">
            {/* Header */}
            <header className="flex-none h-16 border-b border-slate-200 flex items-center justify-between px-4 z-20 bg-white">
                <div className="flex items-center gap-3">
                    <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-slate-100 rounded-lg transition text-slate-500">
                        <Menu size={24} />
                    </button>
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white shadow-sm shadow-blue-200">
                            <Bot size={20} />
                        </div>
                        <span className="font-bold text-lg tracking-tight text-slate-800">Velmind AI</span>
                    </div>
                </div>

                <div className="relative">
                    <button
                        onClick={() => setDropdownOpen(!dropdownOpen)}
                        className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200 hover:ring-2 hover:ring-blue-100 transition"
                    >
                        <User size={20} className="text-slate-600" />
                    </button>

                    {dropdownOpen && (
                        <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-lg z-50 text-slate-700 animate-in fade-in slide-in-from-top-2">
                            <div className="px-4 py-2 text-sm border-b border-slate-100 font-semibold truncate">
                                Hola, {user?.full_name || 'Usuario'}
                            </div>
                            <button className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 transition flex items-center gap-2">
                                <Settings size={16} /> Configuración
                            </button>
                            <button
                                onClick={handleLogout}
                                className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 transition flex items-center gap-2 text-red-600"
                            >
                                <LogOut size={16} /> Cerrar sesión
                            </button>
                        </div>
                    )}
                </div>
            </header>

            <div className="flex flex-1 overflow-hidden relative">
                {/* Sidebar */}
                <aside className={clsx(
                    "bg-slate-50 border-r border-slate-200 flex flex-col transition-all duration-300 absolute inset-y-0 left-0 z-10 md:relative",
                    sidebarOpen ? "w-64 translate-x-0" : "w-0 -translate-x-full md:w-0 md:translate-x-0 opacity-0 md:opacity-100"
                )}>
                    <div className="p-4 space-y-2">
                        <Link
                            to="/app"
                            className={clsx(
                                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition",
                                isActive('/app') ? "bg-white text-blue-600 shadow-sm border border-slate-100" : "text-slate-600 hover:bg-slate-100"
                            )}
                        >
                            <LayoutDashboard size={18} />
                            Dashboard
                        </Link>
                        <Link
                            to="/app/chat"
                            className={clsx(
                                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition",
                                isActive('/app/chat') ? "bg-white text-blue-600 shadow-sm border border-slate-100" : "text-slate-600 hover:bg-slate-100"
                            )}
                        >
                            <Bot size={18} />
                            Asistente SAP
                        </Link>
                    </div>

                    <div className="mt-4 px-4">
                        <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Historial</h3>
                        <div className="space-y-1">
                            {/* Mock History Items */}
                            <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-lg transition truncate">
                                <History size={16} className="shrink-0" />
                                <span className="truncate">Ventas Q4 2025...</span>
                            </button>
                            <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-lg transition truncate">
                                <History size={16} className="shrink-0" />
                                <span className="truncate">Error en factura...</span>
                            </button>
                        </div>
                    </div>

                    <div className="p-4 mt-auto">
                        <Link to="/app/chat" className="flex items-center justify-center gap-2 w-full bg-blue-600 text-white py-2.5 rounded-lg font-medium shadow-sm hover:bg-blue-700 transition">
                            <Plus size={18} /> Nuevo Chat
                        </Link>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-1 overflow-hidden relative bg-white">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

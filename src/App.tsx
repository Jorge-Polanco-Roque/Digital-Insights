import { useState } from 'react';
import { BarChart3, TrendingUp, MessageSquare, Lightbulb, Building2, Sparkles, Calendar } from 'lucide-react';
import DashboardGeneral from './components/DashboardGeneral';
import AnalyticsPorMedio from './components/AnalyticsPorMedio';
import TopicosLLM from './components/TopicosLLM';
import SocialListening from './components/SocialListening';
import InsightsAutomatizados from './components/InsightsAutomatizados';

type Module = 'dashboard' | 'analytics' | 'topicos' | 'listening' | 'insights';
type TimePeriod = '7d' | '30d' | '90d' | 'all';

export default function App() {
  const [activeModule, setActiveModule] = useState<Module>('dashboard');
  const [timePeriod, setTimePeriod] = useState<TimePeriod>('7d');

  const navigation = [
    { id: 'dashboard' as Module, name: 'Dashboard General', icon: BarChart3, gradient: 'from-blue-500 to-cyan-500' },
    { id: 'analytics' as Module, name: 'Analytics por Medio', icon: Building2, gradient: 'from-violet-500 to-purple-500' },
    { id: 'topicos' as Module, name: 'Clasificación de Tópicos', icon: TrendingUp, gradient: 'from-pink-500 to-rose-500' },
    { id: 'listening' as Module, name: 'Social Listening', icon: MessageSquare, gradient: 'from-emerald-500 to-teal-500' },
    { id: 'insights' as Module, name: 'Insights Automatizados', icon: Lightbulb, gradient: 'from-amber-500 to-orange-500' }
  ];

  const timePeriods = [
    { id: '7d' as TimePeriod, label: 'Últimos 7 días', days: 7 },
    { id: '30d' as TimePeriod, label: 'Últimos 30 días', days: 30 },
    { id: '90d' as TimePeriod, label: 'Últimos 90 días', days: 90 },
    { id: 'all' as TimePeriod, label: 'Todo el tiempo', days: 365 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-cyan-50/30">
      {/* Header con glassmorphism mejorado */}
      <header className="bg-white/70 backdrop-blur-xl border-b border-slate-200/50 sticky top-0 z-50 shadow-sm">
        <div className="max-w-[1600px] mx-auto px-6 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl blur-md opacity-50" />
                <div className="relative w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg">
                  <BarChart3 className="size-7 text-white" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-slate-900 tracking-tight">Radar Social MX</h1>
                  <div className="px-2 py-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-md text-xs">
                    Pro
                  </div>
                </div>
                <p className="text-slate-500 text-sm">Análisis avanzado impulsado por IA</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              {/* Filtro de periodo de tiempo */}
              <div className="flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-xl border border-slate-200 shadow-sm">
                <Calendar className="size-4 text-slate-600" />
                <select
                  value={timePeriod}
                  onChange={(e) => setTimePeriod(e.target.value as TimePeriod)}
                  className="bg-transparent text-slate-700 text-sm outline-none cursor-pointer"
                >
                  {timePeriods.map(period => (
                    <option key={period.id} value={period.id}>
                      {period.label}
                    </option>
                  ))}
                </select>
              </div>
              
              <button className="px-4 py-2 text-slate-600 hover:text-slate-900 text-sm transition-colors">
                Exportar datos
              </button>
              <button className="px-5 py-2.5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl text-sm hover:shadow-lg hover:scale-105 transition-all duration-200 flex items-center gap-2">
                <Sparkles className="size-4" />
                Generar reporte IA
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation mejorada */}
      <nav className="bg-white/50 backdrop-blur-md border-b border-slate-200/50">
        <div className="max-w-[1600px] mx-auto px-6">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveModule(item.id)}
                  className={`relative flex items-center gap-2.5 px-5 py-4 whitespace-nowrap transition-all group ${
                    activeModule === item.id
                      ? 'text-slate-900'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {activeModule === item.id && (
                    <div className="absolute inset-0 bg-gradient-to-r from-white/80 to-white/60 backdrop-blur-sm rounded-t-xl border-t-2 border-x border-slate-200/50" />
                  )}
                  <div className={`relative w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
                    activeModule === item.id 
                      ? `bg-gradient-to-br ${item.gradient} shadow-lg`
                      : 'bg-slate-100 group-hover:bg-slate-200'
                  }`}>
                    <Icon className={`size-4 ${activeModule === item.id ? 'text-white' : 'text-slate-600'}`} />
                  </div>
                  <span className="relative text-sm">{item.name}</span>
                  {activeModule === item.id && (
                    <div className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r ${item.gradient}`} />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Content con animación de entrada */}
      <main className="max-w-[1600px] mx-auto px-6 py-8 animate-in fade-in duration-500">
        {activeModule === 'dashboard' && <DashboardGeneral timePeriod={timePeriod} />}
        {activeModule === 'analytics' && <AnalyticsPorMedio timePeriod={timePeriod} />}
        {activeModule === 'topicos' && <TopicosLLM timePeriod={timePeriod} />}
        {activeModule === 'listening' && <SocialListening timePeriod={timePeriod} />}
        {activeModule === 'insights' && <InsightsAutomatizados timePeriod={timePeriod} />}
      </main>

      {/* Footer mejorado */}
      <footer className="bg-white/50 backdrop-blur-md border-t border-slate-200/50 mt-20">
        <div className="max-w-[1600px] mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <p className="text-slate-500 text-sm">
                Radar Social MX © 2025
              </p>
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                Sistema activo · Última actualización: hace 2 minutos
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <Sparkles className="size-4" />
              Impulsado por IA y Machine Learning
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

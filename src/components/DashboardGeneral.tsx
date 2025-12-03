import { TrendingUp, Users, Eye, Calendar, Video, Image, FileText, BarChart2, Smile, Frown, Meh, ArrowUp, ArrowDown, Zap } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import { posts, medios, metricasPorMedio, publicacionesPorHora, sentimientoPorRed } from '../data/mockData';
import { filterPostsByPeriod, getPeriodLabel } from '../utils/dateFilter';

type TimePeriod = '7d' | '30d' | '90d' | 'all';

interface Props {
  timePeriod: TimePeriod;
}

export default function DashboardGeneral({ timePeriod }: Props) {
  // Filtrar posts según el periodo seleccionado
  const filteredPosts = filterPostsByPeriod(posts, timePeriod);
  
  // Calcular métricas generales
  const totalPosts = filteredPosts.length;
  const totalEngagement = filteredPosts.reduce((sum, post) => sum + post.likes + post.comentarios + post.shares, 0);
  const totalViews = filteredPosts.reduce((sum, post) => sum + post.vistas, 0);
  const avgEngagementRate = filteredPosts.length > 0 
    ? (filteredPosts.reduce((sum, post) => sum + post.engagement, 0) / filteredPosts.length).toFixed(1)
    : '0';

  // Top posts
  const topPosts = [...filteredPosts]
    .sort((a, b) => (b.likes + b.comentarios + b.shares) - (a.likes + a.comentarios + a.shares))
    .slice(0, 5);

  // Engagement por medio
  const engagementPorMedio = medios.map(medio => ({
    name: medio.name,
    engagement: metricasPorMedio[medio.id as keyof typeof metricasPorMedio].totalEngagement,
    color: medio.color
  }));

  // Distribución de formatos
  const formatosData = [
    { name: 'Video', value: filteredPosts.filter(p => p.formato === 'Video').length, color: '#3B82F6' },
    { name: 'Imagen', value: filteredPosts.filter(p => p.formato === 'Imagen').length, color: '#10B981' },
    { name: 'Nota', value: filteredPosts.filter(p => p.formato === 'Nota').length, color: '#F59E0B' },
    { name: 'Reel', value: filteredPosts.filter(p => p.formato === 'Reel').length, color: '#8B5CF6' },
    { name: 'Short', value: filteredPosts.filter(p => p.formato === 'Short').length, color: '#EC4899' }
  ];

  // Sentimiento general
  const totalPositivo = sentimientoPorRed.reduce((sum, s) => sum + s.positivo, 0) / sentimientoPorRed.length;
  const totalNeutral = sentimientoPorRed.reduce((sum, s) => sum + s.neutral, 0) / sentimientoPorRed.length;
  const totalNegativo = sentimientoPorRed.reduce((sum, s) => sum + s.negativo, 0) / sentimientoPorRed.length;

  return (
    <div className="space-y-8">
      {/* Header con gradiente */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-cyan-500 to-teal-500 p-8 text-white shadow-2xl">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjEiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30" />
        <div className="relative">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-white mb-2 flex items-center gap-3">
                Dashboard General
                <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-lg text-sm">En vivo</span>
              </h2>
              <p className="text-blue-100 text-lg">Vista comparativa del desempeño en redes sociales · Última actualización: ahora</p>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-xl">
              <Zap className="size-5 text-yellow-300" />
              <span className="text-sm">Análisis en tiempo real</span>
            </div>
          </div>
        </div>
      </div>

      {/* KPIs principales con diseño mejorado */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="group relative overflow-hidden bg-white/90 backdrop-blur-sm rounded-3xl p-7 border border-slate-200/50 hover:shadow-2xl hover:scale-[1.02] transition-all duration-300">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500" />
          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/30">
                <FileText className="size-7 text-white" />
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-100 rounded-xl">
                <ArrowUp className="size-4 text-emerald-600" />
                <span className="text-emerald-700 text-sm">+12.4%</span>
              </div>
            </div>
            <p className="text-slate-500 text-sm mb-2">Total Publicaciones</p>
            <p className="text-slate-900 text-4xl mb-2">{totalPosts}</p>
            <p className="text-slate-400 text-xs">Última semana</p>
          </div>
        </div>

        <div className="group relative overflow-hidden bg-white/90 backdrop-blur-sm rounded-3xl p-7 border border-slate-200/50 hover:shadow-2xl hover:scale-[1.02] transition-all duration-300">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-cyan-500/10 to-teal-500/10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500" />
          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-2xl flex items-center justify-center shadow-lg shadow-cyan-500/30">
                <Users className="size-7 text-white" />
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-100 rounded-xl">
                <ArrowUp className="size-4 text-emerald-600" />
                <span className="text-emerald-700 text-sm">+18.7%</span>
              </div>
            </div>
            <p className="text-slate-500 text-sm mb-2">Total Engagement</p>
            <p className="text-slate-900 text-4xl mb-2">{(totalEngagement / 1000).toFixed(0)}K</p>
            <p className="text-slate-400 text-xs">Likes + comentarios + shares</p>
          </div>
        </div>

        <div className="group relative overflow-hidden bg-white/90 backdrop-blur-sm rounded-3xl p-7 border border-slate-200/50 hover:shadow-2xl hover:scale-[1.02] transition-all duration-300">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-violet-500/10 to-purple-500/10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500" />
          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-violet-500 to-violet-600 rounded-2xl flex items-center justify-center shadow-lg shadow-violet-500/30">
                <Eye className="size-7 text-white" />
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-100 rounded-xl">
                <ArrowUp className="size-4 text-emerald-600" />
                <span className="text-emerald-700 text-sm">+22.1%</span>
              </div>
            </div>
            <p className="text-slate-500 text-sm mb-2">Alcance Total</p>
            <p className="text-slate-900 text-4xl mb-2">{(totalViews / 1000000).toFixed(1)}M</p>
            <p className="text-slate-400 text-xs">Vistas acumuladas</p>
          </div>
        </div>

        <div className="group relative overflow-hidden bg-white/90 backdrop-blur-sm rounded-3xl p-7 border border-slate-200/50 hover:shadow-2xl hover:scale-[1.02] transition-all duration-300">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500" />
          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/30">
                <BarChart2 className="size-7 text-white" />
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-100 rounded-xl">
                <ArrowUp className="size-4 text-emerald-600" />
                <span className="text-emerald-700 text-sm">+5.3%</span>
              </div>
            </div>
            <p className="text-slate-500 text-sm mb-2">Engagement Rate</p>
            <p className="text-slate-900 text-4xl mb-2">{avgEngagementRate}%</p>
            <p className="text-slate-400 text-xs">Promedio general</p>
          </div>
        </div>
      </div>

      {/* Engagement por medio y publicaciones por hora */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 border border-slate-200/50 shadow-lg hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-slate-900 mb-1.5">Comparativo de Engagement</h3>
              <p className="text-slate-500 text-sm">Por medio de comunicación</p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl flex items-center justify-center">
              <BarChart2 className="size-6 text-blue-600" />
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={engagementPorMedio}>
                <defs>
                  <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.8} />
                    <stop offset="100%" stopColor="#06B6D4" stopOpacity={0.8} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: 'none',
                    borderRadius: '16px',
                    padding: '12px',
                    boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
                  }}
                />
                <Bar dataKey="engagement" fill="url(#barGradient)" radius={[12, 12, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 border border-slate-200/50 shadow-lg hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-slate-900 mb-1.5">Publicaciones por Hora</h3>
              <p className="text-slate-500 text-sm">Distribución durante el día</p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-100 to-teal-100 rounded-2xl flex items-center justify-center">
              <Calendar className="size-6 text-cyan-600" />
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={publicacionesPorHora}>
                <defs>
                  <linearGradient id="colorCantidad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#06B6D4" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis dataKey="hora" tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: 'none',
                    borderRadius: '16px',
                    padding: '12px',
                    boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="cantidad"
                  stroke="#06B6D4"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorCantidad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Formatos y Sentimiento */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 border border-slate-200/50 shadow-lg hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-slate-900 mb-1.5">Distribución de Formatos</h3>
              <p className="text-slate-500 text-sm">Video, imagen, nota, reel, short</p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl flex items-center justify-center">
              <Video className="size-6 text-purple-600" />
            </div>
          </div>
          <div className="flex items-center gap-8">
            <div className="h-72 flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={formatosData}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={100}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {formatosData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-4">
              {formatosData.map((formato) => (
                <div key={formato.name} className="flex items-center gap-3 group cursor-pointer">
                  <div className="w-4 h-4 rounded-lg shadow-sm group-hover:scale-110 transition-transform" style={{ backgroundColor: formato.color }} />
                  <div className="flex-1">
                    <p className="text-slate-700 text-sm">{formato.name}</p>
                    <p className="text-slate-400 text-xs">{formato.value} posts</p>
                  </div>
                  <span className="text-slate-900 px-3 py-1 bg-slate-100 rounded-lg text-sm">{formato.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 border border-slate-200/50 shadow-lg hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-slate-900 mb-1.5">Sentimiento General del Público</h3>
              <p className="text-slate-500 text-sm">Análisis de reacciones en comentarios</p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-2xl flex items-center justify-center">
              <Smile className="size-6 text-emerald-600" />
            </div>
          </div>
          
          <div className="space-y-6">
            <div className="group">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/30 group-hover:scale-110 transition-transform">
                    <Smile className="size-5 text-white" />
                  </div>
                  <span className="text-slate-700">Positivo</span>
                </div>
                <span className="text-slate-900 text-xl">{totalPositivo.toFixed(0)}%</span>
              </div>
              <div className="relative w-full h-4 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full shadow-lg transition-all duration-1000"
                  style={{ width: `${totalPositivo}%` }}
                />
              </div>
            </div>

            <div className="group">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-slate-400 to-slate-500 rounded-xl flex items-center justify-center shadow-lg shadow-slate-500/30 group-hover:scale-110 transition-transform">
                    <Meh className="size-5 text-white" />
                  </div>
                  <span className="text-slate-700">Neutral</span>
                </div>
                <span className="text-slate-900 text-xl">{totalNeutral.toFixed(0)}%</span>
              </div>
              <div className="relative w-full h-4 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-slate-400 to-slate-500 rounded-full shadow-lg transition-all duration-1000"
                  style={{ width: `${totalNeutral}%` }}
                />
              </div>
            </div>

            <div className="group">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-rose-500 to-rose-600 rounded-xl flex items-center justify-center shadow-lg shadow-rose-500/30 group-hover:scale-110 transition-transform">
                    <Frown className="size-5 text-white" />
                  </div>
                  <span className="text-slate-700">Negativo</span>
                </div>
                <span className="text-slate-900 text-xl">{totalNegativo.toFixed(0)}%</span>
              </div>
              <div className="relative w-full h-4 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-rose-500 to-rose-600 rounded-full shadow-lg transition-all duration-1000"
                  style={{ width: `${totalNegativo}%` }}
                />
              </div>
            </div>
          </div>

          <div className="mt-8 p-5 bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200/50 rounded-2xl">
            <p className="text-blue-900 text-sm leading-relaxed">
              <strong>Análisis IA:</strong> El sentimiento general es predominantemente neutral ({totalNeutral.toFixed(0)}%), 
              con una inclinación positiva del {totalPositivo.toFixed(0)}%. Twitter/X muestra la mayor polarización negativa.
            </p>
          </div>
        </div>
      </div>

      {/* Top Posts con diseño mejorado */}
      <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 border border-slate-200/50 shadow-lg">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-slate-900 mb-1.5">Top Posts por Engagement</h3>
            <p className="text-slate-500 text-sm">Las publicaciones con mayor interacción esta semana</p>
          </div>
          <div className="w-12 h-12 bg-gradient-to-br from-amber-100 to-orange-100 rounded-2xl flex items-center justify-center">
            <TrendingUp className="size-6 text-amber-600" />
          </div>
        </div>
        
        <div className="space-y-4">
          {topPosts.map((post, index) => {
            const medio = medios.find(m => m.id === post.medio);
            const totalEngagement = post.likes + post.comentarios + post.shares;
            
            return (
              <div
                key={post.id}
                className="group flex items-center gap-5 p-5 rounded-2xl border border-slate-200/50 hover:bg-gradient-to-r hover:from-slate-50 hover:to-transparent hover:shadow-lg transition-all duration-300"
              >
                <div className="relative flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white shrink-0 shadow-lg shadow-blue-500/30 group-hover:scale-110 transition-transform">
                  <span className="text-xl">{index + 1}</span>
                </div>
                
                <div className="flex-1 min-w-0">
                  <p className="text-slate-900 mb-2 line-clamp-1 group-hover:text-blue-600 transition-colors">{post.titulo}</p>
                  <div className="flex items-center gap-3 flex-wrap">
                    <span
                      className="text-xs px-3 py-1.5 rounded-lg"
                      style={{ backgroundColor: medio?.color + '20', color: medio?.color }}
                    >
                      {medio?.name}
                    </span>
                    <span className="text-slate-500 text-xs px-3 py-1.5 bg-slate-100 rounded-lg">{post.redSocial}</span>
                    <span className="text-slate-500 text-xs px-3 py-1.5 bg-slate-100 rounded-lg">{post.formato}</span>
                  </div>
                </div>

                <div className="flex items-center gap-8 shrink-0">
                  <div className="text-center">
                    <p className="text-slate-900 text-lg">{totalEngagement.toLocaleString()}</p>
                    <p className="text-slate-400 text-xs">Engagement</p>
                  </div>
                  <div className="text-center">
                    <p className="text-slate-900 text-lg">{(post.vistas / 1000).toFixed(0)}K</p>
                    <p className="text-slate-400 text-xs">Vistas</p>
                  </div>
                  <div className="text-center px-4 py-2 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-xl">
                    <p className="text-emerald-600 text-lg">{post.engagement}%</p>
                    <p className="text-emerald-600 text-xs">Rate</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
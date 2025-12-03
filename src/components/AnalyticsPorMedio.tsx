import { useState } from 'react';
import { TrendingUp, TrendingDown, Eye, MessageCircle, Share2, ThumbsUp } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { medios, posts, metricasPorMedio, palabrasClavePorTopico } from '../data/mockData';

export default function AnalyticsPorMedio() {
  const [selectedMedio, setSelectedMedio] = useState('lajornada');

  const medioData = metricasPorMedio[selectedMedio as keyof typeof metricasPorMedio];
  const medio = medios.find(m => m.id === selectedMedio);
  const medioPosts = posts.filter(p => p.medio === selectedMedio);

  // Publicaciones por día (últimos 7 días)
  const publicacionesPorDia = [
    { dia: 'Lun', cantidad: 8 },
    { dia: 'Mar', cantidad: 6 },
    { dia: 'Mié', cantidad: 10 },
    { dia: 'Jue', cantidad: 7 },
    { dia: 'Vie', cantidad: 9 },
    { dia: 'Sáb', cantidad: 5 },
    { dia: 'Dom', cantidad: 3 }
  ];

  // Engagement por red social
  const engagementPorRed = [
    { red: 'Facebook', engagement: 120 },
    { red: 'YouTube', engagement: 85 },
    { red: 'TikTok', engagement: 145 },
    { red: 'Instagram', engagement: 95 },
    { red: 'Twitter', engagement: 75 }
  ];

  // Desempeño por formato
  const desempenoPorFormato = [
    { formato: 'Video', A: 85 },
    { formato: 'Imagen', A: 70 },
    { formato: 'Nota', A: 65 },
    { formato: 'Reel', A: 90 },
    { formato: 'Short', A: 95 }
  ];

  // Top posts del medio
  const topPostsMedio = [...medioPosts]
    .sort((a, b) => (b.likes + b.comentarios + b.shares) - (a.likes + a.comentarios + a.shares))
    .slice(0, 3);

  // Palabras clave del medio
  const topicosDelMedio = medioPosts.map(p => p.topico);
  const topicosFrecuentes = [...new Set(topicosDelMedio)]
    .map(topico => ({
      topico,
      cantidad: topicosDelMedio.filter(t => t === topico).length
    }))
    .sort((a, b) => b.cantidad - a.cantidad)
    .slice(0, 3);

  const palabrasClave = topicosFrecuentes.flatMap(t => 
    palabrasClavePorTopico[t.topico as keyof typeof palabrasClavePorTopico]?.slice(0, 3) || []
  ).slice(0, 8);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-slate-900 mb-1">Analytics por Medio</h2>
        <p className="text-slate-600">Dashboard detallado de desempeño individual</p>
      </div>

      {/* Selector de medio */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {medios.map((m) => (
          <button
            key={m.id}
            onClick={() => setSelectedMedio(m.id)}
            className={`p-4 rounded-xl border-2 transition-all ${
              selectedMedio === m.id
                ? 'border-blue-500 bg-blue-50'
                : 'border-slate-200 bg-white/80 hover:border-slate-300'
            }`}
          >
            <div
              className="w-3 h-3 rounded-full mx-auto mb-2"
              style={{ backgroundColor: m.color }}
            />
            <p className="text-slate-900 text-sm text-center">{m.name}</p>
          </button>
        ))}
      </div>

      {/* KPIs del medio */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-200">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
              <ThumbsUp className="size-5 text-blue-600" />
            </div>
            {medioData.crecimientoSemanal >= 0 ? (
              <div className="text-emerald-600 text-sm flex items-center gap-1">
                <TrendingUp className="size-3" />
                +{medioData.crecimientoSemanal}%
              </div>
            ) : (
              <div className="text-rose-600 text-sm flex items-center gap-1">
                <TrendingDown className="size-3" />
                {medioData.crecimientoSemanal}%
              </div>
            )}
          </div>
          <p className="text-slate-600 text-sm mb-1">Total Engagement</p>
          <p className="text-slate-900 text-3xl">{(medioData.totalEngagement / 1000).toFixed(0)}K</p>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-200">
          <div className="w-10 h-10 bg-cyan-100 rounded-xl flex items-center justify-center mb-3">
            <Eye className="size-5 text-cyan-600" />
          </div>
          <p className="text-slate-600 text-sm mb-1">Alcance Total</p>
          <p className="text-slate-900 text-3xl">{(medioData.alcanceTotal / 1000000).toFixed(1)}M</p>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-200">
          <div className="w-10 h-10 bg-violet-100 rounded-xl flex items-center justify-center mb-3">
            <MessageCircle className="size-5 text-violet-600" />
          </div>
          <p className="text-slate-600 text-sm mb-1">Engagement Rate</p>
          <p className="text-slate-900 text-3xl">{medioData.engagementRate}%</p>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-200">
          <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center mb-3">
            <Share2 className="size-5 text-emerald-600" />
          </div>
          <p className="text-slate-600 text-sm mb-1">Publicaciones</p>
          <p className="text-slate-900 text-3xl">{medioData.totalPublicaciones}</p>
        </div>
      </div>

      {/* Gráficas principales */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-200">
          <h3 className="text-slate-900 mb-1">Publicaciones por Día</h3>
          <p className="text-slate-600 text-sm mb-6">Última semana</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={publicacionesPorDia}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="dia" tick={{ fontSize: 12, fill: '#64748B' }} />
                <YAxis tick={{ fontSize: 12, fill: '#64748B' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: '1px solid #E2E8F0',
                    borderRadius: '12px',
                    padding: '12px'
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="cantidad"
                  stroke={medio?.color}
                  strokeWidth={3}
                  dot={{ fill: medio?.color, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-200">
          <h3 className="text-slate-900 mb-1">Engagement por Red Social</h3>
          <p className="text-slate-600 text-sm mb-6">Comparativa de desempeño</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={engagementPorRed}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="red" tick={{ fontSize: 12, fill: '#64748B' }} />
                <YAxis tick={{ fontSize: 12, fill: '#64748B' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: '1px solid #E2E8F0',
                    borderRadius: '12px',
                    padding: '12px'
                  }}
                />
                <Bar dataKey="engagement" fill="#3B82F6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Mejores formatos y palabras clave */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-200">
          <h3 className="text-slate-900 mb-1">Mejores Formatos para {medio?.name}</h3>
          <p className="text-slate-600 text-sm mb-6">Desempeño relativo por tipo de contenido</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={desempenoPorFormato}>
                <PolarGrid stroke="#E2E8F0" />
                <PolarAngleAxis dataKey="formato" tick={{ fontSize: 12, fill: '#64748B' }} />
                <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fontSize: 12, fill: '#64748B' }} />
                <Radar
                  name="Desempeño"
                  dataKey="A"
                  stroke={medio?.color}
                  fill={medio?.color}
                  fillOpacity={0.3}
                />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border border-blue-200">
            <p className="text-slate-900 text-sm">
              <strong>Mejor formato:</strong> {medioData.mejorFormato}
            </p>
            <p className="text-slate-600 text-sm mt-1">
              <strong>Mejor red social:</strong> {medioData.mejorRedSocial}
            </p>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-200">
          <h3 className="text-slate-900 mb-1">Palabras Clave Más Comunes</h3>
          <p className="text-slate-600 text-sm mb-6">Temas principales en publicaciones</p>
          
          <div className="space-y-4 mb-6">
            {topicosFrecuentes.map((topico) => (
              <div key={topico.topico}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-700">{topico.topico}</span>
                  <span className="text-slate-900">{topico.cantidad} posts</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"
                    style={{ width: `${(topico.cantidad / medioPosts.length) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {palabrasClave.map((palabra, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-slate-100 text-slate-700 rounded-lg text-sm"
              >
                {palabra}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Top posts del medio */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-200">
        <h3 className="text-slate-900 mb-1">Top Posts de {medio?.name}</h3>
        <p className="text-slate-600 text-sm mb-6">Las publicaciones con mayor impacto</p>
        
        <div className="space-y-4">
          {topPostsMedio.map((post, index) => {
            const totalEngagement = post.likes + post.comentarios + post.shares;
            
            return (
              <div
                key={post.id}
                className="p-5 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div
                    className="flex items-center justify-center w-10 h-10 rounded-lg shrink-0"
                    style={{ backgroundColor: medio?.color + '20', color: medio?.color }}
                  >
                    {index + 1}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <p className="text-slate-900 mb-2">{post.titulo}</p>
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-slate-500 text-sm">{post.redSocial}</span>
                      <span className="text-slate-500 text-sm">·</span>
                      <span className="text-slate-500 text-sm">{post.formato}</span>
                      <span className="text-slate-500 text-sm">·</span>
                      <span className="text-blue-600 text-sm">{post.topico}</span>
                    </div>
                    
                    <div className="grid grid-cols-4 gap-4">
                      <div>
                        <p className="text-slate-500 text-xs">Likes</p>
                        <p className="text-slate-900">{post.likes.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-slate-500 text-xs">Comentarios</p>
                        <p className="text-slate-900">{post.comentarios}</p>
                      </div>
                      <div>
                        <p className="text-slate-500 text-xs">Shares</p>
                        <p className="text-slate-900">{post.shares}</p>
                      </div>
                      <div>
                        <p className="text-slate-500 text-xs">Vistas</p>
                        <p className="text-slate-900">{(post.vistas / 1000).toFixed(0)}K</p>
                      </div>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <p className="text-emerald-600 text-2xl">{post.engagement}%</p>
                    <p className="text-slate-500 text-xs">Engagement</p>
                  </div>
                </div>
                
                <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-blue-900 text-sm">
                    {post.topico === 'Deportes' && `Este contenido deportivo generó ${totalEngagement.toLocaleString()} interacciones totales, destacando por su cobertura en tiempo real.`}
                    {post.topico === 'Economía' && `La nota sobre ${post.titulo.toLowerCase()} tuvo ${totalEngagement.toLocaleString()} interacciones y generó ${post.engagement}% de engagement.`}
                    {post.topico === 'Política Nacional' && `Alto engagement en tema político con ${post.comentarios} comentarios, reflejando interés ciudadano en ${post.titulo.toLowerCase()}.`}
                    {post.topico === 'Seguridad' && `El contenido sobre seguridad alcanzó ${(post.vistas / 1000).toFixed(0)}K vistas, mostrando preocupación pública por el tema.`}
                    {post.topico === 'Tecnología' && `El clip sobre ${post.titulo.toLowerCase()} alcanzó ${(post.vistas / 1000).toFixed(0)}K vistas en ${post.redSocial}.`}
                    {!['Deportes', 'Economía', 'Política Nacional', 'Seguridad', 'Tecnología'].includes(post.topico) && `Contenido destacado con ${totalEngagement.toLocaleString()} interacciones totales.`}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
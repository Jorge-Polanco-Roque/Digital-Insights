import { Sparkles, TrendingUp, Hash } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Cell } from 'recharts';
import { topicos, distribucionTopicos, palabrasClavePorTopico, evolucionTopicos, medios } from '../data/mockData';

export default function TopicosLLM() {
  // Preparar datos para el gráfico de comparación entre medios
  const datosComparacion = distribucionTopicos.map(item => ({
    topico: item.topico,
    ...Object.fromEntries(
      medios.map(medio => [medio.name, item[medio.id as keyof typeof item] as number])
    )
  }));

  // Total de posts por tópico
  const totalPorTopico = distribucionTopicos.map(item => ({
    topico: item.topico,
    total: medios.reduce((sum, medio) => sum + (item[medio.id as keyof typeof item] as number), 0)
  })).sort((a, b) => b.total - a.total);

  // Preparar datos de radar para los 3 principales tópicos
  const topTresTopicos = totalPorTopico.slice(0, 3).map(t => t.topico);
  const datosRadar = medios.map(medio => ({
    medio: medio.name,
    ...Object.fromEntries(
      topTresTopicos.map(topico => {
        const item = distribucionTopicos.find(d => d.topico === topico);
        return [topico, item ? item[medio.id as keyof typeof item] : 0];
      })
    )
  }));

  const coloresTopicos = {
    'Deportes': '#3B82F6',
    'Economía': '#10B981',
    'Política Nacional': '#EF4444',
    'Política Internacional': '#F59E0B',
    'Cultura Pop': '#8B5CF6',
    'Seguridad': '#EC4899',
    'Tecnología': '#06B6D4',
    'Espectáculos': '#F97316'
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
            <Sparkles className="size-5 text-white" />
          </div>
          <h2 className="text-slate-900">Clasificación de Tópicos con LLM</h2>
        </div>
        <p className="text-slate-600">
          Sistema de análisis automático que clasifica publicaciones por tema usando inteligencia artificial
        </p>
      </div>

      {/* Insight destacado */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-6 text-white">
        <div className="flex items-start gap-4">
          <Sparkles className="size-8 shrink-0 mt-1" />
          <div>
            <h3 className="mb-2">Insight Automatizado por LLM</h3>
            <p className="text-purple-50 mb-4">
              El análisis de contenido revela que <strong>Política Nacional</strong> es el tópico dominante esta semana con{' '}
              {totalPorTopico[0].total} publicaciones. El Universal publicó 23 notas sobre Política Nacional, 
              dominando la discusión sobre presupuesto 2025 y reforma electoral. La cobertura de{' '}
              <strong>Deportes</strong> tuvo un pico significativo gracias a las semifinales de fútbol, 
              con TV Azteca liderando con 18 publicaciones deportivas que generaron alto engagement.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-lg text-sm">
                Clasificación automática
              </span>
              <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-lg text-sm">
                8 categorías
              </span>
              <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-lg text-sm">
                Análisis semántico
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Frecuencia por tema y evolución */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-200">
          <h3 className="text-slate-900 mb-1">Frecuencia por Tema</h3>
          <p className="text-slate-600 text-sm mb-6">Total de publicaciones clasificadas</p>
          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={totalPorTopico} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis type="number" tick={{ fontSize: 12, fill: '#64748B' }} />
                <YAxis dataKey="topico" type="category" tick={{ fontSize: 12, fill: '#64748B' }} width={150} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: '1px solid #E2E8F0',
                    borderRadius: '12px',
                    padding: '12px'
                  }}
                />
                <Bar dataKey="total" radius={[0, 8, 8, 0]}>
                  {totalPorTopico.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={coloresTopicos[entry.topico as keyof typeof coloresTopicos]}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-200">
          <h3 className="text-slate-900 mb-1">Evolución del Volumen por Tema</h3>
          <p className="text-slate-600 text-sm mb-6">Tendencia semanal de publicaciones</p>
          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={evolucionTopicos}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="semana" tick={{ fontSize: 12, fill: '#64748B' }} />
                <YAxis tick={{ fontSize: 12, fill: '#64748B' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: '1px solid #E2E8F0',
                    borderRadius: '12px',
                    padding: '12px'
                  }}
                />
                <Line type="monotone" dataKey="Deportes" stroke="#3B82F6" strokeWidth={2} />
                <Line type="monotone" dataKey="Economía" stroke="#10B981" strokeWidth={2} />
                <Line type="monotone" dataKey="Política Nacional" stroke="#EF4444" strokeWidth={2} />
                <Line type="monotone" dataKey="Seguridad" stroke="#EC4899" strokeWidth={2} />
                <Line type="monotone" dataKey="Tecnología" stroke="#06B6D4" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Comparación entre medios */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-200">
        <h3 className="text-slate-900 mb-1">Comparación Entre Medios</h3>
        <p className="text-slate-600 text-sm mb-6">Distribución de tópicos por medio de comunicación</p>
        <div className="h-96">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={datosComparacion}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="topico" tick={{ fontSize: 11, fill: '#64748B' }} angle={-15} textAnchor="end" height={80} />
              <YAxis tick={{ fontSize: 12, fill: '#64748B' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  border: '1px solid #E2E8F0',
                  borderRadius: '12px',
                  padding: '12px'
                }}
              />
              {medios.map((medio, index) => (
                <Bar
                  key={medio.id}
                  dataKey={medio.name}
                  stackId="a"
                  fill={medio.color}
                />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="flex flex-wrap gap-3 mt-6 justify-center">
          {medios.map(medio => (
            <div key={medio.id} className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: medio.color }} />
              <span className="text-slate-700 text-sm">{medio.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Radar de top tópicos */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-200">
        <h3 className="text-slate-900 mb-1">Especialización por Medio</h3>
        <p className="text-slate-600 text-sm mb-6">Top 3 tópicos más frecuentes: {topTresTopicos.join(', ')}</p>
        <div className="h-96">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={datosRadar}>
              <PolarGrid stroke="#E2E8F0" />
              <PolarAngleAxis dataKey="medio" tick={{ fontSize: 12, fill: '#64748B' }} />
              <PolarRadiusAxis angle={90} tick={{ fontSize: 12, fill: '#64748B' }} />
              {topTresTopicos.map((topico, index) => (
                <Radar
                  key={topico}
                  name={topico}
                  dataKey={topico}
                  stroke={coloresTopicos[topico as keyof typeof coloresTopicos]}
                  fill={coloresTopicos[topico as keyof typeof coloresTopicos]}
                  fillOpacity={0.2}
                />
              ))}
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Palabras clave por tema */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-200">
        <div className="flex items-center gap-3 mb-6">
          <Hash className="size-5 text-slate-600" />
          <div>
            <h3 className="text-slate-900">Palabras Clave por Tema</h3>
            <p className="text-slate-600 text-sm">Términos más relevantes identificados por el LLM</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {topicos.map((topico) => (
            <div
              key={topico}
              className="p-4 rounded-xl border-2"
              style={{
                borderColor: coloresTopicos[topico as keyof typeof coloresTopicos] + '40',
                backgroundColor: coloresTopicos[topico as keyof typeof coloresTopicos] + '10'
              }}
            >
              <div className="flex items-center gap-2 mb-3">
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: coloresTopicos[topico as keyof typeof coloresTopicos] }}
                />
                <h4
                  className="text-sm"
                  style={{ color: coloresTopicos[topico as keyof typeof coloresTopicos] }}
                >
                  {topico}
                </h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {palabrasClavePorTopico[topico as keyof typeof palabrasClavePorTopico]?.slice(0, 6).map((palabra, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-white/80 rounded-md text-xs text-slate-700"
                  >
                    {palabra}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Insights por tópico */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-5 border border-red-200">
          <div className="flex items-start gap-3">
            <TrendingUp className="size-5 text-red-600 shrink-0 mt-1" />
            <div>
              <h4 className="text-red-900 mb-2">Política Nacional en Auge</h4>
              <p className="text-red-800 text-sm">
                El Universal publicó 23 notas sobre Política Nacional esta semana, dominando la discusión 
                sobre presupuesto 2025. La Jornada también mostró alto volumen con cobertura de reforma electoral 
                y Tren Maya. Los usuarios de TikTok comentaron principalmente sobre corrupción y presupuesto.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-5 border border-blue-200">
          <div className="flex items-start gap-3">
            <TrendingUp className="size-5 text-blue-600 shrink-0 mt-1" />
            <div>
              <h4 className="text-blue-900 mb-2">Deportes Dominan el Engagement</h4>
              <p className="text-blue-800 text-sm">
                TV Azteca lidera en contenido deportivo con 18 publicaciones que generaron engagement excepcional. 
                Las semifinales de fútbol alcanzaron picos de 450K vistas en YouTube. Los formatos de video largo 
                demuestran ser los más efectivos para este tipo de contenido.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-xl p-5 border border-pink-200">
          <div className="flex items-start gap-3">
            <TrendingUp className="size-5 text-pink-600 shrink-0 mt-1" />
            <div>
              <h4 className="text-pink-900 mb-2">Seguridad: Alto Interés Ciudadano</h4>
              <p className="text-pink-800 text-sm">
                Milenio publicó 17 notas sobre seguridad, enfocándose en operativos contra crimen organizado. 
                Los comentarios reflejan escepticismo y preocupación ciudadana. El 54% de las reacciones fueron 
                negativas, indicando desconfianza hacia las autoridades.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-5 border border-cyan-200">
          <div className="flex items-start gap-3">
            <TrendingUp className="size-5 text-cyan-600 shrink-0 mt-1" />
            <div>
              <h4 className="text-cyan-900 mb-2">Tecnología Gana Tracción</h4>
              <p className="text-cyan-800 text-sm">
                Foro TV lidera en contenido tecnológico con 11 publicaciones sobre IA, ChatGPT y gadgets. 
                El tema de inteligencia artificial generó las discusiones más activas. Los formatos cortos 
                en TikTok alcanzaron 498K vistas, resonando con audiencias jóvenes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
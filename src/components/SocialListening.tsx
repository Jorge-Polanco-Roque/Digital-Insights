import { MessageCircle, AlertTriangle, Users, TrendingUp, Smile, Frown, Meh, User } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { comentarios, posts, sentimientoPorRed, medios } from '../data/mockData';

export default function SocialListening() {
  // Análisis de sentimiento general
  const totalComentarios = comentarios.length;
  const comentariosPositivos = comentarios.filter(c => c.sentimiento === 'positivo').length;
  const comentariosNeutrales = comentarios.filter(c => c.sentimiento === 'neutral').length;
  const comentariosNegativos = comentarios.filter(c => c.sentimiento === 'negativo').length;

  const porcentajePositivo = ((comentariosPositivos / totalComentarios) * 100).toFixed(0);
  const porcentajeNeutral = ((comentariosNeutrales / totalComentarios) * 100).toFixed(0);
  const porcentajeNegativo = ((comentariosNegativos / totalComentarios) * 100).toFixed(0);

  // Temas emergentes (simplificado basado en palabras clave)
  const temasEmergentes = [
    { tema: 'Presupuesto 2025', menciones: 45, sentimiento: 'negativo', crecimiento: 23 },
    { tema: 'Corrupción', menciones: 38, sentimiento: 'negativo', crecimiento: 18 },
    { tema: 'Semifinales Fútbol', menciones: 67, sentimiento: 'positivo', crecimiento: 42 },
    { tema: 'Inflación', menciones: 34, sentimiento: 'neutral', crecimiento: 12 },
    { tema: 'Inteligencia Artificial', menciones: 29, sentimiento: 'positivo', crecimiento: 35 },
    { tema: 'Seguridad Nacional', menciones: 52, sentimiento: 'negativo', crecimiento: 28 }
  ];

  // Nivel de polarización por tema
  const polarizacionPorTema = [
    { tema: 'Política', polarizacion: 78 },
    { tema: 'Economía', polarizacion: 45 },
    { tema: 'Deportes', polarizacion: 25 },
    { tema: 'Seguridad', polarizacion: 68 },
    { tema: 'Tecnología', polarizacion: 32 }
  ];

  // Figuras públicas más mencionadas
  const figurasMencionadas = [
    { nombre: 'AMLO', menciones: 156, sentimiento: 'mixto' },
    { nombre: 'Banxico', menciones: 89, sentimiento: 'neutral' },
    { nombre: 'Guillermo Ochoa', menciones: 78, sentimiento: 'positivo' },
    { nombre: 'Henry Martín', menciones: 67, sentimiento: 'positivo' },
    { nombre: 'Guardia Nacional', menciones: 54, sentimiento: 'negativo' }
  ];

  // Comentarios representativos
  const comentariosDestacados = [
    ...comentarios.filter(c => c.sentimiento === 'positivo').slice(0, 2),
    ...comentarios.filter(c => c.sentimiento === 'negativo').slice(0, 2),
    ...comentarios.filter(c => c.sentimiento === 'neutral').slice(0, 1)
  ];

  // Datos para gráfico de sentimiento por red
  const dataSentimientoPorRed = sentimientoPorRed.map(item => ({
    ...item,
    redSocial: item.redSocial.replace('Twitter/X', 'Twitter')
  }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center">
            <MessageCircle className="size-5 text-white" />
          </div>
          <h2 className="text-slate-900">Social Listening de Comentarios</h2>
        </div>
        <p className="text-slate-600">
          Análisis profundo de comentarios y conversaciones generadas por los usuarios
        </p>
      </div>

      {/* Alerta de crisis */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-6 text-white">
        <div className="flex items-start gap-4">
          <AlertTriangle className="size-8 shrink-0 mt-1" />
          <div>
            <h3 className="mb-2">Alerta de Crisis Detectada</h3>
            <p className="text-orange-50 mb-3">
              Reacción negativa del 54% a las notas sobre seguridad publicadas por Milenio. 
              Los comentarios expresan escepticismo sobre operativos anunciados y mencionan frecuentemente 
              "corrupción" y "impunidad". Se recomienda monitoreo cercano y estrategia de comunicación.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-lg text-sm">
                Alta polarización
              </span>
              <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-lg text-sm">
                Menciones: 52
              </span>
              <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-lg text-sm">
                Tendencia: +28%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* KPIs de análisis */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-200">
          <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center mb-3">
            <Smile className="size-5 text-emerald-600" />
          </div>
          <p className="text-slate-600 text-sm mb-1">Sentimiento Positivo</p>
          <p className="text-slate-900 text-3xl">{porcentajePositivo}%</p>
          <p className="text-slate-500 text-xs mt-2">{comentariosPositivos} comentarios</p>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-200">
          <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center mb-3">
            <Meh className="size-5 text-slate-600" />
          </div>
          <p className="text-slate-600 text-sm mb-1">Sentimiento Neutral</p>
          <p className="text-slate-900 text-3xl">{porcentajeNeutral}%</p>
          <p className="text-slate-500 text-xs mt-2">{comentariosNeutrales} comentarios</p>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-200">
          <div className="w-10 h-10 bg-rose-100 rounded-xl flex items-center justify-center mb-3">
            <Frown className="size-5 text-rose-600" />
          </div>
          <p className="text-slate-600 text-sm mb-1">Sentimiento Negativo</p>
          <p className="text-slate-900 text-3xl">{porcentajeNegativo}%</p>
          <p className="text-slate-500 text-xs mt-2">{comentariosNegativos} comentarios</p>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-200">
          <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center mb-3">
            <MessageCircle className="size-5 text-blue-600" />
          </div>
          <p className="text-slate-600 text-sm mb-1">Total Comentarios</p>
          <p className="text-slate-900 text-3xl">{totalComentarios}</p>
          <p className="text-slate-500 text-xs mt-2">Analizados esta semana</p>
        </div>
      </div>

      {/* Sentimiento por red social y Polarización */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-200">
          <h3 className="text-slate-900 mb-1">Análisis de Sentimiento por Red Social</h3>
          <p className="text-slate-600 text-sm mb-6">Distribución porcentual de emociones</p>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dataSentimientoPorRed}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="redSocial" tick={{ fontSize: 12, fill: '#64748B' }} />
                <YAxis tick={{ fontSize: 12, fill: '#64748B' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: '1px solid #E2E8F0',
                    borderRadius: '12px',
                    padding: '12px'
                  }}
                />
                <Bar dataKey="positivo" stackId="a" fill="#10B981" />
                <Bar dataKey="neutral" stackId="a" fill="#94A3B8" />
                <Bar dataKey="negativo" stackId="a" fill="#EF4444" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-6 mt-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="text-slate-700 text-sm">Positivo</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-slate-400" />
              <span className="text-slate-700 text-sm">Neutral</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <span className="text-slate-700 text-sm">Negativo</span>
            </div>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-200">
          <h3 className="text-slate-900 mb-1">Nivel de Polarización por Tema</h3>
          <p className="text-slate-600 text-sm mb-6">Índice de controversia (0-100)</p>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={polarizacionPorTema}>
                <PolarGrid stroke="#E2E8F0" />
                <PolarAngleAxis dataKey="tema" tick={{ fontSize: 12, fill: '#64748B' }} />
                <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fontSize: 12, fill: '#64748B' }} />
                <Radar
                  name="Polarización"
                  dataKey="polarizacion"
                  stroke="#EF4444"
                  fill="#EF4444"
                  fillOpacity={0.4}
                />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-xl">
            <p className="text-red-900 text-sm">
              <strong>Alta polarización detectada:</strong> Política (78%) y Seguridad (68%) 
              muestran niveles críticos de división en opiniones.
            </p>
          </div>
        </div>
      </div>

      {/* Temas emergentes */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-200">
        <h3 className="text-slate-900 mb-1">Temas Emergentes Entre Comentarios</h3>
        <p className="text-slate-600 text-sm mb-6">Conversaciones con mayor crecimiento</p>
        
        <div className="space-y-3">
          {temasEmergentes.map((tema, index) => {
            const colorSentimiento = 
              tema.sentimiento === 'positivo' ? 'emerald' :
              tema.sentimiento === 'negativo' ? 'rose' : 'slate';
            
            return (
              <div
                key={index}
                className="flex items-center gap-4 p-4 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 text-white shrink-0">
                  {index + 1}
                </div>
                
                <div className="flex-1">
                  <p className="text-slate-900 mb-1">{tema.tema}</p>
                  <div className="flex items-center gap-3">
                    <span className={`text-xs px-2 py-1 rounded-md bg-${colorSentimiento}-100 text-${colorSentimiento}-700`}>
                      {tema.sentimiento}
                    </span>
                    <span className="text-slate-500 text-sm">{tema.menciones} menciones</span>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className="flex items-center gap-1 text-emerald-600">
                    <TrendingUp className="size-4" />
                    <span className="text-sm">+{tema.crecimiento}%</span>
                  </div>
                  <p className="text-slate-500 text-xs">vs. semana anterior</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Menciones de figuras públicas */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-200">
        <div className="flex items-center gap-3 mb-6">
          <Users className="size-5 text-slate-600" />
          <div>
            <h3 className="text-slate-900">Menciones de Figuras Públicas</h3>
            <p className="text-slate-600 text-sm">Personalidades más comentadas</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {figurasMencionadas.map((figura, index) => (
            <div
              key={index}
              className="p-4 rounded-xl border border-slate-200 hover:shadow-md transition-shadow text-center"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-3">
                <User className="size-6 text-white" />
              </div>
              <p className="text-slate-900 mb-1">{figura.nombre}</p>
              <p className="text-slate-900 text-2xl mb-1">{figura.menciones}</p>
              <span
                className={`text-xs px-2 py-1 rounded-md ${
                  figura.sentimiento === 'positivo' ? 'bg-emerald-100 text-emerald-700' :
                  figura.sentimiento === 'negativo' ? 'bg-rose-100 text-rose-700' :
                  'bg-slate-100 text-slate-700'
                }`}
              >
                {figura.sentimiento}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Comentarios representativos */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-200">
        <h3 className="text-slate-900 mb-1">Comentarios Representativos</h3>
        <p className="text-slate-600 text-sm mb-6">Ejemplos reales de cada categoría de sentimiento</p>
        
        <div className="space-y-4">
          {comentariosDestacados.map((comentario) => {
            const post = posts.find(p => p.id === comentario.postId);
            const medio = medios.find(m => m.id === post?.medio);
            const bgColor = 
              comentario.sentimiento === 'positivo' ? 'bg-emerald-50 border-emerald-200' :
              comentario.sentimiento === 'negativo' ? 'bg-rose-50 border-rose-200' :
              'bg-slate-50 border-slate-200';
            const iconColor = 
              comentario.sentimiento === 'positivo' ? 'text-emerald-600' :
              comentario.sentimiento === 'negativo' ? 'text-rose-600' :
              'text-slate-600';
            const Icon = 
              comentario.sentimiento === 'positivo' ? Smile :
              comentario.sentimiento === 'negativo' ? Frown : Meh;
            
            return (
              <div
                key={comentario.id}
                className={`p-5 rounded-xl border ${bgColor}`}
              >
                <div className="flex items-start gap-4">
                  <Icon className={`size-6 ${iconColor} shrink-0 mt-1`} />
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <p className="text-slate-900">{comentario.autor}</p>
                      <span className="text-slate-400">·</span>
                      <span
                        className="text-xs px-2 py-1 rounded-md"
                        style={{ backgroundColor: medio?.color + '20', color: medio?.color }}
                      >
                        {medio?.name}
                      </span>
                    </div>
                    <p className="text-slate-700 mb-2">{comentario.texto}</p>
                    <div className="flex items-center gap-4 text-sm text-slate-500">
                      <span>Post: {post?.titulo.substring(0, 50)}...</span>
                      <span>·</span>
                      <span>{comentario.likes} likes</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Clusters de conversación */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-5 border border-blue-200">
          <h4 className="text-blue-900 mb-3">Cluster: Economía Personal</h4>
          <p className="text-blue-800 text-sm mb-4">
            Usuarios de TikTok comentaron principalmente sobre inflación, poder adquisitivo y precios. 
            Sentimiento predominantemente neutral con preocupación por el futuro económico.
          </p>
          <div className="flex flex-wrap gap-2">
            <span className="px-2 py-1 bg-white/60 rounded-md text-xs text-blue-900">inflación</span>
            <span className="px-2 py-1 bg-white/60 rounded-md text-xs text-blue-900">precios</span>
            <span className="px-2 py-1 bg-white/60 rounded-md text-xs text-blue-900">salarios</span>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-5 border border-purple-200">
          <h4 className="text-purple-900 mb-3">Cluster: Política y Corrupción</h4>
          <p className="text-purple-800 text-sm mb-4">
            Conversaciones enfocadas en presupuesto 2025, reforma electoral y corrupción. 
            Alta polarización con 64% de sentimiento negativo en Twitter/X.
          </p>
          <div className="flex flex-wrap gap-2">
            <span className="px-2 py-1 bg-white/60 rounded-md text-xs text-purple-900">presupuesto</span>
            <span className="px-2 py-1 bg-white/60 rounded-md text-xs text-purple-900">corrupción</span>
            <span className="px-2 py-1 bg-white/60 rounded-md text-xs text-purple-900">reforma</span>
          </div>
        </div>

        <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-5 border border-emerald-200">
          <h4 className="text-emerald-900 mb-3">Cluster: Deportes y Pasión</h4>
          <p className="text-emerald-800 text-sm mb-4">
            Discusiones sobre semifinales, jugadores y equipos. Sentimiento mayormente positivo (78%) 
            con alta participación en comentarios de YouTube y Facebook.
          </p>
          <div className="flex flex-wrap gap-2">
            <span className="px-2 py-1 bg-white/60 rounded-md text-xs text-emerald-900">América</span>
            <span className="px-2 py-1 bg-white/60 rounded-md text-xs text-emerald-900">goles</span>
            <span className="px-2 py-1 bg-white/60 rounded-md text-xs text-emerald-900">Ochoa</span>
          </div>
        </div>
      </div>
    </div>
  );
}

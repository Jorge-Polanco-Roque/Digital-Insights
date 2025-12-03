import { Lightbulb, Sparkles, TrendingUp, AlertCircle, Target, Zap } from 'lucide-react';
import { insightsAutomatizados, medios } from '../data/mockData';

export default function InsightsAutomatizados() {
  const insightsDestacados = insightsAutomatizados.filter(i => i.tipo === 'destacado');
  const insightsCrecimiento = insightsAutomatizados.filter(i => i.tipo === 'crecimiento');
  const insightsAlertas = insightsAutomatizados.filter(i => i.tipo === 'alerta');
  const insightsTendencias = insightsAutomatizados.filter(i => i.tipo === 'tendencia');

  const getIcon = (tipo: string) => {
    switch (tipo) {
      case 'destacado': return Target;
      case 'crecimiento': return TrendingUp;
      case 'alerta': return AlertCircle;
      case 'tendencia': return Zap;
      default: return Lightbulb;
    }
  };

  const getColors = (tipo: string) => {
    switch (tipo) {
      case 'destacado':
        return {
          bg: 'from-blue-50 to-cyan-50',
          border: 'border-blue-200',
          icon: 'bg-blue-500',
          text: 'text-blue-900',
          subtext: 'text-blue-800'
        };
      case 'crecimiento':
        return {
          bg: 'from-emerald-50 to-teal-50',
          border: 'border-emerald-200',
          icon: 'bg-emerald-500',
          text: 'text-emerald-900',
          subtext: 'text-emerald-800'
        };
      case 'alerta':
        return {
          bg: 'from-orange-50 to-red-50',
          border: 'border-orange-200',
          icon: 'bg-orange-500',
          text: 'text-orange-900',
          subtext: 'text-orange-800'
        };
      case 'tendencia':
        return {
          bg: 'from-purple-50 to-pink-50',
          border: 'border-purple-200',
          icon: 'bg-purple-500',
          text: 'text-purple-900',
          subtext: 'text-purple-800'
        };
      default:
        return {
          bg: 'from-slate-50 to-gray-50',
          border: 'border-slate-200',
          icon: 'bg-slate-500',
          text: 'text-slate-900',
          subtext: 'text-slate-800'
        };
    }
  };

  const getBadgeImpacto = (impacto: string) => {
    switch (impacto) {
      case 'alto':
        return 'bg-red-100 text-red-700 border-red-300';
      case 'medio':
        return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-300';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl flex items-center justify-center">
            <Lightbulb className="size-5 text-white" />
          </div>
          <h2 className="text-slate-900">Insights Automatizados con LLM</h2>
        </div>
        <p className="text-slate-600">
          Análisis generados por inteligencia artificial para identificar patrones y oportunidades
        </p>
      </div>

      {/* Insight principal destacado */}
      <div className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl p-8 text-white">
        <div className="flex items-start gap-4">
          <Sparkles className="size-10 shrink-0 mt-1" />
          <div>
            <h3 className="mb-3">Resumen Ejecutivo Semanal</h3>
            <p className="text-amber-50 text-lg mb-4">
              Esta semana mostró tres tendencias clave: <strong>TV Azteca</strong> dominó en contenido deportivo 
              con un engagement rate del 4.9% gracias a las semifinales; <strong>El Economista</strong> creció 
              23.6% en TikTok con contenido educativo sobre inflación; y <strong>Twitter/X</strong> generó las 
              discusiones más polarizadas con 44% de sentimiento negativo en temas políticos.
            </p>
            <p className="text-amber-50 text-lg mb-4">
              La mejor oportunidad detectada es expandir formatos cortos (Short/Reel) que representan el 38% 
              del engagement total. Los horarios pico son de 10:00-14:00 hrs con 28 publicaciones promedio.
            </p>
            <div className="flex flex-wrap gap-2 mt-4">
              <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg">
                8 insights generados
              </span>
              <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg">
                Análisis en tiempo real
              </span>
              <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg">
                IA contextual
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Insights destacados */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Target className="size-5 text-blue-600" />
          <h3 className="text-slate-900">Desempeños Destacados</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {insightsDestacados.map((insight) => {
            const colors = getColors(insight.tipo);
            const Icon = getIcon(insight.tipo);
            const medio = insight.medio ? medios.find(m => m.id === insight.medio) : null;
            
            return (
              <div
                key={insight.id}
                className={`bg-gradient-to-br ${colors.bg} rounded-xl p-6 border ${colors.border}`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 ${colors.icon} rounded-xl flex items-center justify-center shrink-0`}>
                    <Icon className="size-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <h4 className={colors.text}>{insight.titulo}</h4>
                      <span className={`px-2 py-1 rounded-md text-xs border ${getBadgeImpacto(insight.impacto)}`}>
                        {insight.impacto === 'alto' ? 'Alto impacto' : 'Medio impacto'}
                      </span>
                    </div>
                    <p className={`${colors.subtext} text-sm mb-3`}>
                      {insight.descripcion}
                    </p>
                    {medio && (
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: medio.color }} />
                        <span className={`${colors.text} text-sm`}>{medio.name}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Insights de crecimiento */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="size-5 text-emerald-600" />
          <h3 className="text-slate-900">Oportunidades de Crecimiento</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {insightsCrecimiento.map((insight) => {
            const colors = getColors(insight.tipo);
            const Icon = getIcon(insight.tipo);
            const medio = insight.medio ? medios.find(m => m.id === insight.medio) : null;
            
            return (
              <div
                key={insight.id}
                className={`bg-gradient-to-br ${colors.bg} rounded-xl p-6 border ${colors.border}`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 ${colors.icon} rounded-xl flex items-center justify-center shrink-0`}>
                    <Icon className="size-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <h4 className={colors.text}>{insight.titulo}</h4>
                      <span className={`px-2 py-1 rounded-md text-xs border ${getBadgeImpacto(insight.impacto)}`}>
                        {insight.impacto === 'alto' ? 'Alto impacto' : 'Medio impacto'}
                      </span>
                    </div>
                    <p className={`${colors.subtext} text-sm mb-3`}>
                      {insight.descripcion}
                    </p>
                    {medio && (
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: medio.color }} />
                        <span className={`${colors.text} text-sm`}>{medio.name}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Alertas */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <AlertCircle className="size-5 text-orange-600" />
          <h3 className="text-slate-900">Alertas y Áreas de Atención</h3>
        </div>
        <div className="space-y-4">
          {insightsAlertas.map((insight) => {
            const colors = getColors(insight.tipo);
            const Icon = getIcon(insight.tipo);
            const medio = insight.medio ? medios.find(m => m.id === insight.medio) : null;
            
            return (
              <div
                key={insight.id}
                className={`bg-gradient-to-br ${colors.bg} rounded-xl p-6 border ${colors.border}`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 ${colors.icon} rounded-xl flex items-center justify-center shrink-0`}>
                    <Icon className="size-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <h4 className={colors.text}>{insight.titulo}</h4>
                      <span className={`px-2 py-1 rounded-md text-xs border ${getBadgeImpacto(insight.impacto)}`}>
                        {insight.impacto === 'alto' ? 'Alto impacto' : 'Medio impacto'}
                      </span>
                    </div>
                    <p className={`${colors.subtext} text-sm mb-3`}>
                      {insight.descripcion}
                    </p>
                    {medio && (
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: medio.color }} />
                        <span className={`${colors.text} text-sm`}>{medio.name}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tendencias emergentes */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Zap className="size-5 text-purple-600" />
          <h3 className="text-slate-900">Tendencias Emergentes</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {insightsTendencias.map((insight) => {
            const colors = getColors(insight.tipo);
            const Icon = getIcon(insight.tipo);
            const medio = insight.medio ? medios.find(m => m.id === insight.medio) : null;
            
            return (
              <div
                key={insight.id}
                className={`bg-gradient-to-br ${colors.bg} rounded-xl p-6 border ${colors.border}`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 ${colors.icon} rounded-xl flex items-center justify-center shrink-0`}>
                    <Icon className="size-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <h4 className={colors.text}>{insight.titulo}</h4>
                      <span className={`px-2 py-1 rounded-md text-xs border ${getBadgeImpacto(insight.impacto)}`}>
                        {insight.impacto === 'alto' ? 'Alto impacto' : 'Medio impacto'}
                      </span>
                    </div>
                    <p className={`${colors.subtext} text-sm mb-3`}>
                      {insight.descripcion}
                    </p>
                    {medio && (
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: medio.color }} />
                        <span className={`${colors.text} text-sm`}>{medio.name}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recomendaciones adicionales */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-200">
        <div className="flex items-center gap-3 mb-6">
          <Lightbulb className="size-6 text-amber-600" />
          <h3 className="text-slate-900">Recomendaciones Estratégicas</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-slate-900 mb-3">Para Maximizar Engagement:</h4>
            <ul className="space-y-2">
              <li className="flex items-start gap-2 text-slate-700">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0" />
                <span className="text-sm">
                  Priorizar formatos Short y Reel que generan 38% del engagement total
                </span>
              </li>
              <li className="flex items-start gap-2 text-slate-700">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0" />
                <span className="text-sm">
                  Publicar entre 10:00-14:00 hrs cuando la audiencia está más activa
                </span>
              </li>
              <li className="flex items-start gap-2 text-slate-700">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0" />
                <span className="text-sm">
                  Expandir contenido educativo en TikTok siguiendo el éxito de El Economista
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-slate-900 mb-3">Para Mitigar Riesgos:</h4>
            <ul className="space-y-2">
              <li className="flex items-start gap-2 text-slate-700">
                <div className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-2 shrink-0" />
                <span className="text-sm">
                  Monitorear sentimiento en temas de seguridad que muestran 54% negatividad
                </span>
              </li>
              <li className="flex items-start gap-2 text-slate-700">
                <div className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-2 shrink-0" />
                <span className="text-sm">
                  Desarrollar estrategia de moderación para Twitter/X con alta polarización
                </span>
              </li>
              <li className="flex items-start gap-2 text-slate-700">
                <div className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-2 shrink-0" />
                <span className="text-sm">
                  Implementar respuestas rápidas ante alertas de crisis detectadas
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-slate-900 mb-3">Oportunidades de Contenido:</h4>
            <ul className="space-y-2">
              <li className="flex items-start gap-2 text-slate-700">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                <span className="text-sm">
                  Amplificar cobertura de tecnología e IA que crece 35% semana a semana
                </span>
              </li>
              <li className="flex items-start gap-2 text-slate-700">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                <span className="text-sm">
                  Crear series educativas sobre economía para audiencias jóvenes
                </span>
              </li>
              <li className="flex items-start gap-2 text-slate-700">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                <span className="text-sm">
                  Desarrollar contenido interactivo para incrementar tiempo de permanencia
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-slate-900 mb-3">Benchmarking Competitivo:</h4>
            <ul className="space-y-2">
              <li className="flex items-start gap-2 text-slate-700">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-2 shrink-0" />
                <span className="text-sm">
                  TV Azteca lidera en video largo - adaptar esta estrategia para otros medios
                </span>
              </li>
              <li className="flex items-start gap-2 text-slate-700">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-2 shrink-0" />
                <span className="text-sm">
                  El Universal destaca en contenido cultural - nicho con bajo engagement pero alta calidad
                </span>
              </li>
              <li className="flex items-start gap-2 text-slate-700">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-2 shrink-0" />
                <span className="text-sm">
                  La Jornada domina política - considerar diversificar tópicos para balance
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Metodología */}
      <div className="bg-gradient-to-r from-slate-50 to-gray-50 rounded-xl p-6 border border-slate-200">
        <h4 className="text-slate-900 mb-3">Metodología de Análisis</h4>
        <p className="text-slate-700 text-sm mb-4">
          Los insights son generados mediante un sistema de inteligencia artificial que analiza múltiples 
          dimensiones del contenido: engagement rate, sentimiento de comentarios, tendencias temporales, 
          palabras clave, distribución de formatos y comparación entre medios. El modelo LLM procesa 
          datos en tiempo real y genera recomendaciones contextuales en español profesional.
        </p>
        <div className="flex flex-wrap gap-2">
          <span className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-xs text-slate-700">
            Análisis semántico
          </span>
          <span className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-xs text-slate-700">
            Detección de patrones
          </span>
          <span className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-xs text-slate-700">
            Predicción de tendencias
          </span>
          <span className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-xs text-slate-700">
            Clustering de temas
          </span>
          <span className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-xs text-slate-700">
            Análisis de sentimiento
          </span>
        </div>
      </div>
    </div>
  );
}

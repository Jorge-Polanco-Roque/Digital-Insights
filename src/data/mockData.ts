// Datos dummy para Radar Social MX

export const medios = [
  { id: 'lajornada', name: 'La Jornada', color: '#E63946' },
  { id: 'tvazteca', name: 'TV Azteca', color: '#457B9D' },
  { id: 'eluniversal', name: 'El Universal', color: '#1D3557' },
  { id: 'eleconomista', name: 'El Economista', color: '#2A9D8F' },
  { id: 'milenio', name: 'Milenio', color: '#E76F51' },
  { id: 'forotv', name: 'Foro TV', color: '#F4A261' }
];

export const redesSociales = [
  { id: 'facebook', name: 'Facebook', icon: 'Facebook' },
  { id: 'youtube', name: 'YouTube', icon: 'Youtube' },
  { id: 'tiktok', name: 'TikTok', icon: 'Music' },
  { id: 'instagram', name: 'Instagram', icon: 'Instagram' },
  { id: 'twitter', name: 'Twitter/X', icon: 'Twitter' }
];

export const topicos = [
  'Deportes',
  'Economía',
  'Política Nacional',
  'Política Internacional',
  'Cultura Pop',
  'Seguridad',
  'Tecnología',
  'Espectáculos'
];

export const formatos = ['Video', 'Imagen', 'Nota', 'Reel', 'Short'];

// Posts dummy
export const posts = [
  // La Jornada - Últimos 7 días
  { id: 1, medio: 'lajornada', redSocial: 'facebook', titulo: 'Inflación baja a 3.8%, reporta Banxico', topico: 'Economía', formato: 'Nota', likes: 2340, comentarios: 156, shares: 89, vistas: 45000, engagement: 5.8, fecha: '2025-11-27', hora: 9 },
  { id: 2, medio: 'lajornada', redSocial: 'twitter', titulo: 'Gobierno anuncia nuevo plan de seguridad en la frontera', topico: 'Seguridad', formato: 'Nota', likes: 1890, comentarios: 234, shares: 145, vistas: 38000, engagement: 6.2, fecha: '2025-11-26', hora: 14 },
  { id: 3, medio: 'lajornada', redSocial: 'instagram', titulo: 'Manifestación por derechos laborales en el Zócalo', topico: 'Política Nacional', formato: 'Imagen', likes: 3200, comentarios: 187, shares: 92, vistas: 52000, engagement: 6.7, fecha: '2025-11-25', hora: 16 },
  { id: 4, medio: 'lajornada', redSocial: 'tiktok', titulo: 'Presupuesto 2025: ¿Qué significa para ti?', topico: 'Política Nacional', formato: 'Short', likes: 8900, comentarios: 456, shares: 234, vistas: 350000, engagement: 2.8, fecha: '2025-11-24', hora: 11 },
  { id: 5, medio: 'lajornada', redSocial: 'youtube', titulo: 'Análisis completo sobre reforma electoral', topico: 'Política Nacional', formato: 'Video', likes: 4500, comentarios: 389, shares: 167, vistas: 125000, engagement: 4.0, fecha: '2025-11-23', hora: 19 },
  
  // TV Azteca - Últimos 7 días
  { id: 6, medio: 'tvazteca', redSocial: 'facebook', titulo: 'América vence 3-1 en semifinales', topico: 'Deportes', formato: 'Video', likes: 12400, comentarios: 789, shares: 456, vistas: 280000, engagement: 4.8, fecha: '2025-11-27', hora: 22 },
  { id: 7, medio: 'tvazteca', redSocial: 'youtube', titulo: 'Resumen del partido: Chivas vs Pumas', topico: 'Deportes', formato: 'Video', likes: 18900, comentarios: 1234, shares: 678, vistas: 450000, engagement: 4.6, fecha: '2025-11-26', hora: 21 },
  { id: 8, medio: 'tvazteca', redSocial: 'instagram', titulo: 'Entrevista exclusiva con Guillermo Ochoa', topico: 'Deportes', formato: 'Reel', likes: 15600, comentarios: 567, shares: 234, vistas: 380000, engagement: 4.3, fecha: '2025-11-25', hora: 18 },
  { id: 9, medio: 'tvazteca', redSocial: 'tiktok', titulo: 'Los mejores goles de la jornada', topico: 'Deportes', formato: 'Short', likes: 23400, comentarios: 890, shares: 567, vistas: 620000, engagement: 4.0, fecha: '2025-11-24', hora: 20 },
  { id: 10, medio: 'tvazteca', redSocial: 'twitter', titulo: 'ÚLTIMA HORA: Cruz Azul confirma nuevo entrenador', topico: 'Deportes', formato: 'Nota', likes: 8900, comentarios: 456, shares: 289, vistas: 190000, engagement: 5.1, fecha: '2025-11-23', hora: 15 },
  
  // El Universal - Últimos 7 días
  { id: 11, medio: 'eluniversal', redSocial: 'facebook', titulo: 'Reunión bilateral México-Estados Unidos en la ONU', topico: 'Política Internacional', formato: 'Nota', likes: 3400, comentarios: 267, shares: 134, vistas: 67000, engagement: 6.0, fecha: '2025-11-27', hora: 8 },
  { id: 12, medio: 'eluniversal', redSocial: 'twitter', titulo: 'Congreso aprueba reforma en materia de salud', topico: 'Política Nacional', formato: 'Nota', likes: 2890, comentarios: 345, shares: 178, vistas: 58000, engagement: 5.9, fecha: '2025-11-26', hora: 13 },
  { id: 13, medio: 'eluniversal', redSocial: 'instagram', titulo: 'Descubren nueva zona arqueológica en Chiapas', topico: 'Cultura Pop', formato: 'Imagen', likes: 5600, comentarios: 234, shares: 167, vistas: 89000, engagement: 6.8, fecha: '2025-11-25', hora: 10 },
  { id: 14, medio: 'eluniversal', redSocial: 'youtube', titulo: 'Explicamos la crisis migratoria en la frontera sur', topico: 'Política Nacional', formato: 'Video', likes: 6700, comentarios: 489, shares: 234, vistas: 145000, engagement: 4.7, fecha: '2025-11-24', hora: 17 },
  { id: 15, medio: 'eluniversal', redSocial: 'tiktok', titulo: 'Datos curiosos sobre la historia de México', topico: 'Cultura Pop', formato: 'Short', likes: 12300, comentarios: 567, shares: 289, vistas: 290000, engagement: 4.3, fecha: '2025-11-23', hora: 12 },
  
  // El Economista - Últimos 7 días
  { id: 16, medio: 'eleconomista', redSocial: 'facebook', titulo: 'Bolsa Mexicana cierra con ganancias del 1.2%', topico: 'Economía', formato: 'Nota', likes: 1890, comentarios: 89, shares: 56, vistas: 34000, engagement: 6.0, fecha: '2025-11-27', hora: 17 },
  { id: 17, medio: 'eleconomista', redSocial: 'twitter', titulo: 'Peso mexicano se fortalece frente al dólar', topico: 'Economía', formato: 'Nota', likes: 2340, comentarios: 123, shares: 78, vistas: 42000, engagement: 6.0, fecha: '2025-11-26', hora: 10 },
  { id: 18, medio: 'eleconomista', redSocial: 'tiktok', titulo: 'Cómo funciona realmente la inflación (explicado simple)', topico: 'Economía', formato: 'Short', likes: 18900, comentarios: 678, shares: 456, vistas: 480000, engagement: 3.3, fecha: '2025-11-25', hora: 14 },
  { id: 19, medio: 'eleconomista', redSocial: 'instagram', titulo: 'Infografía: El precio del dólar esta semana', topico: 'Economía', formato: 'Imagen', likes: 4500, comentarios: 167, shares: 89, vistas: 78000, engagement: 6.1, fecha: '2025-11-24', hora: 9 },
  { id: 20, medio: 'eleconomista', redSocial: 'youtube', titulo: 'Análisis: Perspectivas económicas para 2026', topico: 'Economía', formato: 'Video', likes: 3200, comentarios: 234, shares: 123, vistas: 98000, engagement: 3.6, fecha: '2025-11-23', hora: 16 },
  
  // Milenio - Últimos 7 días
  { id: 21, medio: 'milenio', redSocial: 'facebook', titulo: 'Operativo contra el crimen organizado en Sinaloa', topico: 'Seguridad', formato: 'Nota', likes: 4500, comentarios: 567, shares: 289, vistas: 89000, engagement: 6.5, fecha: '2025-11-27', hora: 7 },
  { id: 22, medio: 'milenio', redSocial: 'twitter', titulo: 'Detienen a presunto líder de célula criminal en CDMX', topico: 'Seguridad', formato: 'Nota', likes: 5600, comentarios: 678, shares: 345, vistas: 102000, engagement: 6.6, fecha: '2025-11-26', hora: 12 },
  { id: 23, medio: 'milenio', redSocial: 'instagram', titulo: 'Así trabaja la Guardia Nacional en la frontera', topico: 'Seguridad', formato: 'Reel', likes: 7800, comentarios: 456, shares: 234, vistas: 178000, engagement: 4.7, fecha: '2025-11-25', hora: 15 },
  { id: 24, medio: 'milenio', redSocial: 'youtube', titulo: 'Reportaje especial: La lucha contra el narcotráfico', topico: 'Seguridad', formato: 'Video', likes: 8900, comentarios: 789, shares: 456, vistas: 234000, engagement: 4.2, fecha: '2025-11-24', hora: 20 },
  { id: 25, medio: 'milenio', redSocial: 'tiktok', titulo: 'Medidas de seguridad que debes conocer', topico: 'Seguridad', formato: 'Short', likes: 11200, comentarios: 456, shares: 234, vistas: 267000, engagement: 4.4, fecha: '2025-11-23', hora: 13 },
  
  // Foro TV - Últimos 7 días
  { id: 26, medio: 'forotv', redSocial: 'facebook', titulo: 'TikTok viraliza clip sobre inteligencia artificial', topico: 'Tecnología', formato: 'Video', likes: 6700, comentarios: 345, shares: 189, vistas: 145000, engagement: 5.1, fecha: '2025-11-27', hora: 11 },
  { id: 27, medio: 'forotv', redSocial: 'twitter', titulo: 'Nuevo iPhone presenta fallas en México', topico: 'Tecnología', formato: 'Nota', likes: 4500, comentarios: 289, shares: 145, vistas: 89000, engagement: 5.5, fecha: '2025-11-26', hora: 16 },
  { id: 28, medio: 'forotv', redSocial: 'youtube', titulo: 'Debate: ¿La IA reemplazará a los periodistas?', topico: 'Tecnología', formato: 'Video', likes: 5600, comentarios: 678, shares: 289, vistas: 178000, engagement: 3.7, fecha: '2025-11-25', hora: 19 },
  { id: 29, medio: 'forotv', redSocial: 'instagram', titulo: 'Así funciona ChatGPT (explicación visual)', topico: 'Tecnología', formato: 'Reel', likes: 8900, comentarios: 456, shares: 234, vistas: 198000, engagement: 4.3, fecha: '2025-11-24', hora: 13 },
  { id: 30, medio: 'forotv', redSocial: 'tiktok', titulo: 'Los gadgets más innovadores del año', topico: 'Tecnología', formato: 'Short', likes: 15600, comentarios: 567, shares: 345, vistas: 389000, engagement: 4.0, fecha: '2025-11-23', hora: 14 },

  // Posts adicionales - Últimos 30 días
  { id: 31, medio: 'lajornada', redSocial: 'facebook', titulo: 'AMLO inaugura tramo del Tren Maya', topico: 'Política Nacional', formato: 'Imagen', likes: 5600, comentarios: 789, shares: 345, vistas: 112000, engagement: 6.8, fecha: '2025-11-15', hora: 10 },
  { id: 32, medio: 'tvazteca', redSocial: 'instagram', titulo: 'Shakira anuncia concierto en México', topico: 'Espectáculos', formato: 'Imagen', likes: 28900, comentarios: 1456, shares: 789, vistas: 567000, engagement: 5.5, fecha: '2025-11-14', hora: 14 },
  { id: 33, medio: 'eluniversal', redSocial: 'twitter', titulo: 'Caen temperaturas en el norte del país', topico: 'Cultura Pop', formato: 'Nota', likes: 2340, comentarios: 134, shares: 67, vistas: 45000, engagement: 5.6, fecha: '2025-11-10', hora: 7 },
  { id: 34, medio: 'eleconomista', redSocial: 'facebook', titulo: 'Crece inversión extranjera directa en México', topico: 'Economía', formato: 'Nota', likes: 1890, comentarios: 89, shares: 45, vistas: 34000, engagement: 5.9, fecha: '2025-11-08', hora: 11 },
  { id: 35, medio: 'milenio', redSocial: 'youtube', titulo: 'Especial: El huracán Norma y su impacto', topico: 'Cultura Pop', formato: 'Video', likes: 12300, comentarios: 890, shares: 456, vistas: 345000, engagement: 3.9, fecha: '2025-11-05', hora: 20 },
  { id: 36, medio: 'forotv', redSocial: 'tiktok', titulo: 'Robots humanoides llegan a México', topico: 'Tecnología', formato: 'Short', likes: 19800, comentarios: 678, shares: 456, vistas: 498000, engagement: 4.3, fecha: '2025-11-03', hora: 15 },
  { id: 37, medio: 'lajornada', redSocial: 'youtube', titulo: 'Mesa redonda: Crisis climática en México', topico: 'Política Nacional', formato: 'Video', likes: 3400, comentarios: 234, shares: 123, vistas: 89000, engagement: 4.2, fecha: '2025-11-02', hora: 18 },
  { id: 38, medio: 'tvazteca', redSocial: 'facebook', titulo: 'Tigres clasifica a la final del torneo', topico: 'Deportes', formato: 'Nota', likes: 15600, comentarios: 1123, shares: 567, vistas: 298000, engagement: 5.7, fecha: '2025-11-01', hora: 22 },
  
  // Posts adicionales - Últimos 90 días
  { id: 39, medio: 'eluniversal', redSocial: 'instagram', titulo: 'Museo Nacional presenta nueva exposición', topico: 'Cultura Pop', formato: 'Imagen', likes: 4500, comentarios: 189, shares: 89, vistas: 78000, engagement: 6.2, fecha: '2025-10-20', hora: 12 },
  { id: 40, medio: 'eleconomista', redSocial: 'twitter', titulo: 'Banxico mantiene tasa de interés en 11%', topico: 'Economía', formato: 'Nota', likes: 2890, comentarios: 167, shares: 89, vistas: 56000, engagement: 5.6, fecha: '2025-10-15', hora: 13 },
  { id: 41, medio: 'milenio', redSocial: 'facebook', titulo: 'Capturan a líder de la delincuencia organizada', topico: 'Seguridad', formato: 'Nota', likes: 6700, comentarios: 890, shares: 456, vistas: 134000, engagement: 6.3, fecha: '2025-10-08', hora: 8 },
  { id: 42, medio: 'forotv', redSocial: 'youtube', titulo: 'Especial: El futuro de la tecnología en México', topico: 'Tecnología', formato: 'Video', likes: 7800, comentarios: 567, shares: 345, vistas: 189000, engagement: 4.1, fecha: '2025-09-25', hora: 19 },
];

// Comentarios dummy
export const comentarios = [
  // Comentarios sobre inflación
  { id: 1, postId: 1, autor: 'María González', texto: 'Por fin baja la inflación, ya era hora', sentimiento: 'positivo', likes: 23 },
  { id: 2, postId: 1, autor: 'Carlos Ramírez', texto: 'No lo creo, en el súper todo sigue carísimo', sentimiento: 'negativo', likes: 45 },
  { id: 3, postId: 1, autor: 'Ana López', texto: 'Los datos de Banxico siempre son dudosos', sentimiento: 'negativo', likes: 12 },
  { id: 4, postId: 1, autor: 'Pedro Martínez', texto: 'Esperemos que siga bajando', sentimiento: 'neutral', likes: 8 },
  
  // Comentarios sobre seguridad
  { id: 5, postId: 2, autor: 'Luis Hernández', texto: 'Ya hemos escuchado esto mil veces y nada cambia', sentimiento: 'negativo', likes: 67 },
  { id: 6, postId: 2, autor: 'Sofia Torres', texto: 'Ojalá ahora sí funcione el plan', sentimiento: 'neutral', likes: 34 },
  { id: 7, postId: 2, autor: 'Jorge Castro', texto: 'Pura propaganda, la inseguridad sigue igual', sentimiento: 'negativo', likes: 89 },
  
  // Comentarios sobre presupuesto
  { id: 8, postId: 4, autor: 'Diana Ruiz', texto: 'Excelente explicación, muy claro', sentimiento: 'positivo', likes: 156 },
  { id: 9, postId: 4, autor: 'Roberto Sánchez', texto: 'El presupuesto solo beneficia a unos cuantos', sentimiento: 'negativo', likes: 78 },
  { id: 10, postId: 4, autor: 'Laura Mendez', texto: 'Me preocupa el tema de corrupción', sentimiento: 'negativo', likes: 92 },
  { id: 11, postId: 4, autor: 'Miguel Ángel', texto: 'Muy educativo este TikTok', sentimiento: 'positivo', likes: 45 },
  
  // Comentarios sobre fútbol
  { id: 12, postId: 6, autor: 'Juan Pérez', texto: '¡VAMOS AMÉRICA! 💙💛', sentimiento: 'positivo', likes: 234 },
  { id: 13, postId: 6, autor: 'Ricardo Flores', texto: 'El mejor equipo de México', sentimiento: 'positivo', likes: 189 },
  { id: 14, postId: 6, autor: 'Eduardo Vega', texto: 'Partidazo! Henry Martín imparable', sentimiento: 'positivo', likes: 167 },
  { id: 15, postId: 6, autor: 'Fernanda Silva', texto: 'Merecida victoria', sentimiento: 'positivo', likes: 98 },
  
  // Comentarios sobre economía TikTok
  { id: 16, postId: 18, autor: 'Joven Económico', texto: 'Ahora sí entendí la inflación, gracias!', sentimiento: 'positivo', likes: 456 },
  { id: 17, postId: 18, autor: 'Estudiante MX', texto: 'Deberían enseñar esto en las escuelas', sentimiento: 'positivo', likes: 389 },
  { id: 18, postId: 18, autor: 'Andrea Campos', texto: 'Muy útil para mi tarea de economía', sentimiento: 'positivo', likes: 234 },
  
  // Comentarios sobre seguridad Milenio
  { id: 19, postId: 21, autor: 'Ciudadano Preocupado', texto: 'La situación en Sinaloa es terrible', sentimiento: 'negativo', likes: 123 },
  { id: 20, postId: 21, autor: 'Rosa Jiménez', texto: 'Apoyo total a las fuerzas de seguridad', sentimiento: 'positivo', likes: 78 },
  { id: 21, postId: 22, autor: 'Alberto Morales', texto: 'Bien por la captura pero falta mucho por hacer', sentimiento: 'neutral', likes: 56 },
  { id: 22, postId: 22, autor: 'Patricia Núñez', texto: 'La corrupción permite que salgan libres luego', sentimiento: 'negativo', likes: 145 },
  
  // Comentarios sobre IA
  { id: 23, postId: 26, autor: 'TechEnthusiast', texto: 'La IA va a cambiar todo', sentimiento: 'positivo', likes: 234 },
  { id: 24, postId: 26, autor: 'María Tech', texto: 'Impresionante el avance tecnológico', sentimiento: 'positivo', likes: 167 },
  { id: 25, postId: 28, autor: 'Periodista Digital', texto: 'La IA es una herramienta, no un reemplazo', sentimiento: 'neutral', likes: 289 },
  { id: 26, postId: 28, autor: 'Carlos Editor', texto: 'Me preocupa el futuro del periodismo', sentimiento: 'negativo', likes: 123 },
];

// Métricas generales por medio
export const metricasPorMedio = {
  lajornada: {
    totalPublicaciones: 52,
    totalEngagement: 145000,
    engagementRate: 5.8,
    alcanceTotal: 2340000,
    mejorRedSocial: 'TikTok',
    mejorFormato: 'Short',
    crecimientoSemanal: 12.3
  },
  tvazteca: {
    totalPublicaciones: 48,
    totalEngagement: 289000,
    engagementRate: 4.9,
    alcanceTotal: 4560000,
    mejorRedSocial: 'YouTube',
    mejorFormato: 'Video',
    crecimientoSemanal: 18.7
  },
  eluniversal: {
    totalPublicaciones: 56,
    totalEngagement: 178000,
    engagementRate: 6.1,
    alcanceTotal: 2890000,
    mejorRedSocial: 'Instagram',
    mejorFormato: 'Imagen',
    crecimientoSemanal: 8.4
  },
  eleconomista: {
    totalPublicaciones: 45,
    totalEngagement: 98000,
    engagementRate: 5.2,
    alcanceTotal: 1560000,
    mejorRedSocial: 'TikTok',
    mejorFormato: 'Short',
    crecimientoSemanal: 23.6
  },
  milenio: {
    totalPublicaciones: 51,
    totalEngagement: 198000,
    engagementRate: 5.9,
    alcanceTotal: 3120000,
    mejorRedSocial: 'Facebook',
    mejorFormato: 'Nota',
    crecimientoSemanal: -3.2
  },
  forotv: {
    totalPublicaciones: 43,
    totalEngagement: 167000,
    engagementRate: 4.5,
    alcanceTotal: 2230000,
    mejorRedSocial: 'TikTok',
    mejorFormato: 'Short',
    crecimientoSemanal: 15.8
  }
};

// Distribución de tópicos
export const distribucionTopicos = [
  { topico: 'Deportes', lajornada: 5, tvazteca: 18, eluniversal: 4, eleconomista: 2, milenio: 6, forotv: 3 },
  { topico: 'Economía', lajornada: 8, tvazteca: 3, eluniversal: 7, eleconomista: 22, milenio: 5, forotv: 4 },
  { topico: 'Política Nacional', lajornada: 23, tvazteca: 5, eluniversal: 19, eleconomista: 6, milenio: 12, forotv: 8 },
  { topico: 'Política Internacional', lajornada: 6, tvazteca: 2, eluniversal: 12, eleconomista: 4, milenio: 4, forotv: 5 },
  { topico: 'Cultura Pop', lajornada: 4, tvazteca: 6, eluniversal: 8, eleconomista: 1, milenio: 3, forotv: 4 },
  { topico: 'Seguridad', lajornada: 4, tvazteca: 3, eluniversal: 4, eleconomista: 2, milenio: 17, forotv: 6 },
  { topico: 'Tecnología', lajornada: 1, tvazteca: 4, eluniversal: 1, eleconomista: 5, milenio: 2, forotv: 11 },
  { topico: 'Espectáculos', lajornada: 1, tvazteca: 7, eluniversal: 1, eleconomista: 3, milenio: 2, forotv: 2 }
];

// Insights generados por LLM
export const insightsAutomatizados = [
  {
    id: 1,
    titulo: 'TV Azteca domina en contenido deportivo',
    descripcion: 'Esta semana TV Azteca tuvo un pico de engagement debido a contenido de deportes, especialmente por la cobertura de semifinales que generó 450K vistas en YouTube. El formato de video largo demuestra ser el más efectivo para este medio.',
    tipo: 'destacado',
    medio: 'tvazteca',
    impacto: 'alto'
  },
  {
    id: 2,
    titulo: 'El Economista aumenta conversación en TikTok',
    descripcion: 'El Economista aumentó conversación en TikTok gracias a clips explicativos sobre inflación que alcanzaron 480K vistas. El contenido educativo en formato corto resuena fuertemente con audiencias jóvenes, logrando 3.3% de engagement.',
    tipo: 'crecimiento',
    medio: 'eleconomista',
    impacto: 'alto'
  },
  {
    id: 3,
    titulo: 'Polarización en temas políticos en Twitter/X',
    descripcion: 'Twitter/X generó las discusiones más polarizadas en temas de política nacional. El 64% de los comentarios sobre presupuesto 2025 y reforma electoral muestran sentimiento negativo, indicando alta controversia.',
    tipo: 'alerta',
    medio: null,
    impacto: 'medio'
  },
  {
    id: 4,
    titulo: 'La Jornada lidera cobertura política',
    descripcion: 'La Jornada publicó 23 notas sobre Política Nacional esta semana, dominando la discusión sobre presupuesto 2025 y reforma electoral. Su engagement rate de 5.8% está por encima del promedio del sector.',
    tipo: 'destacado',
    medio: 'lajornada',
    impacto: 'alto'
  },
  {
    id: 5,
    titulo: 'Milenio enfrenta reacción negativa en seguridad',
    descripcion: 'Reacción negativa del 54% a las notas sobre seguridad publicadas por Milenio. Los usuarios expresan escepticismo sobre los operativos anunciados, reflejando desconfianza hacia las autoridades.',
    tipo: 'alerta',
    medio: 'milenio',
    impacto: 'medio'
  },
  {
    id: 6,
    titulo: 'Contenido de Tecnología gana tracción',
    descripcion: 'Foro TV lidera en contenido tecnológico con 11 publicaciones que generaron 167K de engagement total. El tema de inteligencia artificial es el más comentado, con especial interés en ChatGPT y automatización.',
    tipo: 'tendencia',
    medio: 'forotv',
    impacto: 'medio'
  },
  {
    id: 7,
    titulo: 'Formatos cortos dominan el engagement',
    descripcion: 'Los formatos Short y Reel representan el 38% de todo el engagement esta semana. TikTok e Instagram muestran tasas de interacción superiores al 4.5%, superando a Facebook y Twitter/X.',
    tipo: 'tendencia',
    medio: null,
    impacto: 'alto'
  },
  {
    id: 8,
    titulo: 'El Universal destaca en contenido cultural',
    descripcion: 'El Universal generó alto engagement con contenido cultural y arqueológico. La nota sobre zona arqueológica en Chiapas alcanzó 6.8% de engagement, el más alto de la semana en Instagram.',
    tipo: 'destacado',
    medio: 'eluniversal',
    impacto: 'medio'
  }
];

// Análisis de sentimiento por red social
export const sentimientoPorRed = [
  { redSocial: 'Facebook', positivo: 34, neutral: 42, negativo: 24 },
  { redSocial: 'YouTube', positivo: 38, neutral: 45, negativo: 17 },
  { redSocial: 'TikTok', positivo: 52, neutral: 36, negativo: 12 },
  { redSocial: 'Instagram', positivo: 46, neutral: 41, negativo: 13 },
  { redSocial: 'Twitter/X', positivo: 22, neutral: 34, negativo: 44 }
];

// Palabras clave por tópico
export const palabrasClavePorTopico = {
  'Deportes': ['fútbol', 'América', 'Chivas', 'goles', 'semifinales', 'victoria', 'Ochoa', 'entrenador'],
  'Economía': ['inflación', 'Banxico', 'dólar', 'peso', 'inversión', 'bolsa', 'tasa', 'economía'],
  'Política Nacional': ['presupuesto', 'reforma', 'gobierno', 'congreso', 'AMLO', 'Tren Maya', 'electoral', 'salud'],
  'Política Internacional': ['ONU', 'México', 'Estados Unidos', 'bilateral', 'migratoria', 'frontera'],
  'Cultura Pop': ['arqueología', 'Chiapas', 'museo', 'exposición', 'clima', 'huracán', 'temperatura'],
  'Seguridad': ['operativo', 'Sinaloa', 'CDMX', 'crimen', 'organizado', 'Guardia Nacional', 'narcotráfico', 'corrupción'],
  'Tecnología': ['IA', 'ChatGPT', 'TikTok', 'iPhone', 'inteligencia artificial', 'robots', 'gadgets', 'innovación'],
  'Espectáculos': ['Shakira', 'concierto', 'México', 'artista', 'show']
};

// Datos para gráficos de tiempo (publicaciones por hora)
export const publicacionesPorHora = [
  { hora: '00:00', cantidad: 2 },
  { hora: '03:00', cantidad: 1 },
  { hora: '06:00', cantidad: 4 },
  { hora: '07:00', cantidad: 8 },
  { hora: '08:00', cantidad: 12 },
  { hora: '09:00', cantidad: 18 },
  { hora: '10:00', cantidad: 22 },
  { hora: '11:00', cantidad: 25 },
  { hora: '12:00', cantidad: 28 },
  { hora: '13:00', cantidad: 24 },
  { hora: '14:00', cantidad: 26 },
  { hora: '15:00', cantidad: 20 },
  { hora: '16:00', cantidad: 22 },
  { hora: '17:00', cantidad: 19 },
  { hora: '18:00', cantidad: 23 },
  { hora: '19:00', cantidad: 21 },
  { hora: '20:00', cantidad: 18 },
  { hora: '21:00', cantidad: 15 },
  { hora: '22:00', cantidad: 14 },
  { hora: '23:00', cantidad: 8 }
];

// Evolución semanal por tópico
export const evolucionTopicos = [
  { semana: 'Sem 1', Deportes: 45, Economía: 38, 'Política Nacional': 62, Seguridad: 41, Tecnología: 28 },
  { semana: 'Sem 2', Deportes: 52, Economía: 42, 'Política Nacional': 58, Seguridad: 45, Tecnología: 32 },
  { semana: 'Sem 3', Deportes: 48, Economía: 51, 'Política Nacional': 71, Seguridad: 39, Tecnología: 35 },
  { semana: 'Sem 4', Deportes: 61, Economía: 48, 'Política Nacional': 67, Seguridad: 52, Tecnología: 41 }
];
export const experiencesNamespace = {
  es: {
    'experiences.eyebrow': 'EXPERIENCIAS',
    'experiences.heading': 'Lo que el valle ofrece',
    'experiences.intro':
      'Cada experiencia es guiada por alguien de la comunidad. No son tours — son mornings y tardes que no vas a olvidar.',
    'trek.eyebrow': 'VALLE SAGRADO',
    'trek.heading': 'Caminata al amanecer',
    'trek.body':
      'Salimos antes del alba hacia las laderas sobre Calca. El valle se despliega en capas de verde y niebla. Regresamos a tiempo para el desayuno.',
    'trek.guide': 'Héctor, guía de montaña',
    'ceremony.eyebrow': 'COMUNIDAD',
    'ceremony.heading': 'Ceremonia de pago a la tierra',
    'ceremony.body':
      'La mesa sagrada se prepara con intention. Maíz, hojas de coca, agua del río. Un momento íntimo guiado por los saberes locales.',
    'ceremony.guide': 'Mamá Elena, comunidad de Chacán',
    'cooking.eyebrow': 'COCINA',
    'cooking.heading': 'Cocina andina en la casa',
    'cooking.body':
      'Con los ingredientes del huerto preparamos el almuerzo. De paso aprendes por qué el ají amarillo no es solo un ingrediente.',
    'cooking.guide': 'Rosa, cocina',
    'experiences.cta': 'Ver todas las experiencias',
  },
} as const;

export type ExperiencesNamespace = typeof experiencesNamespace;
export type ExperienceKeys = keyof ExperiencesNamespace['es'];

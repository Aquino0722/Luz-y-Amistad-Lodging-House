export const heroNamespace = {
  es: {
    'hero.eyebrow': 'Valle Sagrado · Cusco',
    'hero.title': 'Luz y Amistad',
    'hero.subtitle': 'Un refugio en los Andes para desconectar y volver a sentir.',
    'hero.cta': 'Reservar',
    'hero.ctaAlt': 'Ver paquetes',
    'hero.drone.alt': 'Acercamiento aéreo al lodge en el Valle Sagrado al amanecer.',
    'intro.eyebrow': 'LA CASA',
    'intro.heading': 'Donde el valle se queda quieto',
    'intro.body1':
      'Luz y Amistad es una casa de campo andina en Calca, Valle Sagrado. No es un hotel — es un lugar donde los días terminan cuando el sol se pone y empiezan cuando tú lo decides.',
    'intro.body2':
      'Ocho habitaciones privadas, jardines orgánicos y un silencio que solo Intercostal sabe construir. Estamos a veinte minutos de Pisac, rodeados de maíz, eucalipto y las voces de la comunidad que hace de este lugar algo irrepetible.',
  },
} as const;

export type HeroNamespace = typeof heroNamespace;
export type HeroKeys = keyof HeroNamespace['es'];

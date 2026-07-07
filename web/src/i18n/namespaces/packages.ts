export const packagesNamespace = {
  es: {
    'packages.eyebrow': 'PAQUETES',
    'packages.heading': 'Todo Incluido',
    'packages.intro':
      'Cada paquete combina habitación, experiencias y cocina. No hay extras sorpresa. Solo lo que necesitas para llegar y descansar.',
    'weekend.name': 'Escapada de Fin de Semana',
    'weekend.desc': 'Dos noches en habitación privada, caminata guiada, cena de bienvenida y desayuno diario.',
    'weekend.price': 'Desde S/. 2,400',
    'weekend.note': '2 noches · 2 personas',
    'weekend.cta': 'Reservar fin de semana',
    'weekInca.name': 'Semana en el Valle',
    'weekInca.desc':
      'Siete noches, todas las experiencias incluidos, cocina abierta y un día libre para perderte por Pisac o Ollantaytambo.',
    'weekInca.price': 'Desde S/. 7,800',
    'weekInca.note': '7 noches · 2 personas',
    'weekInca.cta': 'Reservar semana',
    'custom.name': 'A tu medida',
    'custom.desc':
      'Tres noches mínimo. Armamos el paquete según lo que busques: mástrekking, másceremonia, más descanso.',
    'custom.price': 'Desde S/. 3,600',
    'custom.note': '3 noches · 2 personas',
    'custom.cta': 'Armar mi paquete',
    'packages.ctaAll': 'Ver todos los paquetes',
  },
} as const;

export type PackagesNamespace = typeof packagesNamespace;
export type PackageKeys = keyof PackagesNamespace['es'];

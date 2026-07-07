export const roomsNamespace = {
  es: {
    'room.jungla.name': 'Habitación Jungla',
    'room.jungla.desc':
      'La más cercana al jardín. Por la mañana el canto de los birds es tu alarma. Tiene una hamaca en el umbral que no vas a querer dejar.',
    'room.jungla.size': '28 m²',
    'room.jungla.capacity': '2 personas',
    'room.jungla.alt': 'Habitación Jungla con luz natural filtrada por el follaje.',
    'room.maizal.name': 'Habitación Maizal',
    'room.maizal.desc':
      'Se llama así porque su ventana da al maizal de los vecinos. En temporada, el verde es imposible de describir. La más solicitada.',
    'room.maizal.size': '32 m²',
    'room.maizal.capacity': '2 personas',
    'room.maizal.alt': 'Habitación Maizal con vista al maizal del Valle Sagrado.',
    'room.casa.name': 'La Casa',
    'room.casa.desc':
      'Es la más grande. Un espacio abierto con cocina compartida para quienes vienen por semanas. Tiene chimenea para las noches de junio.',
    'room.casa.size': '55 m²',
    'room.casa.capacity': '4 personas',
    'room.casa.alt': 'La Casa, espacio abierto con cocina y chimenea.',
  },
} as const;

export type RoomsNamespace = typeof roomsNamespace;
export type RoomKeys = keyof RoomsNamespace['es'];

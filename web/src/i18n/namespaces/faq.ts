export const faqNamespace = {
  es: {
    'faq.01.question': '¿Cómo llego desde Cusco?',
    'faq.01.answer':
      'Estamos a una hora y cuarenta minutos de Cusco en auto. La ruta es la carretera ombres a Pisac, pasando por Lamay. No recomendamos taxis desde el aeropuerto — es mejor coordinar un recojo privado o alquilar un auto. Podemos ayudarte a coordinar el transporte.',
    'faq.02.question': '¿A qué altitud estamos?',
    'faq.02.answer':
      'Calca está a 2,900 msnm. El lodge está a veinte minutos a pie del pueblo, ligeramente más bajo. Las primeras 24 horas，建议 descansar y tomar mate de coca. No es necesaria acclimatización extrema, pero sí cuidarse.',
    'faq.03.question': '¿Cuál es la política de cancelación?',
    'faq.03.answer':
      'Cancelaciones hasta 15 días antes de la llegada: reembolso completo. Entre 15 y 7 días: reembolso del 50%. Menos de 7 días: sin reembolso. Para改变的 fechas, siempre encontramos una solución.',
    'faq.04.question': '¿Puedo ir solo/a?',
    'faq.04.answer':
      'Sí. Varios de nuestros huéspedes viajan solos. Las experiencias se comparten con otros huéspedes del lodge, lo cual es parte de la experiencia. Si prefieres privacidad total, podemos coordinar guías privados.',
    'faq.05.question': '¿Tienen wifi?',
    'faq.05.answer':
      'Sí, en las áreas comunes y en las habitaciones. No es fibra óptica de ciudad — estamos en el campo. Suficiente para mensajes y trabajo ligero. Para videollamadas importantes, avísanos con anticipación y preparamos lo mejor posible.',
    'faq.06.question': '¿Qué pasa con el mal de altura?',
    'faq.06.answer':
      'Es común en Cusco y Calca. Recomendamos llegar descansado, hidratarse bien, y tomar mate de coca los primeros días. El lodge tiene hojas de coca disponibles. Si el mal es severo, Pisac tiene un puesto de salud.',
    'faq.07.question': '¿Las habitaciones tienen calefacción?',
    'faq.07.answer':
      'Las habitaciones tienen chimeneas (La Casa tiene una de leña; las demás tienen calefacción a gas). El clima del Valle Sagrado es seco y templado de marzo a noviembre; las noches de junio-agosto son frías pero secas.',
    'faq.08.question': '¿Puedo staying más de una semana?',
    'faq.08.answer':
      'Sí. El paquete Semana en el Valle es para 7 noches, pero podemos armar una estadía más larga a tu medida. Hay un descuento a partir de la segunda semana. Escríbenos y lo vemos.',
    'faq.09.question': '¿Los niños son bienvenidos?',
    'faq.09.answer':
      'Sí, especialmente en familia. Tenemos dos habitaciones triples. Los niños disfrutan el jardín, los gardens, y las experiencias de caminata corta. No recomendamos el lodge para niños menores de 4 años por la altitud.',
    'faq.10.question': '¿Qué idiomas hablan en el lodge?',
    'faq.10.answer':
      'Español e inglés. Héctor, nuestro guía principal, habla también un poco de francés. Si necesitas atención en otro idioma, avísanos con anticipación.',
  },
} as const;

export type FaqNamespace = typeof faqNamespace;
export type FaqKeys = keyof FaqNamespace['es'];

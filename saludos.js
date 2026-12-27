/* Frases del saludo del inicio de Time360 (las usa saludo360.js). */
window.SALUDOS360 = {
  frases: [
    { cuando: { franja: ['madrugada'] }, e: '🦉', t: '¿Trabajando a estas horas?', s: 'Que quede apuntado: el contador no duerme, pero tú deberías.' },
    { cuando: { franja: ['manana'] }, e: '☕', t: '¿Arrancamos el contador?', s: 'Elige el proyecto y pulsa Iniciar. Del resto se encarga la app.' },
    { cuando: { franja: ['manana'] }, e: '🌱', t: 'Día nuevo, horas nuevas', s: 'Empieza a contar desde ya y al final del día sabrás en qué se fue el tiempo.' },
    { cuando: { franja: ['mediodia'] }, e: '🥪', t: 'Hora de comer', s: 'Usa el botón de pausa para que la comida no cuente como trabajo.' },
    { cuando: { franja: ['tarde'] }, e: '🚀', t: 'Último empujón del día', s: '¿Llevas el contador en marcha? Que no se te escape ni un minuto.' },
    { cuando: { franja: ['tarde'] }, e: '📊', t: '¿Cuánto llevas hoy?', s: 'Mira el resumen de tus proyectos y lo que suman.' },
    { cuando: { franja: ['noche'] }, e: '🌙', t: '¿Cerramos el día?', s: 'Para el contador y mira cuántas horas llevas.' },
    { cuando: { dias: [1], franja: ['manana'] }, e: '💪', t: 'Lunes con energía', s: 'Planifica la semana y reparte las horas entre tus proyectos.' },
    { cuando: { dias: [5], franja: ['tarde', 'noche'] }, e: '🎉', t: '¡Viernes!', s: 'Repasa las horas de la semana y desconecta tranquilo.' },
    { cuando: { dias: [6, 0] }, e: '🛋️', t: 'Es fin de semana', s: 'Hoy, solo lo justo. Y si trabajas, que cuente.' },
    { cuando: { desde: '12-20', hasta: '01-06' }, e: '🎄', t: 'Fiestas y cierre de año', s: 'Buen momento para revisar las horas del año en cada proyecto.' },
    { cuando: { desde: '08-01', hasta: '08-31' }, e: '🏖️', t: 'Agosto', s: '¿Vacaciones? Si trabajas, apunta las horas igual.' }
  ]
};

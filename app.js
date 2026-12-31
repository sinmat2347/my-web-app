const copy = {
  en: {
    nav: { dashboard: "Overview", services: "Services", songs: "Song library", availability: "Availability", learn: "Learn" },
    today: "Your worship team, in rhythm.", todaySub: "Plan the flow, prepare your team, and make room for what God is doing.",
    createService: "＋ New service", nextServices: "Upcoming services", nextServicesSub: "Your next moments to lead together",
    teamPulse: "Team pulse", teamPulseSub: "Availability across your next service", quickGuide: "New to setlists?",
    quickGuideSub: "Learn a simple energy arc and build your first Spirit-led set.", startLearning: "Start the tutorial",
    services: "Services", servicesSub: "Plan every gathering, from Sunday worship to an all-night vigil.",
    setlist: "Setlist", runSheet: "Run of show", team: "Team", rehearsal: "Rehearsal",
    addSong: "Add a song", stage: "Stage view", export: "Export / print", share: "Share on WhatsApp",
    assignTeam: "Assign team", buildSetlist: "Build a setlist", noSongs: "Your setlist is waiting for its first song.",
    addFirst: "Add a song to begin building the service flow.", energy: "Energy & flow", energySub: "A gentle arc helps the congregation follow along.",
    transitions: "Key transitions", smooth: "Smooth transition", transitionTip: "A bigger jump can work beautifully. Try a short instrumental turnaround, a shared pad, or a spoken prayer between songs.",
    suggestion: "A thoughtful next song", suggestionSub: "Based on the key, tempo, and energy of your last song.",
    addSuggested: "Add to setlist", paceAlert: "Tempo pacing", paceOk: "Tempo changes feel steady.", paceJump: "Big tempo change",
    medley: "Corito medley", groupMedley: "Group as Medley", ungroupMedley: "Ungroup medley", noTransitions: "Add a second song to see transition suggestions.",
    songs: "Song library", songsSub: "Bilingual songs and worship moments, ready to shape for your church.",
    addNewSong: "New song", songFormSub: "Add a song to your library. Enter at least one title; it will be saved in this browser.",
    titleEnglish: "Title (English)", titleSpanish: "Title (Spanish)", artist: "Artist / source",
    songLanguage: "Language", createSong: "Save song", customSongSaved: "Song saved to your library.",
    songTitleRequired: "Enter an English or Spanish title.",
    searchSongs: "Search songs, artists, or categories", allCategories: "All categories", title: "Song", category: "Category",
    key: "Key", tempo: "BPM", meter: "Meter", energyLevel: "Energy", action: "Action", viewChart: "Open chart",
    availability: "Availability", availabilitySub: "Keep your team in sync before the first note is played.",
    myAvailability: "My availability", roster: "Team roster", availabilityCalendar: "Availability calendar",
    preferredInstruments: "Preferred instruments", blockoutDate: "Block out a date", saveBlockout: "Add unavailable date",
    available: "Available", pending: "Pending", unavailable: "Unavailable", accept: "Accept", decline: "Decline",
    learn: "Learn", learnSub: "A friendly guide to building a setlist that gives the Spirit room to move.",
    tutorialTitle: "The worship energy arc", tutorialIntro: "There is no one-size-fits-all formula. This simple arc gives your service direction while leaving space to follow the moment.",
    phase1: "Call & rejoicing", phase1Sub: "Open with joy. A lively corito or jubilee medley brings everyone in.",
    phase2: "Congregational praise", phase2Sub: "Keep the praise lifted with songs people can sing together.",
    phase3: "Transition & worship", phase3Sub: "Ease the pace. Give the room a moment to listen and respond.",
    phase4: "Ministry & altar call", phase4Sub: "Stay flexible. A gentle pad can support prayer without rushing the moment.",
    exercise: "Try the setlist exercise", exerciseSub: "Arrange these four moments into a natural flow. Use the arrows, then check your order.",
    checkFlow: "Check my flow", flowHint: "There can be more than one faithful way to lead. This exercise is just a starting point.",
    flowGood: "Beautiful flow! You moved from joyful welcome toward a flexible prayer moment.",
    flowTry: "Good start. Consider opening with the corito, then building through praise, worship, and a flexible altar moment.",
    learnAgain: "Open Learn any time from the navigation.",
    createServiceTitle: "Create a service", serviceName: "Service name", template: "Service template", date: "Date", time: "Start time",
    create: "Create service", cancel: "Cancel", close: "Close", noServices: "No services yet. Create one to get started.",
    assigned: "Assigned", noTeam: "No one is assigned yet.", saveAssignments: "Save assignments",
    rehearsalChecklist: "Rehearsal checklist", ready: "Ready", markReady: "Mark practiced", markNotReady: "Mark not ready",
    note: "Band cue", noteExample: "Example: hold a soft pad while the pastor prays; build on chorus two.",
    notation: "Notation", american: "Letter", solfege: "Solfege", demoChart: "Demo chord pattern", chartDisclaimer: "Demo chords are a starting point—check the licensed arrangement your church uses. Add your own licensed lyrics and notes here.",
    addLicensedLyrics: "Licensed lyrics / arrangement notes", transpose: "Transpose", relativeKey: "Relative key", sameKey: "Same key",
    closeToKey: "Nearby key", changeKey: "This key shift may feel surprising. Try a transition chord, a brief instrumental link, or a spoken cue.",
    templateHint: "Choose a starting run of show. You can tailor the service after creating it.",
    noPermission: "This view is read-only for your role.", yourAssignment: "Your assignment", serviceTeam: "Service team",
    editAvailable: "Update my status", dateSaved: "Unavailable date added.", assignmentSaved: "Team assignments saved.",
    songAdded: "Song added to the setlist.", songRemoved: "Song removed.", serviceCreated: "Service created.",
    moved: "Setlist order updated.", medleySaved: "Medley grouping updated.", responseSaved: "Your response was saved.",
    chartOpened: "Chart ready.", copied: "Service link copied.", shareReady: "Opening WhatsApp with the service summary.",
    copiedFallback: "Service summary copied.", nothingToShare: "Add at least one song before sharing.", printHint: "Use your browser's print dialog to save this run sheet as a PDF.",
    chooseSong: "Choose a song", noMatches: "No songs match that search.", duration: "min", dateLabel: "Date",
    sunday: "Sunday worship", vigil: "All-night vigil", welcome: "Welcome & opening", prayer: "Opening prayer",
    scripture: "Scripture reading", offering: "Offering", sermon: "Message", altar: "Altar call & prayer",
    next: "Next", previous: "Previous", exitStage: "Exit stage view", stageHint: "Stage view · large type · keep the moment flexible",
    songCount: "Songs", teamCount: "Team members", pendingCount: "Awaiting response", activeService: "Next service",
    roleAdmin: "Music Director", roleLeader: "Worship Leader", roleMember: "Team Member",
    instruments: { keys: "Keys", electric: "Electric guitar", bass: "Bass", drums: "Drums", percussion: "Percussion / congas", vocals: "Vocals" },
    categories: { jubilee: "Jubilee / Corito", praise: "Praise", worship: "Worship", ministry: "Ministry", communion: "Communion" },
    languages: { es: "Spanish", en: "English", bi: "Bilingual" },
    phases: ["Corito de júbilo", "Praise medley", "Quiet worship", "Prayer / altar call"],
    roles: ["Admin / Music Director", "Worship Leader", "Team Member"],
    cueWaymaker: "Sustain a soft pad during prayer; build gently on the final chorus.",
    cueAltar: "Keep the dynamics open for spontaneous prayer.",
    flexible: "Flexible", masteryLabel: "SETLIST MASTERY · QUICK GUIDE",
    portalLogin: "Team portal sign in"
  },
  es: {
    nav: { dashboard: "Resumen", services: "Servicios", songs: "Biblioteca", availability: "Disponibilidad", learn: "Aprender" },
    today: "Tu equipo de alabanza, en sintonía.", todaySub: "Planea el fluir, prepara a tu equipo y deja espacio para lo que Dios está haciendo.",
    createService: "＋ Nuevo servicio", nextServices: "Próximos servicios", nextServicesSub: "Los próximos momentos para dirigir juntos",
    teamPulse: "Pulso del equipo", teamPulseSub: "Disponibilidad para el próximo servicio", quickGuide: "¿Nuevo en los setlists?",
    quickGuideSub: "Aprende un arco sencillo de energía y prepara tu primer setlist guiado por el Espíritu.", startLearning: "Iniciar tutorial",
    services: "Servicios", servicesSub: "Planea cada reunión, desde el culto dominical hasta la vigilia.",
    setlist: "Setlist", runSheet: "Orden del culto", team: "Equipo", rehearsal: "Ensayo",
    addSong: "Agregar canción", stage: "Vista de escenario", export: "Exportar / imprimir", share: "Compartir por WhatsApp",
    assignTeam: "Asignar equipo", buildSetlist: "Crear setlist", noSongs: "Tu setlist espera su primera canción.",
    addFirst: "Agrega una canción para comenzar a preparar el fluir del servicio.", energy: "Energía y fluir", energySub: "Un arco sencillo ayuda a la congregación a seguir el momento.",
    transitions: "Transiciones de tonalidad", smooth: "Transición fluida", transitionTip: "Un salto mayor también puede funcionar. Prueba un breve enlace instrumental, un pad compartido o una oración entre canciones.",
    suggestion: "Una buena opción para continuar", suggestionSub: "Según la tonalidad, el tempo y la energía de la última canción.",
    addSuggested: "Agregar al setlist", paceAlert: "Ritmo del tempo", paceOk: "Los cambios de tempo se sienten constantes.", paceJump: "Cambio grande de tempo",
    medley: "Medley de coritos", groupMedley: "Agrupar como medley", ungroupMedley: "Separar medley", noTransitions: "Agrega otra canción para ver sugerencias de transición.",
    songs: "Biblioteca de canciones", songsSub: "Canciones bilingües y momentos de adoración, listos para adaptar a tu iglesia.",
    addNewSong: "Nueva canción", songFormSub: "Agrega una canción a tu biblioteca. Indica al menos un título; se guardará en este navegador.",
    titleEnglish: "Título (inglés)", titleSpanish: "Título (español)", artist: "Artista / fuente",
    songLanguage: "Idioma", createSong: "Guardar canción", customSongSaved: "Canción guardada en tu biblioteca.",
    songTitleRequired: "Escribe un título en inglés o español.",
    searchSongs: "Buscar canciones, artistas o categorías", allCategories: "Todas las categorías", title: "Canción", category: "Categoría",
    key: "Tonalidad", tempo: "BPM", meter: "Compás", energyLevel: "Energía", action: "Acción", viewChart: "Ver acordes",
    availability: "Disponibilidad", availabilitySub: "Mantén al equipo en sintonía antes de tocar la primera nota.",
    myAvailability: "Mi disponibilidad", roster: "Equipo", availabilityCalendar: "Calendario de disponibilidad",
    preferredInstruments: "Instrumentos preferidos", blockoutDate: "Bloquear una fecha", saveBlockout: "Agregar fecha no disponible",
    available: "Disponible", pending: "Pendiente", unavailable: "No disponible", accept: "Aceptar", decline: "Rechazar",
    learn: "Aprender", learnSub: "Una guía sencilla para crear un setlist que dé espacio al mover del Espíritu.",
    tutorialTitle: "El arco de energía y adoración", tutorialIntro: "No existe una fórmula única. Este arco sencillo orienta el servicio y deja espacio para seguir el momento.",
    phase1: "Llamado y júbilo", phase1Sub: "Comienza con gozo. Un corito alegre o una cadena de coritos invita a todos.",
    phase2: "Alabanza congregacional", phase2Sub: "Mantén la alabanza en alto con canciones que todos puedan cantar.",
    phase3: "Transición y adoración", phase3Sub: "Baja el ritmo. Dale al pueblo un momento para escuchar y responder.",
    phase4: "Ministración y llamado al altar", phase4Sub: "Mantén flexibilidad. Un pad suave acompaña la oración sin apresurar el momento.",
    exercise: "Prueba el ejercicio del setlist", exerciseSub: "Ordena estos cuatro momentos para crear un fluir natural. Usa las flechas y revisa el orden.",
    checkFlow: "Revisar mi fluir", flowHint: "Hay muchas maneras fieles de dirigir. Este ejercicio es solo un punto de partida.",
    flowGood: "¡Qué buen fluir! Pasaste de una bienvenida alegre a un momento flexible de oración.",
    flowTry: "Buen comienzo. Considera iniciar con el corito y avanzar por alabanza, adoración y un momento flexible de altar.",
    learnAgain: "Puedes volver a Aprender desde la navegación cuando quieras.",
    createServiceTitle: "Crear un servicio", serviceName: "Nombre del servicio", template: "Plantilla de servicio", date: "Fecha", time: "Hora de inicio",
    create: "Crear servicio", cancel: "Cancelar", close: "Cerrar", noServices: "Aún no hay servicios. Crea uno para comenzar.",
    assigned: "Asignados", noTeam: "Todavía no hay integrantes asignados.", saveAssignments: "Guardar asignaciones",
    rehearsalChecklist: "Lista de ensayo", ready: "Listo", markReady: "Marcar ensayada", markNotReady: "Marcar pendiente",
    note: "Indicación para la banda", noteExample: "Ejemplo: mantener un pad suave mientras ora el pastor; crecer en el segundo coro.",
    notation: "Notación", american: "Americana", solfege: "Solfeo", demoChart: "Progresión de acordes de muestra", chartDisclaimer: "Los acordes de muestra son un punto de partida: revisa el arreglo autorizado de tu iglesia. Agrega aquí tus letras autorizadas y notas.",
    addLicensedLyrics: "Letras autorizadas / notas del arreglo", transpose: "Transportar", relativeKey: "Tonalidad relativa", sameKey: "Misma tonalidad",
    closeToKey: "Tonalidad cercana", changeKey: "Este cambio puede sentirse inesperado. Prueba un acorde de enlace, un breve interludio o una indicación hablada.",
    templateHint: "Elige un orden inicial para el culto. Puedes adaptarlo después de crear el servicio.",
    noPermission: "Esta vista es de solo lectura para tu rol.", yourAssignment: "Tu asignación", serviceTeam: "Equipo del servicio",
    editAvailable: "Actualizar mi estado", dateSaved: "Fecha no disponible agregada.", assignmentSaved: "Asignaciones guardadas.",
    songAdded: "Canción agregada al setlist.", songRemoved: "Canción eliminada.", serviceCreated: "Servicio creado.",
    moved: "Orden del setlist actualizado.", medleySaved: "Agrupación del medley actualizada.", responseSaved: "Tu respuesta fue guardada.",
    chartOpened: "Acordes listos.", copied: "Enlace del servicio copiado.", shareReady: "Abriendo WhatsApp con el resumen del servicio.",
    copiedFallback: "Resumen del servicio copiado.", nothingToShare: "Agrega al menos una canción antes de compartir.", printHint: "Usa el diálogo de impresión para guardar el orden del culto como PDF.",
    chooseSong: "Elegir una canción", noMatches: "No hay canciones que coincidan con esa búsqueda.", duration: "min", dateLabel: "Fecha",
    sunday: "Culto dominical", vigil: "Vigilia", welcome: "Bienvenida y apertura", prayer: "Oración inicial",
    scripture: "Lectura bíblica", offering: "Ofrendas", sermon: "Predicación", altar: "Llamado al altar y oración",
    next: "Siguiente", previous: "Anterior", exitStage: "Salir de vista de escenario", stageHint: "Vista de escenario · texto grande · sigue el fluir",
    songCount: "Canciones", teamCount: "Integrantes", pendingCount: "Esperando respuesta", activeService: "Próximo servicio",
    roleAdmin: "Director de Música", roleLeader: "Director de Alabanza", roleMember: "Músico / Vocalista",
    instruments: { keys: "Teclado", electric: "Guitarra eléctrica", bass: "Bajo", drums: "Batería", percussion: "Percusión / congas", vocals: "Voces" },
    categories: { jubilee: "Júbilo / Corito", praise: "Alabanza", worship: "Adoración", ministry: "Ministración", communion: "Santa Cena" },
    languages: { es: "Español", en: "Inglés", bi: "Bilingüe" },
    phases: ["Corito de júbilo", "Medley de alabanza", "Adoración tranquila", "Oración / llamado al altar"],
    roles: ["Admin / Director de Música", "Director de Alabanza", "Músico / Vocalista"],
    cueWaymaker: "Mantén un pad suave durante la oración; crece con delicadeza en el coro final.",
    cueAltar: "Deja espacio en la dinámica para la oración espontánea.",
    flexible: "Flexible", masteryLabel: "DOMINA EL SETLIST · GUÍA RÁPIDA",
    portalLogin: "Acceso al portal del equipo"
  }
};

const templates = [
  { id: "sunday", en: "Sunday Worship", es: "Culto Dominical", blocks: ["prayer", "welcome", "songs", "scripture", "offering", "sermon", "altar"] },
  { id: "prayer", en: "Prayer / Midweek Service", es: "Culto de Oración / Entre Semana", blocks: ["prayer", "songs", "scripture", "altar"] },
  { id: "youth", en: "Youth Service", es: "Culto de Jóvenes", blocks: ["welcome", "songs", "scripture", "sermon", "altar"] },
  { id: "communion", en: "Communion", es: "Santa Cena", blocks: ["prayer", "songs", "scripture", "offering", "sermon", "altar"] },
  { id: "vigil", en: "All-night Vigil", es: "Vigilia", blocks: ["welcome", "songs", "prayer", "scripture", "sermon", "altar"] },
  { id: "evangelism", en: "Evangelistic Campaign", es: "Campaña Evangelística", blocks: ["welcome", "songs", "scripture", "sermon", "altar"] },
  { id: "anniversary", en: "Church Anniversary", es: "Aniversario de Iglesia", blocks: ["welcome", "songs", "scripture", "offering", "sermon", "altar"] },
  { id: "baptism", en: "Baptism Service", es: "Bautismos", blocks: ["welcome", "songs", "scripture", "sermon", "altar"] },
  { id: "holiday", en: "Christmas / Holy Week", es: "Navidad / Semana Santa", blocks: ["welcome", "songs", "scripture", "offering", "sermon", "altar"] }
];

const songs = [
  { id: "waymaker", en: "Way Maker", es: "Aquí Estás", lang: "bi", key: "E", bpm: 68, meter: "4/4", energy: 2, category: "worship", pattern: [1, 5, 6, 4], artist: "Bilingual worship" },
  { id: "goodness", en: "Goodness of God", es: "Bueno Es Dios", lang: "bi", key: "G", bpm: 66, meter: "6/8", energy: 2, category: "worship", pattern: [1, 4, 1, 5], artist: "Bilingual worship" },
  { id: "throne", en: "Al Que Está Sentado en el Trono", es: "Al Que Está Sentado en el Trono", lang: "es", key: "D", bpm: 70, meter: "4/4", energy: 2, category: "worship", pattern: [1, 5, 6, 4], artist: "Adoración" },
  { id: "worthy", en: "Worthy Is the Lamb", es: "Digno", lang: "bi", key: "A", bpm: 72, meter: "4/4", energy: 2, category: "worship", pattern: [1, 5, 6, 4], artist: "Bilingual worship" },
  { id: "greatstrong", en: "Great and Mighty", es: "Grande y Fuerte", lang: "bi", key: "Em", bpm: 126, meter: "4/4", energy: 5, category: "jubilee", pattern: [1, 6, 3, 7], artist: "Praise" },
  { id: "howgreat", en: "How Great Is Our God", es: "Cuán Grande Es Dios", lang: "bi", key: "C", bpm: 74, meter: "4/4", energy: 3, category: "worship", pattern: [1, 5, 6, 4], artist: "Bilingual worship" },
  { id: "openheavens", en: "Open the Heavens", es: "Abre los Cielos", lang: "es", key: "G", bpm: 116, meter: "4/4", energy: 4, category: "praise", pattern: [1, 5, 6, 4], artist: "Alabanza" },
  { id: "singhallelujah", en: "Sing Hallelujah", es: "Cantamos Aleluya", lang: "bi", key: "D", bpm: 112, meter: "4/4", energy: 4, category: "praise", pattern: [1, 4, 6, 5], artist: "Bilingual praise" },
  { id: "victory", en: "Victory in Jesus", es: "Victoria en Jesús", lang: "bi", key: "E", bpm: 128, meter: "4/4", energy: 5, category: "jubilee", pattern: [1, 4, 5, 1], artist: "Himno / corito" },
  { id: "joy", en: "I've Got the Joy", es: "Tengo Gozo", lang: "bi", key: "A", bpm: 132, meter: "4/4", energy: 5, category: "jubilee", pattern: [1, 4, 5, 1], artist: "Corito" },
  { id: "holyspirit", en: "Holy Spirit, You Are Welcome", es: "Santo Espíritu, Bienvenido", lang: "bi", key: "C", bpm: 68, meter: "4/4", energy: 2, category: "worship", pattern: [1, 5, 6, 4], artist: "Bilingual worship" },
  { id: "yourpresence", en: "Your Presence Is Heaven", es: "Tu Presencia Es el Cielo", lang: "es", key: "F", bpm: 72, meter: "4/4", energy: 2, category: "worship", pattern: [1, 3, 4, 5], artist: "Adoración" },
  { id: "worthyking", en: "Worthy, Worthy", es: "Santo, Santo", lang: "bi", key: "D", bpm: 76, meter: "4/4", energy: 3, category: "worship", pattern: [1, 4, 1, 5], artist: "Bilingual worship" },
  { id: "shine", en: "Let Your Light Shine", es: "Brilla Tu Luz", lang: "bi", key: "G", bpm: 120, meter: "4/4", energy: 4, category: "praise", pattern: [1, 5, 4, 1], artist: "Bilingual praise" },
  { id: "celebrate", en: "Celebrate the King", es: "Celebremos al Rey", lang: "es", key: "E", bpm: 124, meter: "4/4", energy: 5, category: "jubilee", pattern: [1, 4, 5, 1], artist: "Corito" },
  { id: "altar", en: "I Surrender All", es: "Todo a Cristo Yo Me Rindo", lang: "bi", key: "G", bpm: 62, meter: "4/4", energy: 1, category: "ministry", pattern: [1, 4, 1, 5], artist: "Prayer / ministry" },
  { id: "communion", en: "Remember Me", es: "En Memoria de Mí", lang: "bi", key: "C", bpm: 68, meter: "4/4", energy: 1, category: "communion", pattern: [1, 4, 1, 5], artist: "Communion" },
  { id: "chain", en: "Classic Corito Chain", es: "Cadena Clásica de Coritos", lang: "es", key: "Em", bpm: 126, meter: "4/4", energy: 5, category: "jubilee", pattern: [1, 6, 3, 7], artist: "Traditional medley" },
  { id: "allpraise", en: "All Praise Belongs to You", es: "Toda la Gloria Es Tuya", lang: "es", key: "A", bpm: 110, meter: "4/4", energy: 4, category: "praise", pattern: [1, 4, 5, 1], artist: "Alabanza" },
  { id: "peace", en: "Peace Be Still", es: "Paz en la Tormenta", lang: "bi", key: "D", bpm: 64, meter: "6/8", energy: 2, category: "ministry", pattern: [1, 5, 4, 1], artist: "Prayer / ministry" }
];

const personas = [
  { id: "maria", name: "María Reyes", role: "admin", instruments: ["keys"] },
  { id: "daniel", name: "Daniel Cruz", role: "leader", instruments: ["vocals"], services: ["sunday-service", "vigil-service"] },
  { id: "lucia", name: "Lucía Morales", role: "leader", instruments: ["vocals"], services: ["sunday-service"] },
  { id: "jose", name: "José Rivera", role: "member", instruments: ["electric"], status: "available", services: ["sunday-service"] },
  { id: "ana", name: "Ana Torres", role: "member", instruments: ["bass"], status: "pending", services: ["sunday-service", "vigil-service"] },
  { id: "miguel", name: "Miguel Santos", role: "member", instruments: ["drums", "percussion"], status: "available", services: ["sunday-service", "vigil-service"] },
  { id: "sofia", name: "Sofía Vega", role: "member", instruments: ["vocals"], status: "unavailable", services: ["vigil-service"] }
];

const instrumentOptions = ["keys", "electric", "bass", "drums", "percussion", "vocals"];
const noteNames = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const rootIndices = { C: 0, "C#": 1, Db: 1, D: 2, "D#": 3, Eb: 3, E: 4, F: 5, "F#": 6, Gb: 6, G: 7, "G#": 8, Ab: 8, A: 9, "A#": 10, Bb: 10, B: 11 };
const songCategories = ["jubilee", "praise", "worship", "ministry", "communion"];
const songMeters = ["2/4", "3/4", "4/4", "6/8", "12/8"];
const songKeys = noteNames.flatMap(note => [note, `${note}m`]);
function normalizeCustomSongs(values) {
  const seenIds = new Set(songs.map(song => song.id));
  return values.flatMap(song => {
    if (!song || typeof song !== "object" || typeof song.id !== "string" || !/^custom-[a-zA-Z0-9-]+$/.test(song.id) ||
        seenIds.has(song.id) || typeof song.en !== "string" || !song.en.trim()) return [];
    const bpm = Number(song.bpm);
    const energy = Number(song.energy);
    if (!songKeys.includes(song.key) || !songCategories.includes(song.category) ||
        !songMeters.includes(song.meter) || !Number.isInteger(bpm) || bpm < 30 || bpm > 300 ||
        !Number.isInteger(energy) || energy < 1 || energy > 5) return [];
    seenIds.add(song.id);
    return [{
      id: song.id,
      en: song.en.trim().slice(0, 100),
      es: typeof song.es === "string" && song.es.trim() ? song.es.trim().slice(0, 100) : song.en.trim().slice(0, 100),
      lang: ["en", "es", "bi"].includes(song.lang) ? song.lang : "bi",
      key: songKeys.includes(song.preferredKey) ? song.preferredKey : song.key,
      originalKey: songKeys.includes(song.originalKey) ? song.originalKey : song.key,
      preferredKey: songKeys.includes(song.preferredKey) ? song.preferredKey : song.key,
      notes: typeof song.notes === "string" ? song.notes.slice(0, 1000) : "",
      bpm,
      meter: song.meter,
      energy,
      category: song.category,
      pattern: [1, 4, 5, 1],
      artist: typeof song.artist === "string" && song.artist.trim() ? song.artist.trim().slice(0, 80) : "Community"
    }];
  });
}

function nextWeekday(dayOffset) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + dayOffset);
  return date.toISOString().slice(0, 10);
}
function nextSunday() {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + ((7 - date.getDay()) % 7 || 7));
  return date.toISOString().slice(0, 10);
}
function defaultServices() {
  const sunday = nextSunday();
  const vigilDate = nextWeekday(12);
  return [
    { id: "sunday-service", name: copy.en.sunday, nameKey: "sunday", template: "sunday", date: sunday, time: "10:30", leaderIds: ["daniel", "lucia"], memberIds: ["jose", "ana", "miguel"], responses: { jose: "accepted", ana: "pending", miguel: "accepted" }, songs: ["joy", "openheavens", "waymaker", "altar"], medley: true, runBlocks: ["prayer", "welcome", "songs", "scripture", "offering", "sermon", "altar"], rehearsal: { joy: true, openheavens: false, waymaker: false, altar: false }, cues: { waymaker: "cueWaymaker", altar: "cueAltar" } },
    { id: "vigil-service", name: copy.en.vigil, nameKey: "vigil", template: "vigil", date: vigilDate, time: "21:00", leaderIds: ["daniel"], memberIds: ["ana", "miguel", "sofia"], responses: { ana: "pending", miguel: "accepted", sofia: "declined" }, songs: ["chain", "greatstrong", "holyspirit", "peace"], medley: true, runBlocks: ["welcome", "songs", "prayer", "scripture", "sermon", "altar"], rehearsal: {}, cues: {} }
  ];
}

const app = document.getElementById("app");
const authUser = await window.afAuthPromise;
if (!authUser) { location.replace("index.html"); throw new Error("A signed-in Supabase user is required."); }
const storageKey = `alabanzaflow-user-${authUser.id}-v1`;
// Resolve the user's church membership before loading church-owned records.
const { data: memberships, error: membershipError } = await window.afSupabase
  .from("church_members").select("church_id, role").eq("user_id", authUser.id).limit(2);
if (membershipError) throw new Error(`Could not load church membership: ${membershipError.message}`);
if (!memberships || memberships.length !== 1) {
  app.innerHTML = `<main style="max-width:620px;margin:12vh auto;padding:28px;font:16px system-ui"><h1>Church membership needs attention</h1><p>Your account must belong to exactly one church workspace before the planner can load church data. Contact your church director if this looks incorrect.</p><button onclick="location.reload()">Try again</button></main>`;
  throw new Error("Expected exactly one church membership for the signed-in user.");
}
const activeMembership = memberships[0];
const activeChurchId = activeMembership.church_id;
const remoteSongIdByAppId = new Map();
const { data: cloudSongs, error: cloudSongsError } = await window.afSupabase
  .from("songs").select("id, title, artist, original_key, preferred_key, bpm, time_signature, category, notes")
  .eq("church_id", activeChurchId).order("created_at", { ascending: true });
if (cloudSongsError) throw new Error(`Could not load the church song library: ${cloudSongsError.message}`);
const cloudSongRecords = (cloudSongs || []).map(row => {
  const appId = `custom-${row.id}`;
  remoteSongIdByAppId.set(appId, row.id);
  const key = row.preferred_key || row.original_key || "C";
  const category = songCategories.includes(row.category) ? row.category : "worship";
  const meter = songMeters.includes(row.time_signature) ? row.time_signature : "4/4";
  const bpm = Number(row.bpm);
  return { id: appId, en: row.title, es: row.title, lang: "bi", key, originalKey: row.original_key || key,
    preferredKey: key, bpm: Number.isInteger(bpm) && bpm >= 30 && bpm <= 300 ? bpm : 72,
    meter, energy: 3, category, pattern: [1, 4, 5, 1], artist: row.artist || "", notes: row.notes || "" };
});
let saved = {};
try { saved = JSON.parse(localStorage.getItem(storageKey) || "{}"); } catch (error) { console.warn("Could not read saved AlabanzaFlow demo data.", error); }
const localCustomSongs = normalizeCustomSongs(Array.isArray(saved.customSongs) ? saved.customSongs : []);
const customSongs = [...localCustomSongs, ...cloudSongRecords.filter(row => !localCustomSongs.some(local => local.id === row.id))];
songs.push(...customSongs);
const savedSongLibraryOverrides = saved.songLibraryOverrides && typeof saved.songLibraryOverrides === "object" ? saved.songLibraryOverrides : {};
const deletedSongIds = Array.isArray(saved.deletedSongIds) ? saved.deletedSongIds.filter(id => typeof id === "string") : [];
songs.forEach(song => {
  const override = savedSongLibraryOverrides[song.id];
  if (!override || typeof override !== "object") return;
  const bpm = Number(override.bpm);
  const energy = Number(override.energy);
  const preferredKey = songKeys.includes(override.preferredKey) ? override.preferredKey : song.key;
  Object.assign(song, {
    en: typeof override.en === "string" && override.en.trim() ? override.en.trim().slice(0, 100) : song.en,
    es: typeof override.es === "string" && override.es.trim() ? override.es.trim().slice(0, 100) : song.es,
    artist: typeof override.artist === "string" ? override.artist.trim().slice(0, 80) : song.artist,
    lang: ["en", "es", "bi"].includes(override.lang) ? override.lang : song.lang,
    category: songCategories.includes(override.category) ? override.category : song.category,
    originalKey: songKeys.includes(override.originalKey) ? override.originalKey : song.key,
    preferredKey,
    key: preferredKey,
    bpm: Number.isInteger(bpm) && bpm >= 30 && bpm <= 300 ? bpm : song.bpm,
    meter: songMeters.includes(override.meter) ? override.meter : song.meter,
    energy: Number.isInteger(energy) && energy >= 1 && energy <= 5 ? energy : song.energy,
    notes: typeof override.notes === "string" ? override.notes.slice(0, 1000) : ""
  });
});
for (let index = songs.length - 1; index >= 0; index--) {
  if (deletedSongIds.includes(songs[index].id)) songs.splice(index, 1);
}
const initialServices = Array.isArray(saved.services) ? saved.services : defaultServices();
const sharedServiceId = new URLSearchParams(location.search).get("service");
const state = {
  lang: saved.lang === "es" ? "es" : "en",
  page: initialServices.some(service => service.id === sharedServiceId) ? "service" : (saved.hasOpened ? "dashboard" : "learn"),
  userId: authUser.id,
  authUser,
  churchId: activeChurchId,
  churchRole: activeMembership.role,
  services: initialServices,
  members: [{
    id: authUser.id,
    name: authUser.user_metadata?.full_name || authUser.email || "Team member",
    role: activeMembership.role === "music_director" ? "admin" : (activeMembership.role === "worship_leader" ? "leader" : "member"),
    instruments: [], status: "pending", email: authUser.email
  }],
  blockouts: Array.isArray(saved.blockouts) ? saved.blockouts : [],
  songNotes: saved.songNotes && typeof saved.songNotes === "object" ? saved.songNotes : {},
  customSongs,
  songLibraryOverrides: savedSongLibraryOverrides,
  deletedSongIds,
  selectedServiceId: initialServices.some(service => service.id === sharedServiceId) ? sharedServiceId : (saved.selectedServiceId || "sunday-service"),
  selectedSongId: null,
  editingSongId: null,
  editingServiceId: null,
  modal: null,
  modalReturn: null,
  songSearch: "",
  songFilter: "all",
  serviceTab: "setlist",
  notation: "american",
  previewKey: null,
  stageIndex: 0,
  exerciseOrder: ["altar", "corito", "worship", "praise"],
  exerciseResult: "",
  toast: ""
};
const t = key => {
  const value = key.split(".").reduce((object, part) => object && object[part], copy[state.lang]);
  return value == null ? key : value;
};
const currentUser = () => state.members.find(person => person.id === state.userId) || state.members[0];
const currentService = () => state.services.find(service => service.id === state.selectedServiceId) || state.services[0];
const isManager = () => currentUser().role === "admin";
const canEditService = service => currentUser().role === "admin" || (currentUser().role === "leader" && (service.leaderIds || []).includes(currentUser().id));
const canSeeService = service => currentUser().role !== "member" || (service.memberIds || []).includes(currentUser().id);
const songById = id => songs.find(song => song.id === id);
const songName = song => song ? (song[state.lang] || song.en || song.es) : "";
const serviceName = service => service.nameKey ? t(service.nameKey) : service.name;
const categoryName = category => t(`categories.${category}`);
const roleName = role => t(role === "admin" ? "roleAdmin" : role === "leader" ? "roleLeader" : "roleMember");
const dateFormat = value => new Intl.DateTimeFormat(state.lang === "es" ? "es" : "en-US", { month: "short", day: "numeric", year: "numeric" }).format(new Date(`${value}T12:00:00`));
const initials = name => name.split(/\s+/).slice(0, 2).map(part => part[0]).join("").toUpperCase();
const escapeHtml = value => String(value == null ? "" : value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
const persist = () => {
  try {
    localStorage.setItem(storageKey, JSON.stringify({
      lang: state.lang, userId: state.userId, services: state.services,
      members: state.members, blockouts: state.blockouts, selectedServiceId: state.selectedServiceId,
      songNotes: state.songNotes, customSongs: state.customSongs,
      songLibraryOverrides: state.songLibraryOverrides, deletedSongIds: state.deletedSongIds, hasOpened: true
    }));
  } catch (error) {
    console.error("Could not save AlabanzaFlow demo data.", error);
    showToast(state.lang === "es" ? "No se pudieron guardar los cambios en este navegador." : "Changes could not be saved in this browser.", true);
  }
};
const showToast = (message, isError) => {
  state.toast = message;
  const old = document.querySelector(".toast");
  if (old) old.remove();
  const toast = document.createElement("div");
  toast.className = `toast${isError ? " error" : ""}`;
  toast.setAttribute("role", "status");
  toast.textContent = message;
  document.body.appendChild(toast);
  window.setTimeout(() => { toast.remove(); if (state.toast === message) state.toast = ""; }, 2700);
};
const statusClass = status => status === "available" ? "green" : status === "unavailable" ? "red" : "yellow";
const statusName = status => t(status === "available" ? "available" : status === "unavailable" ? "unavailable" : "pending");
const memberById = id => state.members.find(person => person.id === id);
const serviceMembers = service => [...(service.leaderIds || []), ...(service.memberIds || [])].map(memberById).filter(Boolean);
const templateName = template => state.lang === "es" ? template.es : template.en;
const getTemplate = id => templates.find(template => template.id === id) || templates[0];
const blockName = block => t(block);
const sectionLabel = section => ({ opening: state.lang === "es" ? "Apertura" : "Opening", praise: state.lang === "es" ? "Alabanza" : "Praise", worship: state.lang === "es" ? "Adoración" : "Worship", closing: state.lang === "es" ? "Cierre" : "Closing" })[section] || section;
const pageTitle = () => t(`nav.${state.page === "service" ? "services" : state.page === "stage" ? "services" : state.page}`);
const serviceSongs = service => (service.songs || []).map(songById).filter(Boolean);

function renderShell() {
  const user = currentUser();
  const nav = ["dashboard", "services", "songs", "availability", "learn"];
  const icons = { dashboard: "◫", services: "♫", songs: "▤", availability: "◷", learn: "✦" };
  app.innerHTML = `
    <div class="shell">
      <aside class="sidebar">
        <div class="brand"><div class="brand-mark">♫</div><div><div class="brand-name">AlabanzaFlow</div><div class="brand-tag">${state.lang === "es" ? "PLANEA CON PROPÓSITO · SIRVE CON GOZO" : "PLAN WITH PURPOSE · LEAD WITH JOY"}</div></div></div>
        <div class="nav-caption">${state.lang === "es" ? "ESPACIO DE TRABAJO" : "WORKSPACE"}</div>
        <nav class="nav-list" aria-label="${state.lang === "es" ? "Navegación principal" : "Main navigation"}">
          ${nav.map(item => `<button class="nav-button ${state.page === item || (item === "services" && state.page === "service") ? "active" : ""}" data-action="navigate" data-page="${item}"><span class="nav-icon">${icons[item]}</span><span>${t(`nav.${item}`)}</span></button>`).join("")}
        </nav>
        <div class="sidebar-bottom">
          <div class="side-tip"><div class="side-tip-title">${t("quickGuide")}</div><p>${t("quickGuideSub")}</p><button data-action="navigate" data-page="learn">${t("startLearning")} →</button></div>
          <div class="sidebar-foot">${state.lang === "es" ? "Una herramienta para servir juntos." : "A tool for serving together."}<a class="portal-login" href="index.html">${t("portalLogin")} →</a></div>
        </div>
      </aside>
      <div class="main-shell">
        <header class="topbar">
          <div class="crumbs">AlabanzaFlow <span aria-hidden="true"> / </span> <strong>${escapeHtml(pageTitle())}</strong></div>
          <div class="top-actions">
            <div class="lang-switch" aria-label="Language"><button class="${state.lang === "en" ? "selected" : ""}" data-action="language" data-lang="en" aria-pressed="${state.lang === "en"}">EN</button><button class="${state.lang === "es" ? "selected" : ""}" data-action="language" data-lang="es" aria-pressed="${state.lang === "es"}">ES</button></div>
            <span class="auth-identity" title="${escapeHtml(authUser.email || "")}">${escapeHtml(user.name)}</span>
            <button class="btn small" data-action="signout">Sign out</button>
            <div class="avatar" aria-label="${escapeHtml(user.name)}">${initials(user.name)}</div>
          </div>
        </header>
        <main class="content" id="main-content">${renderPage()}</main>
      </div>
    </div>
    ${renderModal()}
  `;
}

function renderPage() {
  switch (state.page) {
    case "services": return renderServices();
    case "service": return renderService();
    case "songs": return renderSongs();
    case "availability": return renderAvailability();
    case "learn": return renderLearn();
    default: return renderDashboard();
  }
}

function heading(title, sub, action = "") {
  return `<div class="page-heading"><div><h1>${title}</h1><p class="subtitle">${sub}</p></div>${action}</div>`;
}
function primaryCreateButton() {
  return isManager() ? `<button class="btn primary" data-action="create-service">${t("createService")}</button>` : "";
}
function renderServiceCard(service, compact) {
  const date = new Date(`${service.date}T12:00:00`);
  const team = serviceMembers(service).length;
  return `<div class="service-row" data-service-card="${escapeHtml(service.id)}">
    <div class="date-block"><span class="month">${new Intl.DateTimeFormat(state.lang === "es" ? "es" : "en-US", { month: "short" }).format(date)}</span><span class="day">${date.getDate()}</span></div>
    <div class="service-info"><h3>${escapeHtml(serviceName(service))}</h3><div class="service-meta">${escapeHtml(templateName(getTemplate(service.template)))} · ${escapeHtml(service.time)} · ${team} ${state.lang === "es" ? "integrantes" : "people"}</div></div>
    <span class="pill violet">${(service.songs || []).length} ${t("songCount").toLowerCase()}</span>
    <button class="icon-button" aria-label="${t("services")}" data-action="open-service" data-id="${escapeHtml(service.id)}">→</button>
  </div>`;
}
function renderDashboard() {
  const visible = state.services.filter(canSeeService).sort((a, b) => a.date.localeCompare(b.date));
  const first = visible[0];
  const pendingCount = first ? (first.memberIds || []).filter(id => (first.responses || {})[id] === "pending").length : 0;
  const availableCount = first ? (first.memberIds || []).filter(id => memberById(id) && memberById(id).status === "available").length : 0;
  const cards = visible.length ? visible.map(service => renderServiceCard(service, true)).join("") : `<div class="empty-state">${t("noServices")}</div>`;
  const activity = [
    { text: `${state.members.filter(person => person.role === "leader").length} ${state.lang === "es" ? "directores de alabanza están listos para servir" : "worship leaders are ready to serve"}`, time: t("teamPulse") },
    { text: `${pendingCount} ${state.lang === "es" ? "respuestas pendientes para el próximo servicio" : "responses are pending for the next service"}`, time: t("availability") },
    { text: t("learnAgain"), time: t("nav.learn") }
  ];
  return `${heading(t("today"), t("todaySub"), primaryCreateButton())}
    <div class="grid stats-grid">
      <div class="card stat-card"><div><div class="stat-label">${t("activeService")}</div><div class="stat-value">${first ? dateFormat(first.date).split(" ")[0] + " " + new Date(`${first.date}T12:00:00`).getDate() : "—"}</div><div class="stat-note">${first ? escapeHtml(first.name) : t("noServices")}</div></div><div class="stat-icon violet">♫</div></div>
      <div class="card stat-card"><div><div class="stat-label">${t("songCount")}</div><div class="stat-value">${first ? first.songs.length : 0}</div><div class="stat-note">${state.lang === "es" ? "en el próximo setlist" : "in the next setlist"}</div></div><div class="stat-icon green">♪</div></div>
      <div class="card stat-card"><div><div class="stat-label">${t("teamCount")}</div><div class="stat-value">${first ? serviceMembers(first).length : state.members.length}</div><div class="stat-note">${availableCount} ${t("available").toLowerCase()}</div></div><div class="stat-icon yellow">♧</div></div>
      <div class="card stat-card"><div><div class="stat-label">${t("pendingCount")}</div><div class="stat-value">${pendingCount}</div><div class="stat-note">${state.lang === "es" ? "confirma antes del ensayo" : "check in before rehearsal"}</div></div><div class="stat-icon rose">◷</div></div>
    </div>
    <div class="grid dashboard-grid">
      <section class="card card-pad"><div class="section-title"><div><h2>${t("nextServices")}</h2><p class="subtitle">${t("nextServicesSub")}</p></div><button class="btn small" data-action="navigate" data-page="services">${t("nav.services")} →</button></div><div class="service-list">${cards}</div></section>
      <section class="card card-pad"><div class="section-title"><div><h2>${t("teamPulse")}</h2><p class="subtitle">${t("teamPulseSub")}</p></div><span class="stat-icon green">◉</span></div><div class="activity-list">${activity.map(item => `<div class="activity-item"><span class="activity-dot"></span><div class="activity-text">${escapeHtml(item.text)}<small>${escapeHtml(item.time)}</small></div></div>`).join("")}</div></section>
    </div>`;
}

function renderServices() {
  const list = state.services.filter(canSeeService).sort((a, b) => a.date.localeCompare(b.date));
  return `${heading(t("services"), t("servicesSub"), primaryCreateButton())}
    <div class="card card-pad" style="margin-bottom:16px"><div class="section-title"><div><h2>${state.lang === "es" ? "Copia de seguridad" : "Backup & restore"}</h2><p class="subtitle">${state.lang === "es" ? "Guarda tu biblioteca y tus servicios en un archivo para proteger tus datos o moverlos a otro navegador." : "Save your song library and services to a file, so you can protect your data or move it to another browser."}</p></div></div>
      <div class="service-actions" style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn primary" data-action="backup-export">${state.lang === "es" ? "Descargar copia de seguridad" : "Download backup"}</button><button class="btn" data-action="backup-pick">${state.lang === "es" ? "Restaurar desde archivo" : "Restore from backup"}</button><input id="backup-file" type="file" accept=".json,application/json" hidden></div>
      <p class="subtitle" style="margin-top:12px">${state.lang === "es" ? "La restauración reemplaza los datos guardados en este navegador. Exporta una copia primero." : "Restoring replaces the data currently saved in this browser. Export a backup first."}</p></div>
    <div class="card card-pad"><div class="section-title"><div><h2>${t("nextServices")}</h2><p class="subtitle">${state.lang === "es" ? "Elige una reunión para ver el setlist y al equipo." : "Choose a gathering to view its setlist and team."}</p></div></div>
    <div class="service-list">${list.length ? list.map(service => renderServiceCard(service)).join("") : `<div class="empty-state">${t("noServices")}</div>`}</div></div>`;
}

function runSheetRows(service) {
  const durationFor = block => ({ prayer: 5, welcome: 4, scripture: 5, offering: 5, sermon: 30, altar: 10 })[block] || 5;
  const rows = [];
  (service.runBlocks || []).forEach(block => {
    if (block === "songs") {
      serviceSongs(service).forEach(song => {
        rows.push({ name: songName(song), duration: 4, type: "song", song, section: service.songSections && service.songSections[song.id] });
      });
    } else {
      const duration = durationFor(block);
      rows.push({ name: blockName(block), duration, type: "block" });
    }
  });
  let elapsed = 0;
  return rows.map((row, index) => {
    const timeLabel = `${String(Math.floor(elapsed / 60)).padStart(2, "0")}:${String(elapsed % 60).padStart(2, "0")}`;
    elapsed += row.duration;
    return `<div class="run-row ${row.type === "song" ? "run-song" : ""}"><span class="run-time">${timeLabel}</span><span class="run-name">${row.type === "song" && row.section ? `<small class="note">${escapeHtml(sectionLabel(row.section))} · </small>` : ""}${escapeHtml(row.name)}</span><span class="run-dur">${row.duration} ${t("duration")}</span></div>`;
  }).join("");
}
function renderTeamForService(service) {
  const members = serviceMembers(service);
  if (!members.length) return `<div class="empty-state">${t("noTeam")}</div>`;
  return members.map(person => {
    const response = (service.responses || {})[person.id] || (person.role === "leader" ? "accepted" : "pending");
    const status = person.role === "member" ? (response === "declined" ? "unavailable" : response === "accepted" ? "available" : person.status) : "available";
    const memberResponse = currentUser().id === person.id && person.role === "member" && service.memberIds.includes(person.id);
    return `<div class="availability-row"><div class="member-avatar">${initials(person.name)}</div><div class="member-info"><strong>${escapeHtml(person.name)}</strong><small>${escapeHtml(roleName(person.role))} · ${(person.instruments || []).map(key => escapeHtml(t(`instruments.${key}`))).join(", ")}</small></div><div class="member-controls"><span class="pill ${statusClass(status)}">${statusName(status)}</span>${memberResponse && response === "pending" ? `<button class="btn small" data-action="respond" data-id="${escapeHtml(person.id)}" data-response="accepted">${t("accept")}</button><button class="btn small ghost" data-action="respond" data-id="${escapeHtml(person.id)}" data-response="declined">${t("decline")}</button>` : memberResponse && response === "accepted" ? `<button class="btn small ghost danger" data-action="respond" data-id="${escapeHtml(person.id)}" data-response="declined">${t("decline")}</button>` : ""}</div></div>`;
  }).join("");
}
function renderSongRow(song, index, service, editable) {
  const level = Math.min(5, Math.max(1, Number(song.energy) || 1));
  const checked = !!(service.rehearsal || {})[song.id];
  return `<div class="song-row ${service.medley && song.category === "jubilee" ? "medley" : ""}">
    <span class="song-index">${String(index + 1).padStart(2, "0")}</span>
    <div class="song-main"><strong>${escapeHtml(songName(song))}</strong><div class="song-sub"><span>${escapeHtml(song.key)}</span><span>·</span><span>${song.bpm} BPM</span><span>·</span><span class="pill violet">${escapeHtml(categoryName(song.category))}</span>${state.serviceTab === "setlist" && editable ? `<select class="filter-select" aria-label="${state.lang === "es" ? "Sección" : "Section"}" data-action="song-section" data-id="${escapeHtml(song.id)}"><option value="">${state.lang === "es" ? "Sin sección" : "No section"}</option>${["opening","praise","worship","closing"].map(section => `<option value="${section}" ${(service.songSections || {})[song.id] === section ? "selected" : ""}>${escapeHtml(sectionLabel(section))}</option>`).join("")}</select>` : ""}${state.serviceTab === "rehearsal" && checked ? `<span class="pill green">${t("ready")}</span>` : ""}</div></div>
    <div class="song-tools">${state.serviceTab === "rehearsal" ? `${checked ? `<span class="pill green">${t("ready")}</span>` : `<span class="pill gray">${t("pending")}</span>`}${editable ? `<button class="btn small ${checked ? "" : "primary"}" data-action="rehearsal" data-id="${escapeHtml(song.id)}">${checked ? t("markNotReady") : t("markReady")}</button>` : ""}` : `<span class="mini-energy" aria-label="${escapeHtml(t("energyLevel"))} ${level}">${[1, 2, 3, 4, 5].map(n => `<i class="${n <= level ? "on" : ""}"></i>`).join("")}</span><button class="icon-button" aria-label="${t("viewChart")}" title="${t("viewChart")}" data-action="open-song" data-id="${escapeHtml(song.id)}">▤</button>${editable ? `<button class="icon-button" aria-label="${t("previous")}" data-action="move-song" data-id="${escapeHtml(song.id)}" data-dir="-1">↑</button><button class="icon-button" aria-label="${t("next")}" data-action="move-song" data-id="${escapeHtml(song.id)}" data-dir="1">↓</button><button class="icon-button" aria-label="${t("decline")}" data-action="remove-song" data-id="${escapeHtml(song.id)}">×</button>` : ""}`}</div>
  </div>
  ${state.serviceTab === "rehearsal" ? `<div class="field" style="margin:0 0 0 31px"><label for="cue-${escapeHtml(song.id)}">${t("note")}</label>${editable ? `<input id="cue-${escapeHtml(song.id)}" data-action="cue" data-id="${escapeHtml(song.id)}" value="${escapeHtml(cueText(service, song))}" placeholder="${escapeHtml(t("noteExample"))}">` : `<div class="note">${escapeHtml(cueText(service, song))}</div>`}</div>` : ""}`;
}
function energyChart(service) {
  const list = serviceSongs(service);
  if (!list.length) return `<div class="empty-state">${t("noSongs")}</div>`;
  const points = list.map((song, index) => {
    const x = list.length === 1 ? 50 : 14 + (index * 272 / (list.length - 1));
    const y = 87 - ((Math.max(1, Math.min(5, song.energy)) - 1) * 17);
    return `${x},${y}`;
  });
  return `<svg class="energy-chart" viewBox="0 0 300 102" role="img" aria-label="${escapeHtml(t("energy"))}">
    <defs><linearGradient id="arc-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#9078f1" stop-opacity=".2"/><stop offset="1" stop-color="#9078f1" stop-opacity="0"/></linearGradient></defs>
    ${[19, 36, 53, 70, 87].map(y => `<line x1="10" y1="${y}" x2="290" y2="${y}" stroke="#eceaf4" stroke-dasharray="3 4"/>`).join("")}
    <polygon points="14,92 ${points.join(" ")} 286,92" fill="url(#arc-fill)"/>
    ${list.length > 1 ? `<polyline points="${points.join(" ")}" fill="none" stroke="#8065e9" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>` : ""}
    ${points.map(point => { const [x, y] = point.split(","); return `<circle cx="${x}" cy="${y}" r="4" fill="white" stroke="#8065e9" stroke-width="2.5"/>`; }).join("")}
  </svg><div class="energy-labels"><span>${state.lang === "es" ? "Tranquilo" : "Gentle"}</span><span>${state.lang === "es" ? "Energético" : "High energy"}</span></div>`;
}
function transitionAdvice(service) {
  const list = serviceSongs(service);
  if (list.length < 2) return `<div class="empty-state">${t("noTransitions")}</div>`;
  return list.slice(0, -1).map((song, index) => {
    const next = list[index + 1];
    const leftRoot = song.key.replace(/m$/i, "");
    const rightRoot = next.key.replace(/m$/i, "");
    const leftIndex = rootIndices[leftRoot] ?? 0;
    const rightIndex = rootIndices[rightRoot] ?? 0;
    const distance = (rightIndex - leftIndex + 12) % 12;
    const modeChanges = /m$/i.test(song.key) !== /m$/i.test(next.key);
    const same = song.key === next.key;
    const relative = modeChanges && (distance === 3 || distance === 9);
    const close = Math.min(distance, 12 - distance) <= 2;
    const tempoDiff = Math.abs(song.bpm - next.bpm);
    const smooth = same || relative || close;
    const message = same ? `${song.key} → ${next.key}: ${t("sameKey")}` : relative ? `${song.key} → ${next.key}: ${t("relativeKey")}` : smooth ? `${song.key} → ${next.key}: ${t("closeToKey")}` : `${song.key} → ${next.key}: ${t("changeKey")}`;
    return `<div class="transition"><span class="transition-mark ${smooth ? "good" : "warn"}">${smooth ? "✓" : "!"}</span><span><strong>${escapeHtml(songName(song))} → ${escapeHtml(songName(next))}</strong><br>${escapeHtml(message)}${tempoDiff > 45 ? `<br><span class="pill yellow">${t("paceJump")}: ${tempoDiff} BPM</span>` : ""}</span></div>`;
  }).join("");
}
function tempoInsight(service) {
  const list = serviceSongs(service);
  if (list.length < 2) return "";
  const largestJump = Math.max(...list.slice(1).map((song, index) => Math.abs(song.bpm - list[index].bpm)));
  return `<div class="suggestion"><strong style="font-size:10px">${t("paceAlert")}</strong><p>${largestJump > 45 ? `${t("paceJump")}: ${largestJump} BPM` : t("paceOk")}</p></div>`;
}
function suggestedSong(service) {
  const list = serviceSongs(service);
  const remaining = songs.filter(song => !(service.songs || []).includes(song.id));
  if (!remaining.length) return null;
  const last = list[list.length - 1];
  return remaining.sort((a, b) => suggestionScore(a, last) - suggestionScore(b, last))[0];
}
function suggestionScore(song, last) {
  if (!last) return Math.abs(song.energy - 4) + (song.category === "jubilee" ? -1 : 0);
  const keyPenalty = song.key === last.key ? 0 : (song.key.replace(/m$/i, "") === last.key.replace(/m$/i, "") ? 1 : 2);
  return Math.abs(song.energy - last.energy) * 2 + Math.abs(song.bpm - last.bpm) / 30 + keyPenalty;
}
function renderService() {
  const service = currentService() || state.services[0];
  if (!service || !canSeeService(service)) return `<div class="empty-state">${t("noServices")}</div>`;
  const editable = canEditService(service);
  const list = serviceSongs(service);
  const suggestion = suggestedSong(service);
  const headingActions = editable ? `<div class="service-actions"><button class="btn" data-action="edit-service">${state.lang === "es" ? "Editar detalles" : "Edit details"}</button><button class="btn" data-action="duplicate-service">${state.lang === "es" ? "Duplicar" : "Duplicate"}</button><button class="btn danger" data-action="delete-service">${state.lang === "es" ? "Eliminar servicio" : "Delete service"}</button><button class="btn" data-action="print">${t("export")}</button><button class="btn" data-action="share">${t("share")}</button><button class="btn primary" data-action="stage">${t("stage")}</button></div>` : `<div class="service-actions"><button class="btn" data-action="print">${t("export")}</button><button class="btn" data-action="stage">${t("stage")}</button></div>`;
  return `${heading(t("services"), t("servicesSub"), primaryCreateButton())}
    <div class="service-layout">
      <section class="card card-pad"><div class="service-select-list">${state.services.filter(canSeeService).sort((a, b) => a.date.localeCompare(b.date)).map(item => `<button class="service-select-item ${item.id === service.id ? "active" : ""}" data-action="open-service" data-id="${escapeHtml(item.id)}"><div class="date-block"><span class="month">${new Intl.DateTimeFormat(state.lang === "es" ? "es" : "en-US", { month: "short" }).format(new Date(`${item.date}T12:00:00`))}</span><span class="day">${new Date(`${item.date}T12:00:00`).getDate()}</span></div>      <div class="service-info"><h3>${escapeHtml(serviceName(item))}</h3><div class="service-meta">${escapeHtml(templateName(getTemplate(item.template)))} · ${escapeHtml(item.time)}</div></div><span class="pill violet">${item.songs.length} ♪</span></button>`).join("")}</div>
      <div class="service-detail-top"><div><h2>${escapeHtml(serviceName(service))}</h2><p class="subtitle">${dateFormat(service.date)} · ${escapeHtml(service.time)} · ${escapeHtml(templateName(getTemplate(service.template)))}</p><p class="subtitle">${[service.theme, service.scripture, service.worshipLeader].filter(Boolean).map(escapeHtml).join(" · ")}</p></div>${headingActions}</div>
        <div class="tabs-row">
          ${["setlist", "runSheet", "team", "rehearsal"].map(tab => `<button class="tab-button ${state.serviceTab === tab ? "active" : ""}" data-action="service-tab" data-tab="${tab}">${t(tab)}</button>`).join("")}
        </div>
        ${state.serviceTab === "runSheet" ? `<div class="section-title"><div><h3>${t("runSheet")}</h3><p class="subtitle">${state.lang === "es" ? "Canciones y momentos del servicio en un solo orden." : "Songs and service moments in one shared order."}</p></div></div><div class="run-sheet">${runSheetRows(service)}</div>` : ""}
        ${state.serviceTab === "team" ? `<div class="section-title"><div><h3>${t("serviceTeam")}</h3><p class="subtitle">${t("teamPulseSub")}</p></div>${editable ? `<button class="btn small" data-action="assign">${t("assignTeam")}</button>` : ""}</div><div>${renderTeamForService(service)}</div>` : ""}
        ${state.serviceTab === "setlist" || state.serviceTab === "rehearsal" ? `
          <div class="section-title"><div><h3>${state.serviceTab === "rehearsal" ? t("rehearsalChecklist") : t("setlist")}</h3><p class="subtitle">${state.serviceTab === "rehearsal" ? t("noteExample") : `${list.length} ${t("songCount").toLowerCase()} · ${list.length * 4} ${t("duration")}`}</p></div>${editable && state.serviceTab === "setlist" ? `<div class="service-actions"><button class="btn small" data-action="medley">${service.medley ? t("ungroupMedley") : t("groupMedley")}</button><button class="btn small primary" data-action="add-song">${t("addSong")}</button></div>` : ""}</div>
          ${service.medley ? `<div class="medley-header">${t("medley")}</div>` : ""}
          <div class="setlist">${list.length ? list.map((song, index) => renderSongRow(song, index, service, editable)).join("") : `<div class="empty-state"><div class="empty-icon">♪</div><strong>${t("noSongs")}</strong><br>${t("addFirst")}${editable ? `<br><br><button class="btn primary" data-action="add-song">${t("addSong")}</button>` : ""}</div>`}</div>
          ${state.serviceTab === "setlist" ? `<div style="margin-top:17px"><div class="section-title"><div><h3>${t("runSheet")}</h3><p class="subtitle">${state.lang === "es" ? "La música dentro del orden del culto." : "Music in the shared service order."}</p></div><button class="btn small" data-action="service-tab" data-tab="runSheet">${t("runSheet")} →</button></div><div class="run-sheet">${runSheetRows(service)}</div></div>` : ""}
        ` : ""}
      </section>
      <aside class="card card-pad">
        <div class="section-title"><div><h2>${t("energy")}</h2><p class="subtitle">${t("energySub")}</p></div></div>
        ${energyChart(service)}
        <div class="section-title" style="margin:17px 0 7px"><div><h3>${t("transitions")}</h3></div></div>
        <div class="transition-list">${transitionAdvice(service)}</div>
        ${tempoInsight(service)}
        ${suggestion && editable && state.serviceTab === "setlist" ? `<div class="suggestion"><strong style="font-size:10px">${t("suggestion")}</strong><p>${escapeHtml(songName(suggestion))} · ${escapeHtml(suggestion.key)} · ${suggestion.bpm} BPM<br>${t("suggestionSub")}</p><button class="btn small primary" data-action="add-suggested" data-id="${escapeHtml(suggestion.id)}">${t("addSuggested")}</button></div>` : ""}
        ${!editable ? `<div class="suggestion"><strong style="font-size:10px">${t("yourAssignment")}</strong><p>${t("noPermission")}</p></div>` : ""}
      </aside>
    </div>`;
}

function renderSongs() {
  const filter = state.songFilter;
  const query = state.songSearch.trim().toLocaleLowerCase();
  const list = songs.filter(song => (filter === "all" || song.category === filter) && (!query || `${song.en} ${song.es} ${song.artist}`.toLocaleLowerCase().includes(query)));
  return `${heading(t("songs"), t("songsSub"), isManager() ? `<button class="btn primary" data-action="create-song">${t("addNewSong")}</button>` : "")}
    <div class="card card-pad"><div class="toolbar"><div class="search-box"><span>⌕</span><input id="song-search" data-action="song-search" type="search" value="${escapeHtml(state.songSearch)}" placeholder="${escapeHtml(t("searchSongs"))}"></div><select class="filter-select" data-action="song-filter" aria-label="${t("category")}"><option value="all">${t("allCategories")}</option>${["jubilee", "praise", "worship", "ministry", "communion"].map(category => `<option value="${category}" ${filter === category ? "selected" : ""}>${escapeHtml(categoryName(category))}</option>`).join("")}</select></div>
      <div class="table-wrap"><table><thead><tr><th>${t("title")}</th><th>${t("category")}</th><th>Original key</th><th>Preferred key</th><th>${t("tempo")}</th><th>${t("meter")}</th><th>${t("energyLevel")}</th><th>${t("action")}</th></tr></thead><tbody>${list.map(song => {
        const originalKey = song.originalKey || song.key;
        const preferredKey = song.preferredKey || song.key;
        return `<tr><td class="song-title-cell">${escapeHtml(songName(song))}<small>${escapeHtml(t(`languages.${song.lang}`))} · ${escapeHtml(song.artist)}</small></td><td><span class="pill violet">${escapeHtml(categoryName(song.category))}</span></td><td>${escapeHtml(originalKey)}</td><td>${escapeHtml(preferredKey)}</td><td>${song.bpm}</td><td>${escapeHtml(song.meter)}</td><td><span class="mini-energy">${[1, 2, 3, 4, 5].map(n => `<i class="${n <= song.energy ? "on" : ""}"></i>`).join("")}</span></td><td><div class="service-actions"><button class="btn small" data-action="open-song" data-id="${escapeHtml(song.id)}">${t("viewChart")}</button>${isManager() ? `<button class="btn small" data-action="edit-song" data-id="${escapeHtml(song.id)}">Edit</button><button class="btn small ghost danger" data-action="delete-song" data-id="${escapeHtml(song.id)}">Delete</button>` : ""}</div></td></tr>`;
      }).join("") || `<tr><td colspan="8"><div class="empty-state">${t("noMatches")}</div></td></tr>`}</tbody></table></div>
    </div>`;
}

function addSemitone(key, amount) {
  const match = key.match(/^([A-G](?:#|b)?)(m?)$/);
  if (!match) return key;
  const index = rootIndices[match[1]];
  if (index == null) return key;
  return `${noteNames[(index + amount + 120) % 12]}${match[2]}`;
}
function chordPattern(song, key, notation) {
  const minor = /m$/.test(key);
  const root = key.replace(/m$/, "");
  const rootIndex = rootIndices[root] == null ? 0 : rootIndices[root];
  const majorOffsets = [0, 2, 4, 5, 7, 9, 11];
  const minorOffsets = [0, 2, 3, 5, 7, 8, 10];
  const suffixMajor = ["", "m", "m", "", "", "m", "dim"];
  const suffixMinor = ["m", "dim", "", "m", "m", "", ""];
  const solfegeDegrees = minor ? ["La", "Si", "Do", "Re", "Mi", "Fa", "Sol"] : ["Do", "Re", "Mi", "Fa", "Sol", "La", "Si"];
  return (song.pattern || [1, 4, 5, 1]).map(degree => {
    const offset = (minor ? minorOffsets : majorOffsets)[(degree - 1) % 7];
    const index = (rootIndex + offset) % 12;
    const suffix = (minor ? suffixMinor : suffixMajor)[(degree - 1) % 7];
    const base = notation === "solfege" ? solfegeDegrees[(degree - 1) % 7] : noteNames[index];
    return `${base}${suffix}`;
  });
}
function renderSongModal(song) {
  if (!song) return "";
  const editable = currentService() && canEditService(currentService());
  const key = state.previewKey || song.key;
  const chords = chordPattern(song, key, state.notation);
  return `<div class="modal-backdrop" data-action="close-modal"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" data-stop-close="true">
    <div class="modal-head"><div><h2 id="modal-title">${escapeHtml(songName(song))}</h2><p class="subtitle">${escapeHtml(categoryName(song.category))} · ${song.bpm} BPM · ${escapeHtml(song.meter)} · Original: ${escapeHtml(song.originalKey || song.key)} · Church: ${escapeHtml(song.preferredKey || song.key)}</p></div><button class="icon-button" data-action="close-modal" aria-label="${t("close")}">×</button></div>
    <div class="modal-body"><div class="song-detail-grid"><div><div class="eyebrow">${t("key")}</div><div style="display:flex;align-items:center;gap:7px;margin-bottom:14px"><button class="icon-button" data-action="transpose" data-dir="-1">−</button><span class="chart-key">${escapeHtml(key)}</span><button class="icon-button" data-action="transpose" data-dir="1">＋</button><button class="btn small" data-action="reset-key">${t("key")}: ${escapeHtml(song.key)}</button></div><div class="notation-toggle"><button class="${state.notation === "american" ? "active" : ""}" data-action="notation" data-mode="american">${t("american")}</button><button class="${state.notation === "solfege" ? "active" : ""}" data-action="notation" data-mode="solfege">${t("solfege")}</button></div><div class="chart-preview"><div class="eyebrow">${t("demoChart")}</div><div class="chord-line">${chords.map(chord => `<span class="chord">${escapeHtml(chord)}</span>`).join("")}</div><div class="note">${t("chartDisclaimer")}</div></div></div><div><div class="eyebrow">${t("note")}</div><div class="field"><label for="song-lyrics">${t("addLicensedLyrics")}</label><textarea id="song-lyrics" data-action="song-notes" data-id="${escapeHtml(song.id)}" placeholder="${escapeHtml(t("addLicensedLyrics"))}">${escapeHtml(state.songNotes[song.id] || "")}</textarea></div><div class="note">${t("transpose")}: ${escapeHtml(song.originalKey || song.key)} → ${escapeHtml(song.preferredKey || song.key)} · ${t(`languages.${song.lang}`)}</div>${song.notes ? `<div class="chart-preview"><div class="eyebrow">Musician notes</div><p>${escapeHtml(song.notes)}</p></div>` : ""}</div></div></div>
    <div class="modal-footer"><button class="btn" data-action="close-modal">${t("close")}</button>${editable ? `<button class="btn primary" data-action="add-modal-song" data-id="${escapeHtml(song.id)}">${t("addSong")}</button>` : ""}</div>
  </section></div>`;
}

function renderAvailabilityCalendar() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const first = new Date(year, month, 1).getDay();
  const days = new Date(year, month + 1, 0).getDate();
  const me = currentUser();
  const blocked = new Set(state.blockouts.filter(item => item.userId === me.id).map(item => item.date));
  const dayHeads = state.lang === "es" ? ["D", "L", "M", "X", "J", "V", "S"] : ["S", "M", "T", "W", "T", "F", "S"];
  const slots = [...Array(first).fill(null), ...Array.from({ length: days }, (_, index) => index + 1)];
  while (slots.length % 7) slots.push(null);
  return `<div class="availability-calendar">${dayHeads.map(day => `<div class="calendar-head">${day}</div>`).join("")}${slots.map(day => {
    if (!day) return `<div class="calendar-day blank"></div>`;
    const date = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    const isToday = day === now.getDate();
    const isAvailable = !blocked.has(date) && day >= now.getDate() && (me.status || "available") === "available";
    return `<div class="calendar-day ${blocked.has(date) ? "blocked" : isAvailable ? "available" : isToday ? "today" : ""}" title="${blocked.has(date) ? t("unavailable") : isAvailable ? t("available") : ""}">${day}</div>`;
  }).join("")}</div><div class="calendar-legend"><span class="legend-item"><i class="legend-dot"></i>${t("available")}</span><span class="legend-item"><i class="legend-dot red"></i>${t("unavailable")}</span><span class="legend-item">${new Intl.DateTimeFormat(state.lang === "es" ? "es" : "en-US", { month: "long", year: "numeric" }).format(now)}</span></div>`;
}
function renderAvailability() {
  const me = currentUser();
  return `${heading(t("availability"), t("availabilitySub"))}
    <div class="availability-layout">
      <div class="grid">
        <section class="card card-pad"><div class="section-title"><div><h2>${t("myAvailability")}</h2><p class="subtitle">${escapeHtml(me.name)} · ${escapeHtml(roleName(me.role))}</p></div><span class="pill ${statusClass(me.status || "available")}">${statusName(me.status || "available")}</span></div>
          <div class="field"><label for="my-status">${t("editAvailable")}</label><select id="my-status" data-action="my-status"><option value="available" ${(me.status || "available") === "available" ? "selected" : ""}>${t("available")}</option><option value="pending" ${me.status === "pending" ? "selected" : ""}>${t("pending")}</option><option value="unavailable" ${me.status === "unavailable" ? "selected" : ""}>${t("unavailable")}</option></select></div>
          <div class="field"><label>${t("preferredInstruments")}</label><div class="instrument-tags">${instrumentOptions.map(key => `<button class="instrument-tag" data-action="toggle-instrument" data-id="${key}" aria-pressed="${me.instruments.includes(key)}">${me.instruments.includes(key) ? "✓ " : ""}${escapeHtml(t(`instruments.${key}`))}</button>`).join("")}</div></div>
          <div class="field"><label for="blockout-date">${t("blockoutDate")}</label><input type="date" id="blockout-date" min="${nextWeekday(0)}"></div><button class="btn primary" data-action="blockout">${t("saveBlockout")}</button>
        </section>
        <section class="card card-pad"><div class="section-title"><div><h2>${t("roster")}</h2><p class="subtitle">${t("teamPulseSub")}</p></div></div>
          ${state.members.map(person => `<div class="availability-row"><div class="member-avatar">${initials(person.name)}</div><div class="member-info"><strong>${escapeHtml(person.name)}</strong><small>${escapeHtml(roleName(person.role))} · ${person.instruments.map(key => escapeHtml(t(`instruments.${key}`))).join(", ")}</small></div><span class="pill ${statusClass(person.status || "available")}">${statusName(person.status || "available")}</span></div>`).join("")}
        </section>
      </div>
      <section class="card card-pad"><div class="section-title"><div><h2>${t("availabilityCalendar")}</h2><p class="subtitle">${state.lang === "es" ? "Marca fechas en las que no puedes servir." : "Mark dates when you are unable to serve."}</p></div></div>${renderAvailabilityCalendar()}${state.blockouts.filter(item => item.userId === me.id).length ? `<div style="margin-top:13px">${state.blockouts.filter(item => item.userId === me.id).map(item => `<div class="activity-item"><span class="activity-dot" style="background:var(--red)"></span><div class="activity-text">${dateFormat(item.date)}<small>${t("unavailable")}</small></div></div>`).join("")}</div>` : ""}</section>
    </div>`;
}

function renderLearn() {
  const phaseInfo = [
    { title: t("phase1"), sub: t("phase1Sub"), energy: "★★★★★" },
    { title: t("phase2"), sub: t("phase2Sub"), energy: "★★★★☆" },
    { title: t("phase3"), sub: t("phase3Sub"), energy: "★★☆☆☆" },
    { title: t("phase4"), sub: t("phase4Sub"), energy: t("flexible") }
  ];
  const orderName = { corito: t("phases.0"), praise: t("phases.1"), worship: t("phases.2"), altar: t("phases.3") };
  return `${heading(t("learn"), t("learnSub"))}
    <div class="learn-hero"><div><div class="eyebrow" style="color:#c6bbfa">${t("masteryLabel")}</div><h2>${t("tutorialTitle")}</h2><p>${t("tutorialIntro")}</p></div><div class="hero-symbol">✦</div></div>
    <div class="phase-list">${phaseInfo.map((phase, index) => `<div class="phase-card"><div class="phase-number"><span>${index + 1}</span><i>${phase.energy}</i></div><h3>${phase.title}</h3><p>${phase.sub}</p></div>`).join("")}</div>
    <section class="card card-pad" style="margin-top:16px"><div class="section-title"><div><h2>${t("exercise")}</h2><p class="subtitle">${t("exerciseSub")}</p></div></div>
      <div class="exercise-list">${state.exerciseOrder.map((id, index) => `<div class="exercise-item"><span class="song-index">${String(index + 1).padStart(2, "0")}</span><strong>${escapeHtml(orderName[id])}</strong><small>${id === "corito" ? "Em · 126 BPM" : id === "praise" ? "G · 116 BPM" : id === "worship" ? "D · 70 BPM" : "Flexible"}</small><button class="icon-button" data-action="exercise-move" data-index="${index}" data-dir="-1" aria-label="${t("previous")}" ${index === 0 ? "disabled" : ""}>↑</button><button class="icon-button" data-action="exercise-move" data-index="${index}" data-dir="1" aria-label="${t("next")}" ${index === state.exerciseOrder.length - 1 ? "disabled" : ""}>↓</button></div>`).join("")}</div>
      <div class="exercise-result" role="status">${state.exerciseResult || t("flowHint")}</div><button class="btn primary" data-action="check-flow">${t("checkFlow")}</button>
    </section>`;
}

function renderAddSongModal() {
  const query = state.songSearch.trim().toLocaleLowerCase();
  const service = currentService();
  const usedSongIds = new Set(service ? service.songs : []);
  const customSongIds = new Set(state.customSongs.map(song => song.id));
  const availableSongs = songs.filter(song => !usedSongIds.has(song.id) && (!query || `${song.en} ${song.es} ${song.artist}`.toLocaleLowerCase().includes(query)));
  const list = [
    ...availableSongs.filter(song => customSongIds.has(song.id)).reverse(),
    ...availableSongs.filter(song => !customSongIds.has(song.id))
  ].slice(0, 10);
  return `<div class="modal-backdrop" data-action="close-modal"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" data-stop-close="true"><div class="modal-head"><div><h2 id="modal-title">${t("chooseSong")}</h2><p class="subtitle">${t("songsSub")}</p></div><div class="service-actions">${isManager() ? `<button class="btn small primary" data-action="create-song">${t("addNewSong")}</button>` : ""}<button class="icon-button" data-action="close-modal" aria-label="${t("close")}">×</button></div></div><div class="modal-body"><div class="search-box" style="max-width:none;margin-bottom:13px"><span>⌕</span><input data-action="modal-search" type="search" value="${escapeHtml(state.songSearch)}" placeholder="${escapeHtml(t("searchSongs"))}"></div><div class="setlist">${list.map(song => `<div class="song-row"><span class="song-index">♪</span><div class="song-main"><strong>${escapeHtml(songName(song))}</strong><div class="song-sub">${escapeHtml(categoryName(song.category))} · ${escapeHtml(song.key)} · ${song.bpm} BPM</div></div><button class="btn small primary" data-action="add-modal-song" data-id="${escapeHtml(song.id)}">${t("addSong")}</button></div>`).join("") || `<div class="empty-state">${t("noMatches")}</div>`}</div></div></section></div>`;
}
function renderCreateSongModal() {
  const song = state.editingSongId ? songById(state.editingSongId) : null;
  const keys = (selected) => songKeys.map(key => `<option value="${key}" ${key === selected ? "selected" : ""}>${key}</option>`).join("");
  const value = (field, fallback = "") => escapeHtml(song && song[field] != null ? song[field] : fallback);
  const title = song ? "Edit song" : t("addNewSong");
  return `<div class="modal-backdrop" data-action="close-modal"><form class="modal" id="create-song-form" data-editing="${song ? "true" : "false"}" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-head"><div><h2 id="modal-title">${title}</h2><p class="subtitle">${t("songFormSub")}</p></div><button type="button" class="icon-button" data-action="close-modal" aria-label="${t("close")}">×</button></div><div class="modal-body">
    <div class="field"><label for="song-title-en">${t("titleEnglish")}</label><input id="song-title-en" name="en" maxlength="100" value="${value("en")}"></div>
    <div class="field"><label for="song-title-es">${t("titleSpanish")}</label><input id="song-title-es" name="es" maxlength="100" value="${value("es")}"></div>
    <div class="field"><label for="song-artist">${t("artist")}</label><input id="song-artist" name="artist" maxlength="80" value="${value("artist")}"></div>
    <div class="field"><label for="song-language">${t("songLanguage")}</label><select id="song-language" name="lang"><option value="bi" ${value("lang","bi")==="bi"?"selected":""}>${t("languages.bi")}</option><option value="en" ${value("lang","bi")==="en"?"selected":""}>${t("languages.en")}</option><option value="es" ${value("lang","bi")==="es"?"selected":""}>${t("languages.es")}</option></select></div>
    <div class="field"><label for="song-category">${t("category")}</label><select id="song-category" name="category">${songCategories.map(category => `<option value="${category}" ${category === value("category","worship") ? "selected" : ""}>${escapeHtml(categoryName(category))}</option>`).join("")}</select></div>
    <div class="field"><label for="song-original-key">Original key</label><select id="song-original-key" name="originalKey">${keys(song ? (song.originalKey || song.key) : "C")}</select></div>
    <div class="field"><label for="song-preferred-key">Preferred church key</label><select id="song-preferred-key" name="preferredKey">${keys(song ? (song.preferredKey || song.key) : "C")}</select></div>
    <div class="field"><label for="song-bpm">${t("tempo")}</label><input id="song-bpm" name="bpm" type="number" min="30" max="300" step="1" value="${value("bpm",100)}" required></div>
    <div class="field"><label for="song-meter">${t("meter")}</label><select id="song-meter" name="meter">${songMeters.map(meter => `<option value="${meter}" ${meter === value("meter","4/4") ? "selected" : ""}>${meter}</option>`).join("")}</select></div>
    <div class="field"><label for="song-energy">${t("energyLevel")}</label><select id="song-energy" name="energy">${[1,2,3,4,5].map(level => `<option value="${level}" ${String(level) === String(value("energy",3)) ? "selected" : ""}>${level}</option>`).join("")}</select></div>
    <div class="field"><label for="song-notes">Musician notes</label><textarea id="song-notes" name="notes" maxlength="1000" rows="3" placeholder="Arrangement cues, intro, transitions, dynamics...">${value("notes")}</textarea></div>
  </div><div class="modal-footer"><button type="button" class="btn" data-action="close-modal">${t("cancel")}</button><button class="btn primary" type="submit">${song ? "Save changes" : t("createSong")}</button></div></form></div>`;
}

function renderCreateServiceModal() {
  const editing = state.modal === "editService" ? currentService() : null;
  const date = editing ? editing.date : nextSunday();
  const value = (key, fallback = "") => editing && editing[key] != null ? editing[key] : fallback;
  return `<div class="modal-backdrop" data-action="close-modal"><form class="modal" id="create-service-form" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-head"><div><h2 id="modal-title">${editing ? (state.lang === "es" ? "Editar detalles del servicio" : "Edit service details") : t("createServiceTitle")}</h2><p class="subtitle">${t("templateHint")}</p></div><button type="button" class="icon-button" data-action="close-modal" aria-label="${t("close")}">×</button></div><div class="modal-body"><div class="field"><label for="service-name">${t("serviceName")}</label><input id="service-name" name="name" required maxlength="70" value="${escapeHtml(value("name", state.lang === "es" ? "Culto Dominical" : "Sunday Worship"))}"></div><div class="field"><label for="service-template">${t("template")}</label><select id="service-template" name="template">${templates.map(template => `<option value="${template.id}" ${template.id === value("template", "sunday") ? "selected" : ""}>${escapeHtml(templateName(template))}</option>`).join("")}</select></div><div class="field"><label for="service-date">${t("date")}</label><input id="service-date" name="date" type="date" required value="${escapeHtml(date)}"></div><div class="field"><label for="service-time">${t("time")}</label><input id="service-time" name="time" type="time" required value="${escapeHtml(value("time", "10:30"))}"></div><div class="field"><label for="service-theme">${state.lang === "es" ? "Tema del servicio" : "Service theme"}</label><input id="service-theme" name="theme" maxlength="120" value="${escapeHtml(value("theme"))}" placeholder="${state.lang === "es" ? "Ej. Fe que mueve montañas" : "e.g. Faith that moves mountains"}"></div><div class="field"><label for="service-scripture">${state.lang === "es" ? "Pasaje bíblico" : "Scripture reference"}</label><input id="service-scripture" name="scripture" maxlength="100" value="${escapeHtml(value("scripture"))}" placeholder="e.g. Matthew 17:20"></div><div class="field"><label for="service-leader">${state.lang === "es" ? "Líder de alabanza" : "Worship leader"}</label><input id="service-leader" name="worshipLeader" maxlength="100" value="${escapeHtml(value("worshipLeader"))}" placeholder="${state.lang === "es" ? "Nombre del líder" : "Leader's name"}"></div></div><div class="modal-footer"><button type="button" class="btn" data-action="close-modal">${t("cancel")}</button><button class="btn primary" type="submit">${editing ? (state.lang === "es" ? "Guardar cambios" : "Save changes") : t("create")}</button></div></form></div>`;
}
function renderAssignModal() {
  const service = currentService();
  const selected = new Set([...(service.leaderIds || []), ...(service.memberIds || [])]);
  return `<div class="modal-backdrop" data-action="close-modal"><form class="modal" id="assign-form" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-head"><div><h2 id="modal-title">${t("assignTeam")}</h2><p class="subtitle">${escapeHtml(serviceName(service))} · ${dateFormat(service.date)}</p></div><button type="button" class="icon-button" data-action="close-modal" aria-label="${t("close")}">×</button></div><div class="modal-body">${state.members.filter(person => person.role !== "admin").map(person => `<label class="member-check"><input type="checkbox" name="members" value="${escapeHtml(person.id)}" ${selected.has(person.id) ? "checked" : ""}><span><strong>${escapeHtml(person.name)}</strong><br><span class="note">${escapeHtml(roleName(person.role))} · ${person.instruments.map(key => escapeHtml(t(`instruments.${key}`))).join(", ")}</span></span><span class="pill ${statusClass(person.status || "pending")}">${statusName(person.status || "pending")}</span></label>`).join("")}</div><div class="modal-footer"><button type="button" class="btn" data-action="close-modal">${t("cancel")}</button><button class="btn primary" type="submit">${t("saveAssignments")}</button></div></form></div>`;
}
function renderModal() {
  if (state.modal === "song") return renderSongModal(songById(state.selectedSongId));
  if (state.modal === "addSong") return renderAddSongModal();
  if (state.modal === "createSong") return renderCreateSongModal();
  if (state.modal === "createService" || state.modal === "editService") return renderCreateServiceModal();
  if (state.modal === "assign") return renderAssignModal();
  return "";
}
function render() {
  if (state.page === "stage") {
    renderStage();
    return;
  }
  document.body.classList.remove("stage-mode");
  renderShell();
}

function cueText(service, song) {
  const cue = service.cues && service.cues[song.id];
  if (cue === "cueWaymaker" || cue === "cueAltar") return t(cue);
  return cue || t("noteExample");
}
function renderStage() {
  const service = currentService();
  if (!service) { state.page = "services"; render(); return; }
  const list = serviceSongs(service);
  const index = Math.max(0, Math.min(state.stageIndex, list.length - 1));
  const song = list[index];
  const key = state.previewKey || (song && song.key);
  document.body.classList.add("stage-mode");
  app.innerHTML = `<div class="stage-mode"><div class="stage-top"><span>${escapeHtml(serviceName(service))} · ${dateFormat(service.date)}</span><button class="btn" data-action="exit-stage">${t("exitStage")}</button></div>
    <div class="stage-center">${song ? `<div class="stage-title">${escapeHtml(t("stageHint"))} · ${index + 1}/${list.length}</div><div class="stage-song">${escapeHtml(songName(song))}</div><div class="stage-key">${escapeHtml(key)}</div><div class="stage-chords">${chordPattern(song, key, state.notation).map(chord => `<span>${escapeHtml(chord)}</span>`).join("")}</div><div class="stage-note">${escapeHtml(cueText(service, song))}</div><div class="stage-controls"><button class="btn" data-action="stage-prev" ${index === 0 ? "disabled" : ""}>← ${t("previous")}</button><button class="btn" data-action="transpose" data-dir="-1">− ${t("key")}</button><button class="btn" data-action="transpose" data-dir="1">＋ ${t("key")}</button><button class="btn primary" data-action="stage-next" ${index === list.length - 1 ? "disabled" : ""}>${t("next")} →</button></div>` : `<div class="empty-state"><div class="empty-icon">♪</div>${t("noSongs")}<br><button class="btn primary" data-action="exit-stage">${t("exitStage")}</button></div>`}</div></div>`;
}

function addSongToService(id) {
  const service = currentService();
  if (!service || !canEditService(service) || !songById(id) || service.songs.includes(id)) return;
  service.songs.push(id);
  persist();
  state.modal = null;
  state.songSearch = "";
  state.stageIndex = service.songs.length - 1;
  render();
  showToast(t("songAdded"));
}
function moveSong(id, direction) {
  const service = currentService();
  if (!service || !canEditService(service)) return;
  const index = service.songs.indexOf(id);
  const target = index + direction;
  if (index < 0 || target < 0 || target >= service.songs.length) return;
  [service.songs[index], service.songs[target]] = [service.songs[target], service.songs[index]];
  persist();
  render();
}
function setSelectedService(id) {
  const service = state.services.find(item => item.id === id);
  if (!service || !canSeeService(service)) return;
  state.selectedServiceId = service.id;
  state.page = "service";
  state.serviceTab = "setlist";
  state.stageIndex = 0;
  state.previewKey = null;
  persist();
  render();
}
function printServiceDocument() {
  const service = currentService();
  if (!service || !canSeeService(service)) return;
  document.getElementById("print-document")?.remove();
  const list = serviceSongs(service);
  const team = serviceMembers(service);
  const isEs = state.lang === "es";
  const songRows = list.map((song, index) => {
    const section = service.songSections && service.songSections[song.id];
    const cue = cueText(service, song);
    return `<article class="print-song"><div class="print-song-number">${index + 1}</div><div class="print-song-main"><h3>${escapeHtml(songName(song))}</h3><p>${section ? `${escapeHtml(sectionLabel(section))} · ` : ""}${escapeHtml(song.artist || "")} · ${escapeHtml(song.key)} · ${song.bpm} BPM · ${escapeHtml(song.meter || "4/4")}</p>${cue ? `<p class="print-cue"><strong>${isEs ? "Nota para la banda:" : "Band cue:"}</strong> ${escapeHtml(cue)}</p>` : ""}</div></article>`;
  }).join("");
  const runRows = runSheetRows(service);
  const doc = document.createElement("section");
  doc.id = "print-document";
  doc.innerHTML = `<header class="print-header"><div class="print-brand">♫ AlabanzaFlow</div><h1>${escapeHtml(serviceName(service))}</h1><p>${escapeHtml(dateFormat(service.date))} · ${escapeHtml(service.time || "")}</p>${[service.theme, service.scripture, service.worshipLeader].filter(Boolean).map(escapeHtml).join(" · ") ? `<p class="print-meta">${[service.theme, service.scripture, service.worshipLeader].filter(Boolean).map(escapeHtml).join(" · ")}</p>` : ""}</header>
    <section class="print-section"><h2>${isEs ? "Orden del culto" : "Service run of show"}</h2><div class="print-run">${runRows || `<p>${isEs ? "Sin momentos agregados." : "No service moments added."}</p>`}</div></section>
    <section class="print-section"><h2>${isEs ? "Setlist y notas musicales" : "Setlist & music notes"}</h2>${songRows || `<p>${isEs ? "No hay canciones en este servicio." : "No songs in this service."}</p>`}</section>
    <section class="print-section"><h2>${isEs ? "Equipo asignado" : "Assigned team"}</h2><div class="print-team">${team.map(person => `<div><strong>${escapeHtml(person.name)}</strong><span>${escapeHtml(roleName(person.role))}${person.instruments?.length ? ` · ${person.instruments.map(key => escapeHtml(t(`instruments.${key}`))).join(", ")}` : ""}</span></div>`).join("") || `<p>${isEs ? "No hay equipo asignado." : "No team assigned."}</p>`}</div></section>
    <footer class="print-footer">${isEs ? "Preparado con AlabanzaFlow" : "Prepared with AlabanzaFlow"}</footer>`;
  document.body.appendChild(doc);
  document.body.classList.add("printing-service");
  const cleanup = () => { document.body.classList.remove("printing-service"); doc.remove(); window.removeEventListener("afterprint", cleanup); };
  window.addEventListener("afterprint", cleanup, { once: true });
  window.setTimeout(() => { window.print(); window.setTimeout(cleanup, 1200); }, 80);
}

function shareService() {
  const service = currentService();
  if (!service || !service.songs.length) return showToast(t("nothingToShare"), true);
  const summary = `${serviceName(service)} · ${dateFormat(service.date)}\n${serviceSongs(service).map((song, index) => `${index + 1}. ${songName(song)} — ${song.key}, ${song.bpm} BPM`).join("\n")}`;
  const sharedUrl = new URL(location.href);
  sharedUrl.searchParams.set("service", service.id);
  const url = sharedUrl.toString();
  const message = `${summary}${sharedUrl.protocol.startsWith("http") ? `\n\n${url}` : ""}`;
  window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  showToast(t("shareReady"));
}
function createService(form) {
  const data = new FormData(form);
  const template = getTemplate(String(data.get("template")));
  const name = String(data.get("name") || "").trim();
  const date = String(data.get("date") || "");
  const time = String(data.get("time") || "");
  if (!name || !date || !time || !template) return;
  const details = { name, template: template.id, date, time, theme: String(data.get("theme") || "").trim(), scripture: String(data.get("scripture") || "").trim(), worshipLeader: String(data.get("worshipLeader") || "").trim() };
  if (state.modal === "editService") {
    const service = currentService();
    if (!service || !canEditService(service)) return;
    Object.assign(service, details);
    if (!Array.isArray(service.runBlocks)) service.runBlocks = [...template.blocks];
    state.modal = null;
    persist(); render(); showToast(state.lang === "es" ? "Detalles actualizados." : "Service details updated.");
    return;
  }
  const id = `service-${Date.now()}`;
  const newService = {
    id, ...details,
    leaderIds: currentUser().role === "leader" ? [currentUser().id] : [],
    memberIds: [], responses: {}, songs: [], songSections: {}, medley: false, runBlocks: [...template.blocks], rehearsal: {}, cues: {}
  };
  state.services.push(newService);
  state.selectedServiceId = id;
  state.modal = null;
  state.page = "service";
  state.serviceTab = "setlist";
  state.stageIndex = 0;
  persist(); render(); showToast(t("serviceCreated"));
}
function duplicateCurrentService() {
  const source = currentService();
  if (!source || !canEditService(source)) return;
  const copyService = JSON.parse(JSON.stringify(source));
  copyService.id = `service-${Date.now()}-${Math.random().toString(36).slice(2,6)}`;
  copyService.name = `${source.name} (${state.lang === "es" ? "Copia" : "Copy"})`;
  copyService.nameKey = undefined;
  copyService.date = nextSunday();
  copyService.responses = {};
  copyService.rehearsal = {};
  state.services.push(copyService);
  state.selectedServiceId = copyService.id;
  state.page = "service"; state.serviceTab = "setlist"; state.stageIndex = 0;
  persist(); render(); showToast(state.lang === "es" ? "Servicio duplicado. Actualiza la fecha y los detalles." : "Service duplicated. Update its date and details.");
}
function deleteCurrentService() {
  const service = currentService();
  if (!service || !canEditService(service)) return;
  const name = serviceName(service);
  const confirmed = window.confirm(
    state.lang === "es"
      ? `¿Eliminar "${name}"? Esta acción no se puede deshacer.`
      : `Delete "${name}"? This cannot be undone.`
  );
  if (!confirmed) return;
  state.services = state.services.filter(item => item.id !== service.id);
  const nextService = state.services.find(canSeeService) || null;
  state.selectedServiceId = nextService ? nextService.id : null;
  state.modal = null;
  state.modalReturn = null;
  state.serviceTab = "setlist";
  persist();
  render();
  showToast(state.lang === "es" ? "Servicio eliminado." : "Service deleted.");
}
async function createCustomSong(form) {
  if (!isManager()) return;
  const data = new FormData(form);
  const englishTitle = String(data.get("en") || "").trim();
  const spanishTitle = String(data.get("es") || "").trim();
  if (!englishTitle && !spanishTitle) {
    showToast(t("songTitleRequired"), true);
    return;
  }
  const originalKey = String(data.get("originalKey") || "C");
  const preferredKey = String(data.get("preferredKey") || originalKey);
  const record = {
    id: state.editingSongId || "",
    en: englishTitle || spanishTitle,
    es: spanishTitle || englishTitle,
    lang: String(data.get("lang") || "bi"),
    artist: String(data.get("artist") || "").trim() || "Community",
    category: String(data.get("category") || ""),
    key: preferredKey,
    originalKey,
    preferredKey,
    notes: String(data.get("notes") || "").trim().slice(0, 1000),
    bpm: Number(data.get("bpm")),
    meter: String(data.get("meter") || ""),
    energy: Number(data.get("energy"))
  };
  if (!songKeys.includes(originalKey) || !songKeys.includes(preferredKey)) {
    showToast("Choose valid original and preferred keys.", true);
    return;
  }
  if (state.editingSongId) {
    const originalId = state.editingSongId;
    const customIndex = state.customSongs.findIndex(item => item.id === originalId);
    const songIndex = songs.findIndex(item => item.id === originalId);
    if (songIndex < 0) return;
    const previousSong = songs[songIndex];
    const isCustomSong = customIndex >= 0;
    if (isCustomSong) songs.splice(songIndex, 1);
    const temporaryId = isCustomSong ? originalId : `custom-edit-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
    const normalized = normalizeCustomSongs([{ ...record, id: temporaryId }])[0];
    if (!normalized) {
      if (isCustomSong) songs.splice(songIndex, 0, previousSong);
      showToast(state.lang === "es" ? "Revisa los datos de la canción e inténtalo de nuevo." : "Check the song details and try again.", true);
      return;
    }
    const updated = { ...normalized, id: originalId, pattern: previousSong.pattern || [1, 4, 5, 1] };
    const remoteId = remoteSongIdByAppId.get(originalId);
    if (remoteId) {
      const { error } = await window.afSupabase.from("songs").update({
        title: updated.en, artist: updated.artist, original_key: updated.originalKey,
        preferred_key: updated.preferredKey, bpm: updated.bpm, time_signature: updated.meter,
        category: updated.category, notes: updated.notes
      }).eq("id", remoteId).eq("church_id", state.churchId);
      if (error) { showToast(`Song could not be saved to Supabase: ${error.message}`, true); return; }
    }
    if (isCustomSong) {
      state.customSongs[customIndex] = updated;
    } else {
      state.songLibraryOverrides[originalId] = {
        en: updated.en, es: updated.es, artist: updated.artist, lang: updated.lang,
        category: updated.category, originalKey: updated.originalKey, preferredKey: updated.preferredKey,
        bpm: updated.bpm, meter: updated.meter, energy: updated.energy, notes: updated.notes
      };
    }
    songs.splice(songIndex, 0, updated);
    state.editingSongId = null;
    state.modal = null;
    persist();
    render();
    showToast("Song updated.");
    return;
  }
  let id;
  do { id = `custom-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`; } while (songById(id));
  const song = normalizeCustomSongs([{ ...record, id }])[0];
  if (!song) {
    showToast(state.lang === "es" ? "Revisa los datos de la canción e inténtalo de nuevo." : "Check the song details and try again.", true);
    return;
  }
  const { data: insertedSong, error: insertError } = await window.afSupabase.from("songs").insert({
    church_id: state.churchId, title: song.en, artist: song.artist, original_key: song.originalKey,
    preferred_key: song.preferredKey, bpm: song.bpm, time_signature: song.meter,
    category: song.category, notes: song.notes, created_by: authUser.id
  }).select("id").single();
  if (insertError) { showToast(`Song could not be saved to Supabase: ${insertError.message}`, true); return; }
  song.id = `custom-${insertedSong.id}`;
  remoteSongIdByAppId.set(song.id, insertedSong.id);
  state.customSongs.push(song);
  songs.push(song);
  state.modal = state.modalReturn;
  state.modalReturn = null;
  state.songSearch = "";
  persist();
  render();
  showToast(t("customSongSaved"));
}

function downloadDataBackup() {
  const raw = localStorage.getItem(storageKey);
  let data;
  try { data = raw ? JSON.parse(raw) : {}; } catch (error) { showToast("Your saved data could not be read. No backup was created.", true); return; }
  const backup = { format: "alabanzaflow-backup", version: 1, createdAt: new Date().toISOString(), data };
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `alabanzaflow-backup-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(link); link.click(); link.remove();
  URL.revokeObjectURL(url);
  showToast(state.lang === "es" ? "Copia de seguridad descargada." : "Backup downloaded.");
}
function restoreDataBackup(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const backup = JSON.parse(String(reader.result || ""));
      const data = backup && backup.format === "alabanzaflow-backup" && backup.version === 1 ? backup.data : null;
      if (!data || typeof data !== "object" || !Array.isArray(data.services) || !Array.isArray(data.customSongs) || !Array.isArray(data.members)) {
        throw new Error("This file is not a supported AlabanzaFlow backup.");
      }
      if (!window.confirm(state.lang === "es" ? "Esto reemplazará los datos de AlabanzaFlow guardados en este navegador. ¿Continuar?" : "This will replace the AlabanzaFlow data saved in this browser. Continue?")) return;
      localStorage.setItem(storageKey, JSON.stringify(data));
      window.alert(state.lang === "es" ? "Copia restaurada. La aplicación se actualizará." : "Backup restored. The app will now reload.");
      window.location.reload();
    } catch (error) {
      window.alert(error && error.message ? error.message : "Could not restore this backup. Your current data was not changed.");
    }
  };
  reader.onerror = () => window.alert("The selected backup file could not be read.");
  reader.readAsText(file);
}

app.addEventListener("click", async event => {
  const target = event.target.closest("[data-action]");
  if (!target) return;
  if (target.classList.contains("modal-backdrop") && event.target !== target) return;
  const action = target.dataset.action;
  const id = target.dataset.id;
  if (action === "signout") { window.afSupabase.auth.signOut().finally(() => location.assign("index.html")); }
  else if (action === "backup-export") downloadDataBackup();
  else if (action === "backup-pick") document.getElementById("backup-file")?.click();
  else if (action === "navigate") { state.page = target.dataset.page; state.modal = null; render(); }
  else if (action === "language") { state.lang = target.dataset.lang; persist(); render(); }
  else if (action === "create-service") { state.editingServiceId = null; state.modal = "createService"; render(); }
  else if (action === "edit-service") { state.modal = "editService"; render(); }
  else if (action === "duplicate-service") duplicateCurrentService();
  else if (action === "delete-service") deleteCurrentService();
  else if (action === "close-modal") { state.modal = null; state.modalReturn = null; state.editingSongId = null; state.editingServiceId = null; render(); }
  else if (action === "open-service") setSelectedService(id);
  else if (action === "service-tab") { state.serviceTab = target.dataset.tab; render(); }
  else if (action === "add-song") { state.modal = "addSong"; state.songSearch = ""; render(); }
  else if (action === "create-song" && isManager()) { state.editingSongId = null; state.modalReturn = state.modal === "addSong" ? "addSong" : null; state.modal = "createSong"; render(); }
  else if (action === "edit-song" && isManager()) { state.editingSongId = id; state.modalReturn = null; state.modal = "createSong"; render(); }
  else if (action === "delete-song" && isManager()) {
    const usedByService = state.services.some(service => (service.songs || []).includes(id));
    if (usedByService) {
      showToast("This song is used in a saved service. Remove it from that setlist before deleting it.", true);
    } else if (window.confirm("Delete this song from your library? This cannot be undone.")) {
      const remoteId = remoteSongIdByAppId.get(id);
      if (remoteId) {
        const { error } = await window.afSupabase.from("songs").delete()
          .eq("id", remoteId).eq("church_id", state.churchId);
        if (error) { showToast(`Song could not be deleted from Supabase: ${error.message}`, true); return; }
        remoteSongIdByAppId.delete(id);
      }
      state.customSongs = state.customSongs.filter(song => song.id !== id);
      state.deletedSongIds = [...new Set([...state.deletedSongIds, id])];
      delete state.songLibraryOverrides[id];
      const songIndex = songs.findIndex(song => song.id === id);
      if (songIndex >= 0) songs.splice(songIndex, 1);
      delete state.songNotes[id];
      persist(); render(); showToast("Song deleted.");
    }
  }
  else if (action === "open-song") { state.selectedSongId = id; state.previewKey = null; state.modal = "song"; render(); }
  else if (action === "add-modal-song") addSongToService(id);
  else if (action === "move-song") moveSong(id, Number(target.dataset.dir));
  else if (action === "remove-song") {
    const service = currentService();
    if (service && canEditService(service)) { service.songs = service.songs.filter(songId => songId !== id); persist(); render(); showToast(t("songRemoved")); }
  } else if (action === "add-suggested") addSongToService(id);
  else if (action === "medley") {
    const service = currentService();
    if (service && canEditService(service)) { service.medley = !service.medley; persist(); render(); showToast(t("medleySaved")); }
  } else if (action === "rehearsal") {
    const service = currentService();
    if (service && canEditService(service)) { service.rehearsal = service.rehearsal || {}; service.rehearsal[id] = !service.rehearsal[id]; persist(); render(); }
  } else if (action === "assign") { state.modal = "assign"; render(); }
  else if (action === "respond") {
    const service = currentService();
    if (service && service.memberIds.includes(id) && currentUser().id === id) {
      service.responses = service.responses || {};
      service.responses[id] = target.dataset.response;
      const person = memberById(id);
      if (person) person.status = target.dataset.response === "accepted" ? "available" : "unavailable";
      persist(); render(); showToast(t("responseSaved"));
    }
  } else if (action === "blockout") {
    const input = document.getElementById("blockout-date");
    if (!input || !input.value) { if (input) { input.focus(); input.reportValidity(); } return; }
    if (!state.blockouts.some(item => item.userId === currentUser().id && item.date === input.value)) state.blockouts.push({ userId: currentUser().id, date: input.value });
    persist(); render(); showToast(t("dateSaved"));
  } else if (action === "toggle-instrument") {
    const user = currentUser();
    user.instruments = user.instruments || [];
    user.instruments = user.instruments.includes(id) ? user.instruments.filter(instrument => instrument !== id) : [...user.instruments, id];
    persist(); render();
  } else if (action === "transpose") {
    const song = state.page === "stage" ? serviceSongs(currentService())[state.stageIndex] : songById(state.selectedSongId);
    if (song) { state.previewKey = addSemitone(state.previewKey || song.key, Number(target.dataset.dir)); render(); }
  } else if (action === "reset-key") { state.previewKey = null; render(); }
  else if (action === "notation") { state.notation = target.dataset.mode; render(); }
  else if (action === "print") { printServiceDocument(); }
  else if (action === "share") shareService();
  else if (action === "stage") { state.stageIndex = 0; state.previewKey = null; state.page = "stage"; render(); }
  else if (action === "exit-stage") { state.page = "service"; state.previewKey = null; render(); }
  else if (action === "stage-next") { state.stageIndex = Math.min(serviceSongs(currentService()).length - 1, state.stageIndex + 1); state.previewKey = null; render(); }
  else if (action === "stage-prev") { state.stageIndex = Math.max(0, state.stageIndex - 1); state.previewKey = null; render(); }
  else if (action === "exercise-move") {
    const index = Number(target.dataset.index);
    const next = index + Number(target.dataset.dir);
    if (next >= 0 && next < state.exerciseOrder.length) {
      [state.exerciseOrder[index], state.exerciseOrder[next]] = [state.exerciseOrder[next], state.exerciseOrder[index]];
      state.exerciseResult = ""; render();
    }
  } else if (action === "check-flow") {
    const expected = ["corito", "praise", "worship", "altar"];
    state.exerciseResult = state.exerciseOrder.every((item, index) => item === expected[index]) ? t("flowGood") : t("flowTry");
    render();
  }
});

app.addEventListener("change", event => {
  const target = event.target;
  if (target.id === "backup-file") { restoreDataBackup(target.files && target.files[0]); target.value = ""; return; }
  if (target.dataset.action === "song-section") {
    const service = currentService();
    if (service && canEditService(service)) { service.songSections = service.songSections || {}; if (target.value) service.songSections[target.dataset.id] = target.value; else delete service.songSections[target.dataset.id]; persist(); render(); }
  } else if (target.dataset.action === "song-filter") {
    state.songFilter = target.value; render();
  } else if (target.dataset.action === "my-status") {
    currentUser().status = target.value; persist(); render();
  }
});
app.addEventListener("input", event => {
  const target = event.target;
  if (target.dataset.action === "song-search" || target.dataset.action === "modal-search") {
    const cursor = target.selectionStart;
    state.songSearch = target.value;
    render();
    const replacement = document.querySelector(target.dataset.action === "song-search" ? "#song-search" : '[data-action="modal-search"]');
    if (replacement) { replacement.focus(); replacement.setSelectionRange(cursor, cursor); }
  } else if (target.dataset.action === "cue") {
    const service = currentService();
    if (service && canEditService(service)) { service.cues = service.cues || {}; service.cues[target.dataset.id] = target.value; persist(); }
  } else if (target.dataset.action === "song-notes") {
    state.songNotes[target.dataset.id] = target.value;
    persist();
  }
});
app.addEventListener("submit", event => {
  if (event.target.id === "create-service-form") {
    event.preventDefault();
    createService(event.target);
  } else if (event.target.id === "assign-form") {
    event.preventDefault();
    const service = currentService();
    if (!service || !canEditService(service)) return;
    const selected = [...new FormData(event.target).getAll("members")].map(String);
    service.leaderIds = selected.filter(id => memberById(id)?.role === "leader");
    service.memberIds = selected.filter(id => memberById(id)?.role === "member");
    service.responses = service.responses || {};
    service.memberIds.forEach(id => { if (!service.responses[id] || service.responses[id] === "declined") service.responses[id] = "pending"; });
    Object.keys(service.responses).forEach(id => { if (!service.memberIds.includes(id)) delete service.responses[id]; });
    state.modal = null;
    persist(); render(); showToast(t("assignmentSaved"));
  } else if (event.target.id === "create-song-form") {
    event.preventDefault();
    createCustomSong(event.target);
  }
});

render();

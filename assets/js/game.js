'use strict';

const scenarios = [
  {
    id: "phishing-email",
    title: "Correo electrónico sospechoso del 'banco'",
    description: "Recibes un correo que parece ser de tu banco, pidiéndote que hagas clic en un enlace para verificar tu cuenta debido a 'actividad inusual'. El logo se ve un poco raro.",
    insight: "Los ataques de phishing intentan robar tus datos imitando a entidades de confianza. Siempre verifica la fuente antes de hacer clic.",
    choices: [
      {
        text: "Haces clic en el enlace e introduces tu usuario y contraseña como te piden.",
        impact: { reputation: -10, privacy: -15, resilience: -10 },
        feedback: {
          type: "negative",
          message: "Caíste en una trampa de phishing. Tus credenciales bancarias han sido robadas, poniendo en riesgo tus finanzas."
        }
      },
      {
        text: "Ignoras el correo y lo eliminas. Si tienes dudas, accedes a tu banco desde su web oficial o app, nunca desde un enlace.",
        impact: { reputation: 5, privacy: 10, resilience: 8 },
        feedback: {
          type: "positive",
          message: "¡Excelente! Has evitado un ataque de phishing. Siempre desconfía de los enlaces en correos no solicitados."
        }
      },
      {
        text: "Respondes al correo pidiendo más información para asegurarte de que son ellos.",
        impact: { reputation: -5, privacy: -5, resilience: -5 },
        feedback: {
          type: "negative",
          message: "Mala idea. Al responder, confirmas que tu correo está activo, lo que puede llevar a más intentos de estafa."
        }
      }
    ]
  },
  {
    id: "public-wifi",
    title: "Uso de una red Wi-Fi pública",
    description: "Estás en una cafetería con Wi-Fi gratis y necesitas hacer una transferencia bancaria urgente. La red no tiene contraseña.",
    insight: "Las redes Wi-Fi públicas y abiertas no son seguras. Los ciberdelincuentes pueden interceptar fácilmente los datos que envías.",
    choices: [
      {
        text: "Te conectas y realizas la transferencia. La urgencia es lo primero.",
        impact: { reputation: -5, privacy: -15, resilience: -10 },
        feedback: {
          type: "negative",
          message: "Te has expuesto a un gran riesgo. Alguien podría haber capturado tus datos bancarios en la red no segura."
        }
      },
      {
        text: "Decides no usar el Wi-Fi público para operaciones sensibles. Usas los datos de tu móvil para hacer la transferencia.",
        impact: { reputation: 5, privacy: 10, resilience: 8 },
        feedback: {
          type: "positive",
          message: "¡Buena decisión! Has protegido tu información sensible utilizando una conexión segura como la de tus datos móviles."
        }
      },
      {
        text: "Te conectas al Wi-Fi público pero usas una VPN (Red Privada Virtual) para cifrar tu conexión antes de hacer la transferencia.",
        impact: { reputation: 8, privacy: 10, resilience: 10 },
        feedback: {
          type: "positive",
          message: "¡Movimiento de experto! Usar una VPN en redes públicas cifra tu información y te protege de espías."
        }
      }
    ]
  },
  {
    id: "strong-password",
    title: "Creación de una nueva contraseña",
    description: "Te registras en una nueva red social y te pide crear una contraseña. Piensas en usar la misma de siempre para no olvidarla.",
    insight: "Reutilizar contraseñas es muy arriesgado. Si una cuenta es comprometida, todas las demás que usen la misma contraseña también lo estarán.",
    choices: [
      {
        text: "Usas '123456' porque es fácil de recordar.",
        impact: { reputation: -10, privacy: -15, resilience: -10 },
        feedback: {
          type: "negative",
          message: "Esa contraseña es extremadamente débil y fácil de adivinar. Tu cuenta podría ser hackeada en segundos."
        }
      },
      {
        text: "Creas una contraseña larga y única que combina letras, números y símbolos, y la guardas en un gestor de contraseñas.",
        impact: { reputation: 10, privacy: 10, resilience: 8 },
        feedback: {
          type: "positive",
          message: "¡Perfecto! Una contraseña fuerte y única, gestionada de forma segura, es tu mejor defensa."
        }
      },
      {
        text: "Usas el nombre de tu mascota seguido de tu año de nacimiento. Es personal y fácil de recordar.",
        impact: { reputation: -5, privacy: -10, resilience: -8 },
        feedback: {
          type: "negative",
          message: "Esa información es fácil de encontrar en tus redes sociales. Un atacante podría adivinarla sin mucho esfuerzo."
        }
      }
    ]
  },
  {
    id: "privacy-settings",
    title: "Configuración de privacidad en redes sociales",
    description: "Acabas de crear un perfil en una nueva red social. Por defecto, tu perfil es público y todo el mundo puede ver tus publicaciones y fotos.",
    insight: "Controlar quién ve tu información es clave para gestionar tu huella digital. Revisa siempre la configuración de privacidad.",
    choices: [
      {
        text: "Lo dejas como está. No tienes nada que ocultar y quieres conseguir muchos seguidores.",
        impact: { reputation: -5, privacy: -10, resilience: -5 },
        feedback: {
          type: "negative",
          message: "Dejar tu perfil público expone tu información a cualquiera, incluyendo a personas con malas intenciones."
        }
      },
      {
        text: "Buscas la configuración de privacidad y cambias tu perfil a 'Privado', para que solo tus amigos aceptados puedan ver tu contenido.",
        impact: { reputation: 5, privacy: 10, resilience: 5 },
        feedback: {
          type: "positive",
          message: "¡Bien hecho! Tomar el control de tu privacidad te permite decidir quién tiene acceso a tu vida digital."
        }
      },
      {
        text: "Configuras quién puede ver tus publicaciones futuras, pero dejas todo lo anterior como público.",
        impact: { reputation: 0, privacy: -5, resilience: 0 },
        feedback: {
          type: "negative",
          message: "Es un paso, pero no es suficiente. La información que ya has compartido sigue estando expuesta a todo el mundo."
        }
      }
    ]
  },
  {
    id: "sharing-personal-info",
    title: "Compartir información personal en un foro",
    description: "En un foro sobre tu hobby favorito, alguien pregunta en qué barrio vives para organizar una quedada. Otros usuarios ya han respondido.",
    insight: "Compartir datos como tu ubicación exacta en foros públicos puede ser peligroso. Sé siempre vago con tu información personal.",
    choices: [
      {
        text: "Publicas tu dirección exacta para que la gente sepa dónde es.",
        impact: { reputation: -10, privacy: -15, resilience: -10 },
        feedback: {
          type: "negative",
          message: "Nunca compartas tu dirección en un foro público. Has puesto en riesgo tu seguridad física."
        }
      },
      {
        text: "Respondes diciendo que te interesa, pero propones organizar la quedada en un lugar público y conocido, sin revelar dónde vives.",
        impact: { reputation: 8, privacy: 8, resilience: 8 },
        feedback: {
          type: "positive",
          message: "¡Inteligente! Muestras interés sin comprometer tu seguridad personal. La coordinación se puede hacer por mensaje privado."
        }
      },
      {
        text: "Dices el nombre de tu barrio. No es tu dirección exacta, así que no pasa nada.",
        impact: { reputation: -5, privacy: -8, resilience: -5 },
        feedback: {
          type: "negative",
          message: "Aunque no es tu dirección, sigues dando una pista importante sobre tu ubicación. Es mejor evitarlo."
        }
      }
    ]
  },
  {
    id: "fake-news",
    title: "Noticia impactante en redes sociales",
    description: "Ves una noticia en Facebook con un titular muy alarmante sobre un político. Un amigo la ha compartido, pero la fuente es un blog que no conoces.",
    insight: "Las noticias falsas (fake news) se propagan rápidamente. Antes de compartir, verifica la información en fuentes fiables.",
    choices: [
      {
        text: "La compartes inmediatamente. Si lo dice tu amigo y suena tan grave, debe ser verdad.",
        impact: { reputation: -10, privacy: 0, resilience: -8 },
        feedback: {
          type: "negative",
          message: "Has contribuido a la desinformación. Compartir sin verificar daña tu credibilidad y la de los demás."
        }
      },
      {
        text: "Buscas el titular en un buscador y compruebas si medios de comunicación conocidos y fiables están reportando la misma noticia.",
        impact: { reputation: 10, privacy: 5, resilience: 8 },
        feedback: {
          type: "positive",
          message: "¡Excelente práctica! Verificar la información antes de compartir es un pilar de la ciudadanía digital responsable."
        }
      },
      {
        text: "Comentas en la publicación de tu amigo preguntando si está seguro de que es verdad.",
        impact: { reputation: 5, privacy: 2, resilience: 5 },
        feedback: {
          type: "positive",
          message: "Es una buena forma de fomentar el pensamiento crítico, aunque lo ideal es que tú también verifiques por tu cuenta."
        }
      }
    ]
  },
  {
    id: "online-scam",
    title: "Oferta increíble en una tienda online",
    description: "Encuentras un anuncio en Instagram de una tienda que vende zapatillas de marca a un 90% de descuento. La web tiene un diseño un poco pobre.",
    insight: "Las ofertas que son 'demasiado buenas para ser verdad' suelen ser estafas. Investiga la tienda antes de comprar.",
    choices: [
      {
        text: "¡Es un chollo! Compras tres pares con tu tarjeta de crédito antes de que se acabe la oferta.",
        impact: { reputation: -5, privacy: -15, resilience: -10 },
        feedback: {
          type: "negative",
          message: "Es muy probable que sea una estafa. Puede que nunca recibas las zapatillas y, peor aún, que hayan robado los datos de tu tarjeta."
        }
      },
      {
        text: "Buscas opiniones de la tienda en internet y no encuentras nada. Tampoco tienen información de contacto clara. Decides no comprar.",
        impact: { reputation: 5, privacy: 10, resilience: 8 },
        feedback: {
          type: "positive",
          message: "¡Bien investigado! Has detectado las señales de una posible tienda fraudulenta y has protegido tu dinero."
        }
      },
      {
        text: "Pagas con una tarjeta de prepago con el saldo justo, por si acaso.",
        impact: { reputation: 0, privacy: -5, resilience: 2 },
        feedback: {
          type: "negative",
          message: "Aunque has limitado el daño financiero, sigues dando tus datos a una posible red de estafadores. Es mejor evitarlo por completo."
        }
      }
    ]
  },
  {
    id: "cyberbullying",
    title: "Comentario ofensivo en tu publicación",
    description: "Subes una foto a Instagram y una persona que no conoces deja un comentario muy ofensivo y desagradable sobre tu apariencia.",
    insight: "El ciberacoso es un problema serio. No tienes por qué tolerarlo. Usa las herramientas de la plataforma para protegerte.",
    choices: [
      {
        text: "Le respondes con un insulto aún mayor. No vas a dejar que se salga con la suya.",
        impact: { reputation: -10, privacy: 0, resilience: -8 },
        feedback: {
          type: "negative",
          message: "Entrar en una guerra de insultos solo empeora la situación y puede atraer más acoso. No alimentes al troll."
        }
      },
      {
        text: "Borras el comentario, bloqueas al usuario y lo reportas a la plataforma por acoso. No quieres ese tipo de negatividad.",
        impact: { reputation: 10, privacy: 8, resilience: 10 },
        feedback: {
          type: "positive",
          message: "¡Acción perfecta! Has utilizado las herramientas a tu disposición para eliminar el problema de raíz y proteger tu espacio."
        }
      },
      {
        text: "No haces nada y dejas el comentario. No quieres que piense que te ha afectado.",
        impact: { reputation: -5, privacy: 0, resilience: -5 },
        feedback: {
          type: "negative",
          message: "Ignorarlo puede parecer una opción fuerte, pero permite que el acoso permanezca visible y normaliza ese comportamiento."
        }
      }
    ]
  },
  {
    id: "digital-footprint",
    title: "Una foto antigua de una fiesta",
    description: "Un amigo te etiqueta en una foto de hace 10 años en la que sales en una fiesta un poco descontrolada. Estás buscando trabajo activamente.",
    insight: "Tu huella digital es tu currículum online. Lo que publicas (o publican sobre ti) puede ser visto por futuros empleadores.",
    choices: [
      {
        text: "Te ríes y la dejas. Es parte de tu pasado y no tiene nada de malo.",
        impact: { reputation: -8, privacy: -5, resilience: -5 },
        feedback: {
          type: "negative",
          message: "Aunque sea tu pasado, un reclutador podría interpretarlo negativamente y afectar a tus oportunidades laborales."
        }
      },
      {
        text: "Le pides a tu amigo que, por favor, quite la etiqueta o borre la foto, explicándole que estás en un proceso de búsqueda de empleo.",
        impact: { reputation: 8, privacy: 8, resilience: 8 },
        feedback: {
          type: "positive",
          message: "¡Buena gestión de tu reputación! Es importante cuidar tu imagen profesional online, y tus amigos deberían entenderlo."
        }
      },
      {
        text: "Quitas la etiqueta tú mismo y ajustas tu privacidad para que necesites aprobar las etiquetas antes de que aparezcan en tu perfil.",
        impact: { reputation: 10, privacy: 10, resilience: 10 },
        feedback: {
          type: "positive",
          message: "¡Control total! No solo solucionas el problema actual, sino que tomas medidas proactivas para evitar que vuelva a pasar."
        }
      }
    ]
  },
  {
    id: "2fa",
    title: "Activación de la autenticación en dos pasos (2FA)",
    description: "Tu servicio de correo te sugiere activar la 'verificación en dos pasos' (2FA), que requiere un código de tu teléfono además de la contraseña para iniciar sesión.",
    insight: "La 2FA añade una capa de seguridad crucial. Aunque tu contraseña sea robada, los atacantes no podrán acceder sin tu segundo factor.",
    choices: [
      {
        text: "La activas inmediatamente. Un paso extra merece la pena por la seguridad adicional.",
        impact: { reputation: 5, privacy: 15, resilience: 12 },
        feedback: {
          type: "positive",
          message: "¡Decisión inteligente! Has fortalecido enormemente la seguridad de tu cuenta más importante."
        }
      },
      {
        text: "Lo ignoras. Te parece un engorro tener que usar el teléfono cada vez que inicias sesión.",
        impact: { reputation: -5, privacy: -10, resilience: -10 },
        feedback: {
          type: "negative",
          message: "La comodidad no debería estar por encima de la seguridad. Tu cuenta es vulnerable si solo depende de una contraseña."
        }
      },
      {
        text: "Lo pospones para más tarde. Ahora no tienes tiempo para eso.",
        impact: { reputation: -2, privacy: -5, resilience: -5 },
        feedback: {
          type: "negative",
          message: "La procrastinación es el enemigo de la seguridad. Un ataque puede ocurrir en cualquier momento."
        }
      }
    ]
  },
  {
    id: "geotagging",
    title: "Etiquetar la ubicación en tus fotos de vacaciones",
    description: "Estás de vacaciones en un lugar increíble y quieres subir fotos a Instagram etiquetando la ubicación en tiempo real para que todos vean dónde estás.",
    insight: "Geolocalizar tus publicaciones en tiempo real informa a todo el mundo de que no estás en casa, lo que puede ser un riesgo de seguridad.",
    choices: [
      {
        text: "Publicas las fotos con la ubicación exacta al momento. ¡Que el mundo lo sepa!",
        impact: { reputation: -5, privacy: -12, resilience: -8 },
        feedback: {
          type: "negative",
          message: "Estás anunciando públicamente que tu casa está vacía. Esto es una invitación para los ladrones."
        }
      },
      {
        text: "Decides esperar a volver a casa para subir las fotos de tus vacaciones. Así puedes disfrutar del momento y no comprometes tu seguridad.",
        impact: { reputation: 8, privacy: 10, resilience: 8 },
        feedback: {
          type: "positive",
          message: "¡La mejor opción! Disfrutas de tus vacaciones y compartes tus recuerdos de forma segura cuando ya no hay riesgo."
        }
      },
      {
        text: "Publicas las fotos, pero sin etiquetar la ubicación. Solo tus amigos cercanos saben que estás fuera.",
        impact: { reputation: 2, privacy: 5, resilience: 5 },
        feedback: {
          type: "positive",
          message: "Es más seguro que etiquetar la ubicación, pero si tu perfil es público, la gente puede deducir por el paisaje que no estás en casa."
        }
      }
    ]
  },
  {
    id: "app-permissions",
    title: "Permisos de una nueva aplicación de linterna",
    description: "Descargas una aplicación de linterna para el móvil. Al instalarla, te pide acceso a tus contactos, micrófono y ubicación.",
    insight: "Las aplicaciones a menudo piden más permisos de los que necesitan para funcionar. Cuestiona siempre por qué una app necesita acceso a tus datos.",
    choices: [
      {
        text: "Aceptas todos los permisos sin leer. Quieres usar la linterna ya.",
        impact: { reputation: -5, privacy: -15, resilience: -10 },
        feedback: {
          type: "negative",
          message: "Has dado acceso a tus datos privados a una aplicación que no los necesita. Podría estar espiándote o vendiendo tu información."
        }
      },
      {
        text: "Te parece sospechoso. Deniegas los permisos y buscas otra aplicación de linterna que no pida accesos innecesarios (o usas la que ya viene en tu móvil).",
        impact: { reputation: 8, privacy: 12, resilience: 10 },
        feedback: {
          type: "positive",
          message: "¡Excelente juicio crítico! Has protegido tu privacidad al cuestionar los permisos de la aplicación y buscar una alternativa segura."
        }
      },
      {
        text: "Le das acceso solo a la ubicación, pero no a los contactos ni al micrófono.",
        impact: { reputation: -2, privacy: -8, resilience: -5 },
        feedback: {
          type: "negative",
          message: "Es mejor que dar acceso a todo, pero ¿por qué una linterna necesita tu ubicación? Sigue siendo un riesgo innecesario."
        }
      }
    ]
  },
  {
    id: "cookies",
    title: "Banner de cookies en una web",
    description: "Entras en una web de noticias y te aparece un gran banner sobre cookies. Te da la opción de 'Aceptar todo' o 'Configurar'.",
    insight: "Las cookies de seguimiento recopilan datos sobre tu navegación para mostrarte anuncios personalizados. Tienes derecho a rechazarlas.",
    choices: [
      {
        text: "Haces clic en 'Aceptar todo' para que el banner desaparezca rápido y poder leer la noticia.",
        impact: { reputation: 0, privacy: -8, resilience: -2 },
        feedback: {
          type: "negative",
          message: "Has permitido que la web y sus socios te rastreen por internet. Tu actividad de navegación ahora será monitorizada."
        }
      },
      {
        text: "Te tomas un momento para entrar en 'Configurar' y desactivas todas las cookies que no son estrictamente necesarias para que la web funcione.",
        impact: { reputation: 5, privacy: 10, resilience: 8 },
        feedback: {
          type: "positive",
          message: "¡Has ejercido tu derecho a la privacidad! Al rechazar las cookies no esenciales, reduces el rastreo de tu actividad online."
        }
      },
      {
        text: "Ignoras el banner y sigues navegando por la web como si nada.",
        impact: { reputation: 0, privacy: -5, resilience: -2 },
        feedback: {
          type: "negative",
          message: "En muchos casos, ignorar el banner equivale a aceptar las cookies por defecto. No has evitado el rastreo."
        }
      }
    ]
  },
  {
    id: "viral-challenge",
    title: "Un reto viral peligroso en TikTok",
    description: "Se ha puesto de moda un reto en TikTok que consiste en hacer una acrobacia un poco peligrosa. Tus amigos lo están haciendo y te animan a unirte.",
    insight: "Los retos virales pueden ser divertidos, pero algunos conllevan riesgos físicos reales. Tu seguridad es más importante que la popularidad.",
    choices: [
      {
        text: "Lo haces y lo subes. ¡No quieres ser menos que tus amigos y quieres los 'likes'!",
        impact: { reputation: -8, privacy: 0, resilience: -15 },
        feedback: {
          type: "negative",
          message: "Te has arriesgado a sufrir una lesión grave por unos cuantos 'likes'. Ninguna tendencia vale más que tu salud."
        }
      },
      {
        text: "Te niegas a hacerlo y les dices a tus amigos que es peligroso. Propones hacer un reto diferente que sea divertido y seguro.",
        impact: { reputation: 10, privacy: 5, resilience: 12 },
        feedback: {
          type: "positive",
          message: "¡Mucha madurez! Has priorizado tu seguridad y has intentado influir positivamente en tus amigos. Eres un verdadero líder."
        }
      },
      {
        text: "No lo haces, pero animas a tus amigos mientras lo intentan.",
        impact: { reputation: -5, privacy: 0, resilience: -8 },
        feedback: {
          type: "negative",
          message: "Aunque no participes, alentar a otros a hacer algo peligroso también es irresponsable. Podrías haber intervenido."
        }
      }
    ]
  },
  {
    id: "terms-of-service",
    title: "Términos y Condiciones de un nuevo juego online",
    description: "Te descargas un nuevo juego para el móvil. Antes de empezar, te muestra un larguísimo texto de 'Términos y Condiciones' con un botón de 'Aceptar'.",
    insight: "Los Términos y Condiciones son un contrato legal. Aunque sean largos, contienen información importante sobre cómo se usarán tus datos.",
    choices: [
      {
        text: "Aceptas sin leer. Nadie lee eso y solo quieres jugar.",
        impact: { reputation: -2, privacy: -10, resilience: -5 },
        feedback: {
          type: "negative",
          message: "Podrías haber aceptado que la empresa venda tus datos personales o que no se haga responsable si pierdes todo tu progreso."
        }
      },
      {
        text: "Buscas en internet un resumen de los términos y condiciones de ese juego. Otros usuarios suelen destacar los puntos más problemáticos.",
        impact: { reputation: 8, privacy: 5, resilience: 8 },
        feedback: {
          type: "positive",
          message: "¡Un atajo inteligente! Aprovechas la inteligencia colectiva para informarte sin tener que leer el documento completo."
        }
      },
      {
        text: "Lees por encima buscando palabras clave como 'datos', 'privacidad', 'vender' o 'terceros' para entender qué harán con tu información.",
        impact: { reputation: 10, privacy: 8, resilience: 8 },
        feedback: {
          type: "positive",
          message: "¡Lectura estratégica! No necesitas leerlo todo, pero buscar los puntos clave te da el control sobre tu información."
        }
      }
    ]
  }
];

const SCENARIO_ART = {
  "phishing-email": { src: "assets/content/impersonation.svg", alt: "Ilustración de phishing y suplantación de identidad" },
  "public-wifi": { src: "assets/content/ops-takeover.svg", alt: "Ilustración de una red Wi-Fi pública" },
  "strong-password": { src: "assets/content/automation-token.svg", alt: "Ilustración de una contraseña segura" },
  "privacy-settings": { src: "assets/content/behind-the-scenes.svg", alt: "Ilustración de configuración de privacidad" },
  "sharing-personal-info": { src: "assets/content/headhunter-dm.svg", alt: "Ilustración de compartir información personal" },
  "fake-news": { src: "assets/content/crisis-hashtag.svg", alt: "Ilustración de noticias falsas" },
  "online-scam": { src: "assets/content/deepfake-invite.svg", alt: "Ilustración de una estafa online" },
  "cyberbullying": { src: "assets/content/community-live.svg", alt: "Ilustración de ciberacoso" },
  "digital-footprint": { src: "assets/content/metrics-leak.svg", alt: "Ilustración de huella digital" },
  "2fa": { src: "assets/content/data-room-escalation.svg", alt: "Ilustración de autenticación en dos pasos" },
  "geotagging": { src: "assets/content/sponsor-disclosure.svg", alt: "Ilustración de geoetiquetado" },
  "app-permissions": { src: "assets/content/genai-presence.svg", alt: "Ilustración de permisos de aplicaciones" },
  "cookies": { src: "assets/content/algorithmic-bias.svg", alt: "Ilustración de cookies y rastreo" },
  "viral-challenge": { src: "assets/content/collab-thread.svg", alt: "Ilustración de un reto viral" },
  "terms-of-service": { src: "assets/content/employee-advocacy.svg", alt: "Ilustración de términos y condiciones" }
};

const LOCKED_SCENARIO_ART = {
  src: "assets/content/mission-briefing.svg",
  alt: "Briefing de misión en una nave espacial listo para comenzar",
};

class AudioEngine {
  constructor() {
    this.context = null;
  }

  async ensureContext() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) {
      throw new Error("AudioContext no disponible en este navegador.");
    }

    if (!this.context) {
      this.context = new AudioCtx();
    }

    if (this.context.state === "suspended") {
      await this.context.resume();
    }

    return this.context;
  }

  getContext() {
    return this.context;
  }
}

class AmbientSoundscape {
  constructor(engine) {
    this.engine = engine;
    this.context = null;
    this.masterGain = null;
    this.layers = [];
    this.isReady = false;
  }

  async prepare() {
    if (this.isReady) {
      this.context = await this.engine.ensureContext();
      return;
    }

    this.context = await this.engine.ensureContext();
    this.masterGain = this.context.createGain();
    this.masterGain.gain.setValueAtTime(0, this.context.currentTime);
    this.masterGain.connect(this.context.destination);

    this.layers = [
      this.createToneLayer(174.61, 0.18), // F3
      this.createToneLayer(261.63, 0.12), // C4
      this.createNoiseLayer(0.05),
    ];

    this.layers.forEach((layer) => layer.connect(this.masterGain));
    this.isReady = true;
  }

  createToneLayer(frequency, gainValue) {
    const osc = this.context.createOscillator();
    osc.type = "sine";
    osc.frequency.value = frequency;

    const gain = this.context.createGain();
    gain.gain.value = gainValue;

    const lfo = this.context.createOscillator();
    lfo.type = "sine";
    lfo.frequency.value = Math.random() * 0.2 + 0.05;
    const lfoGain = this.context.createGain();
    lfoGain.gain.value = gainValue * 0.6;
    lfo.connect(lfoGain);
    lfoGain.connect(gain.gain);

    osc.connect(gain);
    osc.start();
    lfo.start();

    return gain;
  }

  createNoiseLayer(gainValue) {
    const bufferSize = this.context.sampleRate * 2;
    const buffer = this.context.createBuffer(1, bufferSize, this.context.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i += 1) {
      data[i] = (Math.random() * 2 - 1) * 0.4;
    }

    const noiseSource = this.context.createBufferSource();
    noiseSource.buffer = buffer;
    noiseSource.loop = true;

    const gain = this.context.createGain();
    gain.gain.value = gainValue;

    noiseSource.connect(gain);
    noiseSource.start();

    return gain;
  }

  async enable() {
    await this.prepare();
    const now = this.context.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(0.18, now, 0.45);
  }

  async disable() {
    if (!this.isReady || !this.context) {
      return;
    }
    const now = this.context.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(0, now, 0.35);
  }
}

class InteractionSoundboard {
  constructor(engine) {
    this.engine = engine;
  }

  async play(type) {
    try {
      const context = await this.engine.ensureContext();
      const osc = context.createOscillator();
      const gain = context.createGain();
      gain.gain.value = 0;

      const now = context.currentTime;
      let frequency = 520;
      let duration = 0.15;

      if (type === "hover") {
        frequency = 880;
        duration = 0.08;
      } else if (type === "success") {
        frequency = 660;
        duration = 0.22;
      } else if (type === "alert") {
        frequency = 320;
        duration = 0.28;
        osc.type = "triangle";
      }

      osc.frequency.setValueAtTime(frequency, now);
      if (osc.type !== "triangle") {
        osc.type = "sine";
      }
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.18, now + 0.02);
      gain.gain.linearRampToValueAtTime(0, now + duration);

      osc.connect(gain);
      gain.connect(context.destination);
      osc.start(now);
      osc.stop(now + duration + 0.05);
    } catch (error) {
      console.warn("No se pudo reproducir el sonido:", error);
    }
  }
}

const INITIAL_SCORE = 65;
const MAX_SCORE = 100;
const MIN_SCORE = 0;

const state = {
  missionStarted: false,
  currentScenarioIndex: 0,
  scores: {
    reputation: INITIAL_SCORE,
    privacy: INITIAL_SCORE,
    resilience: INITIAL_SCORE,
  },
  currentChoiceResolved: false,
  decisions: [],
  missionCompleted: false,
  audioEnabled: false,
};

const elements = {
  startMission: document.getElementById("start-mission"),
  nextButton: document.getElementById("next-scenario"),
  resetMission: document.getElementById("reset-mission"),
  generateReport: document.getElementById("generate-report"),
  scenarioTitle: document.getElementById("scenario-title"),
  scenarioDescription: document.getElementById("scenario-description"),
  scenarioChoices: document.getElementById("scenario-choices"),
  scenarioFeedback: document.getElementById("scenario-feedback"),
  progressLabel: document.getElementById("progress-index"),
  reflectionWrapper: document.getElementById("reflection-log"),
  reflectionEntries: document.getElementById("reflection-entries"),
  scoreReputation: document.getElementById("score-reputation"),
  scorePrivacy: document.getElementById("score-privacy"),
  scoreResilience: document.getElementById("score-resilience"),
  scenarioCard: document.getElementById("scenario-card"),
  toggleAudio: document.getElementById("toggle-audio"),
  scenarioVisual: document.getElementById("scenario-visual"),
};

const audioEngine = new AudioEngine();
const ambientSound = new AmbientSoundscape(audioEngine);
const interactionSounds = new InteractionSoundboard(audioEngine);

function clamp(value) {
  return Math.min(MAX_SCORE, Math.max(MIN_SCORE, value));
}

function updateScoreboard() {
  elements.scoreReputation.textContent = Math.round(state.scores.reputation);
  elements.scorePrivacy.textContent = Math.round(state.scores.privacy);
  elements.scoreResilience.textContent = Math.round(state.scores.resilience);

  const metrics = ["reputation", "privacy", "resilience"];
  metrics.forEach((metric) => {
    const card = document.querySelector(`.score-card[data-metric="${metric}"]`);
    if (!card) return;
    const value = state.scores[metric];
    card.dataset.level = value >= 80 ? "optimo" : value >= 60 ? "atento" : "riesgo";
  });
}

function createChoiceElement(choice, index) {
  const item = document.createElement("li");
  item.className = "choice";

  const button = document.createElement("button");
  button.type = "button";
  button.textContent = choice.text;
  button.dataset.choiceIndex = index;
  button.disabled = !state.missionStarted;
  registerInteractiveElement(button);

  button.addEventListener("click", () => {
    if (!state.missionStarted || state.currentChoiceResolved) {
      return;
    }
    handleChoiceSelection(choice, item);
  });

  item.appendChild(button);
  return item;
}

function shuffle(array) {
  let currentIndex = array.length,  randomIndex;

  // While there remain elements to shuffle.
  while (currentIndex != 0) {

    // Pick a remaining element.
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    // And swap it with the current element.
    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex], array[currentIndex]];
  }

  return array;
}

function renderScenario() {
  if (!state.missionStarted) {
    elements.scenarioCard.classList.add("scenario--locked");
    elements.scenarioTitle.textContent = "Laboratorio en espera";
    elements.scenarioDescription.textContent =
      "Inicia la misión para desbloquear los escenarios interactivos y comenzar a tomar decisiones estratégicas.";
    elements.scenarioChoices.innerHTML = "";
    const placeholder = document.createElement("li");
    placeholder.className = "scenario__placeholder";
    placeholder.textContent =
      "Pulsa «Iniciar misión» para simular decisiones de ciudadanía e identidad digital.";
    elements.scenarioChoices.appendChild(placeholder);
    elements.scenarioFeedback.hidden = true;
    elements.nextButton.disabled = true;
    state.currentChoiceResolved = false;
    updateScenarioVisual();
    updateProgressLabel();
    updateScoreboard();
    return;
  }

  const scenario = scenarios[state.currentScenarioIndex];
  elements.scenarioCard.classList.remove("scenario--locked");
  elements.scenarioTitle.textContent = scenario.title;
  elements.scenarioDescription.textContent = scenario.description;
  updateScenarioVisual(scenario.id, scenario.title);

  elements.scenarioChoices.innerHTML = "";
  const shuffledChoices = shuffle([...scenario.choices]);
  shuffledChoices.forEach((choice, index) => {
    const item = createChoiceElement(choice, index);
    elements.scenarioChoices.appendChild(item);
  });

  elements.scenarioFeedback.hidden = true;
  elements.scenarioFeedback.textContent = "";
  elements.scenarioFeedback.classList.remove("feedback--negative");
  elements.nextButton.disabled = true;
  state.currentChoiceResolved = false;

  updateProgressLabel();
  updateScoreboard();
}

function updateProgressLabel() {
  if (!state.missionStarted) {
    elements.progressLabel.textContent = "Misión pendiente";
    return;
  }

  if (state.missionCompleted) {
    elements.progressLabel.textContent = "¡Misión completada!";
    return;
  }

  const current = state.currentScenarioIndex + 1;
  const total = scenarios.length;
  elements.progressLabel.textContent = `Escenario ${current} de ${total}`;
}

function describeImpact(impact) {
  return Object.entries(impact)
    .map(([metric, value]) => {
      const sign = value > 0 ? "+" : "";
      const label =
        metric === "reputation"
          ? "Reputación"
          : metric === "privacy"
          ? "Privacidad"
          : "Resiliencia";
      return `${label} ${sign}${value}`;
    })
    .join(" · ");
}

function handleChoiceSelection(choice, element) {
  applyImpact(choice.impact);
  showFeedback(choice.feedback);
  lockChoices(element);
  registerDecision(choice);
  interactionSounds.play(choice.feedback.type === "negative" ? "alert" : "success");
  elements.nextButton.disabled = false;
  state.currentChoiceResolved = true;
  elements.generateReport.disabled = true;
}

function lockChoices(selectedItem) {
  const items = elements.scenarioChoices.querySelectorAll(".choice");
  items.forEach((item) => {
    const button = item.querySelector("button");
    if (item === selectedItem) {
      item.classList.add("choice--selected");
    } else {
      item.classList.add("choice--locked");
    }
    button.disabled = true;
  });
}

function applyImpact(impact) {
  state.scores.reputation = clamp(state.scores.reputation + (impact.reputation || 0));
  state.scores.privacy = clamp(state.scores.privacy + (impact.privacy || 0));
  state.scores.resilience = clamp(state.scores.resilience + (impact.resilience || 0));
  updateScoreboard();
}

function showFeedback(feedback) {
  elements.scenarioFeedback.hidden = false;
  elements.scenarioFeedback.textContent = feedback.message;
  elements.scenarioFeedback.classList.toggle(
    "feedback--negative",
    feedback.type === "negative"
  );
}

function registerDecision(choice) {
  const scenario = scenarios[state.currentScenarioIndex];
  const finalScores = { ...state.scores };
  state.decisions.push({
    scenarioId: scenario.id,
    scenarioTitle: scenario.title,
    choiceText: choice.text,
    feedbackType: choice.feedback.type,
    feedbackMessage: choice.feedback.message,
    impact: choice.impact,
    insight: scenario.insight,
    finalScores,
  });
  renderReflection();
}

function renderReflection() {
  if (!state.decisions.length) {
    elements.reflectionWrapper.hidden = true;
    elements.reflectionEntries.innerHTML = "";
    return;
  }

  elements.reflectionWrapper.hidden = false;
  elements.reflectionEntries.innerHTML = "";

  state.decisions.forEach((decision, index) => {
    const entry = document.createElement("li");
    const tone = decision.feedbackType === "positive" ? "✔" : "⚠";
    entry.innerHTML = `<strong>${tone} ${index + 1}. ${decision.scenarioTitle}:</strong> ${decision.feedbackMessage} <br><em>Huella:</em> ${describeImpact(
      decision.impact
    )}. <em>Insight:</em> ${decision.insight}`;
    elements.reflectionEntries.appendChild(entry);
  });
}

function goToNextScenario() {
  if (!state.currentChoiceResolved) {
    return;
  }

  if (state.currentScenarioIndex === scenarios.length - 1) {
    finalizeMission();
    return;
  }

  state.currentScenarioIndex += 1;
  renderScenario();
}

function finalizeMission() {
  state.missionCompleted = true;
  elements.nextButton.disabled = true;
  elements.nextButton.textContent = "Misión completada";
  elements.generateReport.disabled = false;
  elements.scenarioFeedback.hidden = false;
  elements.scenarioFeedback.textContent =
    "Excelente trabajo. Revisa el resumen ejecutivo y descarga el informe para definir tus próximos compromisos.";
  elements.scenarioFeedback.classList.remove("feedback--negative");
  updateProgressLabel();
}

function resetMission() {
  state.missionStarted = false;
  state.currentScenarioIndex = 0;
  state.scores = {
    reputation: INITIAL_SCORE,
    privacy: INITIAL_SCORE,
    resilience: INITIAL_SCORE,
  };
  state.currentChoiceResolved = false;
  state.decisions = [];
  state.missionCompleted = false;

  elements.startMission.disabled = false;
  elements.startMission.textContent = "Iniciar misión";
  elements.nextButton.textContent = "Siguiente escenario";
  elements.generateReport.disabled = true;
  elements.reflectionWrapper.hidden = true;
  elements.scenarioFeedback.hidden = true;

  renderScenario();
  updateProgressLabel();
  updateScoreboard();
}

function generateReport() {
  if (!state.missionCompleted) {
    return;
  }

  const date = new Date().toLocaleString("es-ES", {
    dateStyle: "long",
    timeStyle: "short",
  });

  const scoreSummary = `Puntajes finales\n- Reputación profesional: ${Math.round(
    state.scores.reputation
  )}\n- Protección de datos: ${Math.round(state.scores.privacy)}\n- Resiliencia digital: ${Math.round(
    state.scores.resilience
  )}`;

  const decisionsSummary = state.decisions
    .map((decision, index) => {
      return `${index + 1}. ${decision.scenarioTitle}\n   • Decisión: ${decision.choiceText}\n   • Evaluación: ${decision.feedbackMessage}\n   • Impacto: ${describeImpact(decision.impact)}\n   • Insight: ${decision.insight}`;
    })
    .join("\n\n");

  const recommendations =
    "Próximos pasos sugeridos\n- Documenta políticas internas que respalden tus decisiones clave.\n- Agenda una revisión semestral de tu huella pública y configuraciones de privacidad.\n- Define indicadores de reputación digital y monitorea menciones con alertas automatizadas.";

  const reportContent = `Informe de Huella Digital Responsable\nFecha: ${date}\n\n${scoreSummary}\n\n${decisionsSummary}\n\n${recommendations}\n`;

  const blob = new Blob([reportContent], {
    type: "text/plain;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `informe-huella-${Date.now()}.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function startMission() {
  if (state.missionStarted) {
    return;
  }
  state.missionStarted = true;
  elements.startMission.textContent = "Misión en curso";
  elements.startMission.disabled = true;
  updateProgressLabel();
  renderScenario();
  document.getElementById("scenario-lab").scrollIntoView({ behavior: "smooth" });
}

function updateAudioToggle() {
  const active = state.audioEnabled;
  const label = active ? "Música · ON" : "Música · OFF";
  elements.toggleAudio.textContent = label;
  elements.toggleAudio.setAttribute("aria-pressed", active ? "true" : "false");
  elements.toggleAudio.setAttribute(
    "aria-label",
    active ? "Desactivar música ambiental" : "Activar música ambiental"
  );
  elements.toggleAudio.classList.toggle("toggle-audio--active", active);
}

async function handleAudioToggle() {
  state.audioEnabled = !state.audioEnabled;
  updateAudioToggle();
  try {
    if (state.audioEnabled) {
      await ambientSound.enable();
    } else {
      await ambientSound.disable();
    }
  } catch (error) {
    console.error(error);
    state.audioEnabled = false;
    elements.toggleAudio.disabled = true;
    elements.toggleAudio.textContent = "Música no disponible";
    elements.toggleAudio.setAttribute("aria-pressed", "false");
    elements.toggleAudio.setAttribute("aria-label", "Música no disponible en este dispositivo");
    elements.toggleAudio.classList.remove("toggle-audio--active");
  }
}

function setupEventListeners() {
  elements.startMission.addEventListener("click", startMission);
  elements.nextButton.addEventListener("click", goToNextScenario);
  elements.resetMission.addEventListener("click", () => {
    resetMission();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  elements.generateReport.addEventListener("click", generateReport);
  if (elements.toggleAudio) {
    elements.toggleAudio.addEventListener("click", () => {
      handleAudioToggle();
    });
  }
}

function init() {
  registerInteractiveElement(elements.startMission);
  registerInteractiveElement(elements.toggleAudio);
  registerInteractiveElement(elements.nextButton);
  registerInteractiveElement(elements.resetMission);
  registerInteractiveElement(elements.generateReport);
  renderScenario();
  updateScoreboard();
  renderReflection();
  elements.generateReport.disabled = true;
  setupEventListeners();
  updateAudioToggle();
  attachPanelSensors();
}

init();

function registerInteractiveElement(element) {
  if (!element || element.dataset.sfxBound) {
    return;
  }
  element.dataset.sfxBound = "true";
  element.addEventListener("pointerdown", () => {
    interactionSounds.play("tap");
  });
  element.addEventListener("mouseenter", () => {
    interactionSounds.play("hover");
  });
}

function updateScenarioVisual(id = null, title = "") {
  if (!elements.scenarioVisual) {
    return;
  }
  const art = id ? SCENARIO_ART[id] : LOCKED_SCENARIO_ART;
  if (!art) {
    elements.scenarioVisual.hidden = true;
    return;
  }
  elements.scenarioVisual.hidden = false;
  elements.scenarioVisual.src = art.src;
  elements.scenarioVisual.alt = title ? `${title} · ${art.alt}` : art.alt;
}

function attachPanelSensors() {
  const panels = document.querySelectorAll(".panel");
  panels.forEach((panel) => {
    panel.addEventListener("mouseenter", () => interactionSounds.play("hover"));
  });
}

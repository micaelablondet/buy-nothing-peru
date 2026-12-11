/** Peruvian Spanish (informal tú). docs/SRD.md §0 / AGENTS.md §4. */

export const copy = {
  appName: "Barrio",
  tagline: "Dona y pide entre vecinos, sin precio.",

  entrar: {
    kicker: "Donar y pedir entre vecinos",
    title: "Lo que sobra en una casa o depa, le falta a otro",
    lede: "Barrio es una app para tu comunidad: publicas lo que ya no usas, o pides lo que necesitas. Sin precio.",
    ctaGoogle: "Regístrate con Google",
    ctaSignIn: "¿Ya tienes cuenta? Inicia sesión",
    ctaStub: "Continuar (prueba local)",
    terms: "Términos",
    privacy: "Privacidad",
    oauthError: "No pudimos completar el ingreso con Google. Intenta de nuevo.",
    googleMissing:
      "Google no está configurado aún. Pide a Mica las credenciales o entra en local con Continuar (prueba local).",
    sections: {
      whatLabel: "01 — Qué es",
      whatTitle: "Una lista de donaciones",
      whatBody:
        "Ves lo que ofrecen tus vecinos y lo que buscan. Fotos, distrito, un botón. Nada de marketplace ni precios.",
      howLabel: "02 — Cómo funciona",
      howTitle: "Eliges a quién le toca, luego WhatsApp",
      howBody:
        "Si publicas, eliges a una persona interesada. Ahí recién se revelan los números para coordinar el recojo.",
      freeLabel: "03 — Por qué gratis",
      freeTitle: "Porque el punto es no comprar",
      freeBody:
        "Barrio no cobra comisión. Es un piloto entre vecinos: menos cosas nuevas, más cosas que ya están cerca.",
    },
  },

  invite: {
    title: "Código de invitación",
    body: "Por ahora Barrio es solo para el piloto del edificio. Pide el código en el grupo de WhatsApp.",
    codeLabel: "Código",
    placeholder: "Ej. BARRIO-PILOTO",
    cta: "Entrar",
    invalid: "Código inválido",
  },

  onboarding: {
    title: "Completa tu perfil",
    body: "Necesitamos tu WhatsApp para coordinar entregas (no se muestra en el feed).",
    name: "Nombre",
    whatsapp: "WhatsApp",
    whatsappHint: "Celular peruano, 9 dígitos (ej. 987654321)",
    whatsappPlaceholder: "987654321",
    district: "Distrito",
    cta: "Guardar y continuar",
  },

  profile: {
    title: "Mi perfil",
    edit: "Guardar cambios",
    saved: "Perfil actualizado.",
    delete: "Eliminar mi cuenta",
    deleteConfirm:
      "Esto borra tus datos personales y retira tus publicaciones abiertas. ¿Continuar?",
    deleted: "Cuenta eliminada.",
    myPosts: "Mis publicaciones",
  },

  shell: {
    home: "Inicio",
    search: "Busca",
    publish: "Publica",
    profile: "Perfil",
    navAria: "Principal",
    brandHome: "Barrio, ir a Inicio",
    greeting: "Hola, {name}",
    signOut: "Salir",
    inviteSomeone: "Invitar a alguien",
    menuOpen: "Abrir menú",
    menuClose: "Cerrar menú",
    menuAria: "Menú",
    inbox: "Notificaciones",
    inboxUnread: "{count} sin leer",
  },

  search: {
    title: "Busca",
    placeholder: "Ej. disfraz, bici, peluche…",
    submit: "Buscar",
    hint: "Busca por título o descripción en tu distrito.",
    emptyQuery:
      "Escribe algo para buscar entre las donaciones y los pedidos abiertos.",
    noResults: "No encontramos nada con «{query}». Prueba con otra palabra.",
    typeRegalo: "Donación",
    typePido: "Pedido",
  },

  inbox: {
    title: "Notificaciones",
    empty: "No tienes notificaciones todavía.",
    forPost: "por «{title}»",
  },

  feed: {
    tabRegalos: "Donaciones",
    tabPidos: "Pedidos",
    emptyRegalos: "Aún no hay donaciones abiertas en tu distrito.",
    emptyPidos: "Aún no hay pedidos abiertos en tu distrito.",
    by: "de {name}",
  },

  publish: {
    title: "Publica",
    chooseType: "¿Qué quieres publicar?",
    regalo: "Donación",
    pido: "Pedido",
    regaloHint: "Algo que das gratis a un vecino.",
    pidoHint: "Algo que necesitas; un vecino puede ofrecerlo.",
    titleLabel: "Título",
    descriptionLabel: "Descripción",
    photosLabel: "Fotos",
    photosHintRegalo: "1 a 3 fotos (obligatorio).",
    photosHintPido: "Foto de referencia opcional (máx. 1).",
    addPhotos: "Añadir fotos",
    noneChosen: "Ninguna foto elegida",
    photosSelected: "{count} foto(s)",
    submit: "Publicar",
    publishing: "Publicando…",
    prohibitedTitle: "No publiques",
    prohibitedIntro:
      "Antes de publicar, revisa que no sea nada de esta lista:",
  },

  report: {
    label: "Reportar",
    title: "Reportar",
    reasonLabel: "Motivo",
    textLabel: "Detalle (opcional)",
    submit: "Enviar reporte",
    thanks: "Gracias. Revisaremos este reporte.",
    close: "Cerrar",
  },

  disc: {
    title: "¿Cómo lo habrías hecho sin Barrio?",
    submit: "Enviar",
    dismiss: "Ahora no",
    thanks: "Gracias por tu respuesta.",
  },

  admin: {
    title: "Admin",
    reports: "Reportes abiertos",
    posts: "Publicaciones",
    invites: "Códigos de invitación",
    metrics: "Métricas",
    remove: "Remover",
    removeConfirm: "¿Remover esta publicación? Dejará de verse en el feed y en la página pública.",
    emptyReports: "No hay reportes abiertos.",
    newInvite: "Nuevo código",
    activate: "Activar",
    deactivate: "Desactivar",
    accounts: "Cuentas",
    chWeek: "Entregas esta semana (CH/wk)",
    responseRate: "Tasa de respuesta 48h",
    medianPost: "Mediana tiempo de publicación",
    inflation: "Confirmación de recibido",
    discBreakdown: "Respuestas DISC-01",
    link: "Ir a admin",
    viewPost: "Ver publicación",
    active: "Activo",
    inactive: "Inactivo",
  },

  post: {
    back: "Volver",
    withdraw: "Retirar publicación",
    withdrawConfirm: "¿Retirar esta publicación? Dejará de verse en el feed.",
    verInteresados: "Ver interesados",
    verOfertas: "Ver ofertas",
    meInteresa: "Me interesa",
    yoTengo: "Yo tengo",
    yaTeIntereso: "Ya te interesó",
    yaOfreciste: "Ya ofreciste",
    withdrawResponse: "Retirar mi respuesta",
    capRegalo: "Ya hay 7 interesados",
    capPido: "Ya hay 7 ofertas",
    responsesEmpty: "Aún no hay respuestas.",
    choose: "Elegir",
    chooseConfirm: "¿Elegir a {name}? No se puede cambiar después.",
    goHandoff: "Ir al recojo",
    shareWhatsApp: "Compartir en WhatsApp",
    /** Pedido (masculine). Action label `Entregado` stays in handoff.delivered. */
    statusPedido: {
      open: "Abierto",
      chosen: "Elegido",
      delivered: "Entregado",
      withdrawn: "Retirado",
      expired: "Venció",
      removed: "Eliminado",
      closed: "Cerrado",
    },
    /** Donación (feminine agreement, DEC-34). */
    statusDonacion: {
      open: "Abierta",
      chosen: "Elegida",
      delivered: "Entregada",
      withdrawn: "Retirada",
      expired: "Venció",
      removed: "Eliminada",
      closed: "Cerrada",
    },
    yaResuelto: "Ya resuelto",
    vencio: "Venció",
    reopen: "Volver a publicar",
  },

  respond: {
    titleRegalo: "Me interesa",
    titlePido: "Yo tengo",
    note: "Nota",
    noteHint: "Máx. 140 caracteres",
    previewAs: "Así te verá: {name} · {district}",
    addPhoto: "Añadir foto",
    confirm: "Enviar",
    pidoDefault: "Hola, yo tengo esto y te lo regalo.",
    close: "Cerrar",
  },

  handoff: {
    title: "Coordina el recojo",
    with: "Con {name}",
    writeWhatsApp: "Escribir por WhatsApp",
    tip: "Coordina el recojo en un lugar público y de día.",
    delivered: "Entregado",
    received: "Lo recibí",
    receivedDone: "Confirmaste que lo recibiste.",
  },

  myPosts: {
    title: "Mis publicaciones",
    empty: "Todavía no has publicado nada.",
  },

  legal: {
    termsTitle: "Términos de uso",
    privacyTitle: "Política de privacidad",
    back: "Volver",
    termsIntro:
      "Barrio es una app de donaciones entre vecinos. No se vende ni se cobra por los objetos publicados. Al usar Barrio aceptas estas reglas de comunidad.",
    termsUseTitle: "Uso permitido",
    termsUseItems: [
      "Solo donar o pedir cosas entre vecinos, sin plata.",
      "Coordinar la entrega por WhatsApp de forma respetuosa.",
      "No publicar artículos de la lista de prohibidos.",
    ],
    prohibitedTitle: "Artículos prohibidos",
    prohibitedItems: [
      "Armas",
      "Drogas y alcohol",
      "Medicinas",
      "Animales vivos",
      "Objetos robados o ilegales",
      "Comida perecible o abierta",
    ],
    termsAccountsTitle: "Cuentas",
    termsAccountsBody:
      "El acceso es con Google. Puedes eliminar tu cuenta desde el perfil; eso borra tus datos personales según la Política de privacidad.",
    privacyIntro:
      "Esta política explica qué datos guarda Barrio en el piloto y para qué.",
    privacyWhatTitle: "Qué guardamos",
    privacyWhatItems: [
      "Nombre y correo vía Google (inicio de sesión).",
      "Número de WhatsApp que tú declaras (para coordinar entregas).",
      "Distrito y publicaciones (texto y fotos que subas).",
    ],
    privacyWhyTitle: "Para qué",
    privacyWhyBody:
      "Operar la donación y el pedido entre vecinos, mostrar tu nombre en el feed y revelar el WhatsApp solo a las dos personas de una entrega acordada.",
    privacyDeleteTitle: "Cómo borrar tus datos",
    privacyDeleteBody:
      "En Perfil → Eliminar mi cuenta borramos nombre, correo, WhatsApp y el vínculo con Google; retiramos publicaciones abiertas; en entregas ya cerradas tu nombre pasa a «Ex vecino».",
    meta: "Versión piloto · Barranco · 2026",
  },

  public: {
    unavailable: "Esta publicación ya no está disponible",
  },

  install: {
    body: "Para recibir avisos en el celular, añade Barrio a tu pantalla de inicio.",
    cta: "Añadir a inicio",
    iosHint:
      "En iPhone: toca Compartir → Añadir a pantalla de inicio. Luego abre Barrio desde el ícono y activa los avisos en Perfil.",
    dismiss: "Ahora no",
  },

  push: {
    title: "¿Te avisamos?",
    body: "Te avisamos cuando alguien responda a tu publicación o te elija.",
    cta: "Activar avisos",
    dismiss: "Ahora no",
    enabled: "Avisos activados",
    profileLabel: "Avisos en el celular",
    blocked:
      "Los avisos están bloqueados. Actívalos en los ajustes de tu navegador.",
  },

  footer: {
    terms: "Términos",
    privacy: "Privacidad",
  },

  errors: {
    session: "No pudimos iniciar sesión.",
    network: "Sin conexión con el servidor.",
    forbidden: "No tienes permiso.",
    notFound: "No encontramos esa publicación.",
  },
} as const;

export type Copy = typeof copy;

/* js/i18n.js - Llum de Lluna i18n Translation Engine */

const translations = {
    es: {
        // Navigation & Header
        "nav.home": "Inicio",
        "nav.treatments": "Tratamientos",
        "nav.giftcard": "Tarjeta Regalo",
        "nav.gallery": "Galería",
        "nav.appointment": "Cita",
        "nav.contact": "Contacto & Reservas",
        "nav.instagramPosts": "Posts Instagram",
        "header.mode": "Modo",
        "header.modeDark": "Modo Oscuro",
        "header.modeLight": "Modo Claro",

        // Gift Card Page & Home Banner
        "giftcard.homeBannerTag": "🎁 Regala Bienestar en L'Eliana",
        "giftcard.homeBannerTitle": "¿Buscas un detalle único? Crea una Tarjeta Regalo personalizada",
        "giftcard.homeBannerDesc": "Elige un tratamiento o un bono por importe en euros, escribe tu dedicatoria en vivo y descárgala al instante en formato A6 para enviarla por WhatsApp o imprimirla.",
        "giftcard.homeBannerBtn": "Personalizar Tarjeta Regalo",
        "giftcard.pageTag": "Regala Calma, Belleza & Privacidad",
        "giftcard.pageTitle": "Tarjeta Regalo Personalizada",
        "giftcard.pageDesc": "Sorprende a quien más quieres con una experiencia exclusiva en cabinas privadas en L'Eliana. Elige un tratamiento de nuestra carta o un bono por importe, personaliza tu dedicatoria y descarga tu tarjeta en tamaño A6 lista para imprimir o enviar.",
        "giftcard.sharedBadge": "✨ Tu Tarjeta Regalo Está Lista",
        "giftcard.sharedTitle": "Aquí tienes tu Tarjeta Regalo personalizada",
        "giftcard.sharedDesc": "Puedes descargar la imagen en alta calidad (formato postal A6) para enviarla por WhatsApp o imprimirla fácilmente. Recuerda que para poder canjearla en el centro debe haberse completado el abono correspondiente en Revolut.",
        "giftcard.sharedPayBtn": "💳 Ir a la Pasarela de Pago Revolut",
        "giftcard.sharedNewBtn": "Crear otra Tarjeta Regalo",
        "giftcard.step1Title": "¿Qué te gustaría regalar?",
        "giftcard.modeTreatmentTitle": "🌸 Tratamiento",
        "giftcard.validity3m": "Validez 3 meses",
        "giftcard.modeTreatmentDesc": "Elige uno o varios rituales concretos. En la tarjeta solo aparecerá el nombre (sin mostrar el precio).",
        "giftcard.modePackTitle": "🎁 Packs Regalo",
        "giftcard.modePackDesc": "Experiencias completas con cesta de productos incluida o diseño a medida.",
        "giftcard.modeAmountTitle": "💶 Bono por Importe (€)",
        "giftcard.validity6m": "Validez 6 meses",
        "giftcard.modeAmountDesc": "Regala saldo libre para que la persona elija el tratamiento que más le apetezca en el centro.",
        "giftcard.selectTreatmentLabel": "Selecciona el Tratamiento a Regalar *",
        "giftcard.addMoreTreatmentBtn": "Añadir más tratamientos",
        "giftcard.selectPackLabel": "Elige el Pack Regalo *",
        "giftcard.pack1Title": "✨ Pack Ritual Facial + Capilar",
        "giftcard.pack1Desc": "Incluye ritual facial + ritual capilar + cesta de productos relacionados con ambos servicios.",
        "giftcard.pack2Title": "🌿 Pack Relajación",
        "giftcard.pack2Desc": "Incluye masaje de cuerpo completo + masaje facial + cesta de productos.",
        "giftcard.pack3Title": "💅 Pack Uñas & Cuidado",
        "giftcard.pack3Desc": "Incluye manicura + pedicura + cesta de cuidado (crema hidratante y cuidado, sin productos de esmaltado).",
        "giftcard.pack4Title": "🎨 Pack Personalizado",
        "giftcard.pack4Badge": "A medida",
        "giftcard.pack4Desc": "Lo diseñamos contigo por mensaje o llamada según tu presupuesto y preferencias.",
        "giftcard.packUnasOptionLabel": "Elige el acabado de manicura y pedicura:",
        "giftcard.packUnasSin": "Sin semipermanente",
        "giftcard.packUnasCon": "Con semipermanente",
        "giftcard.packCustomCtaTitle": "💬 Diseñamos tu Pack Personalizado a medida",
        "giftcard.packCustomCtaDesc": "Este pack no se compra directamente al momento: cuéntanos qué tratamientos o productos quieres combinar y lo preparamos a tu medida por WhatsApp o llamada.",
        "giftcard.packCustomWhatsappBtn": "Consultar por WhatsApp",
        "giftcard.packCustomCallBtn": "Llamar al 604 87 07 85",
        "giftcard.treatmentHint": "El precio solo lo ves tú para el pago; en la tarjeta regalo solo figurará el nombre de la experiencia.",
        "giftcard.selectAmountLabel": "Importe del Bono Regalo (€) *",
        "giftcard.amountHint": "Puedes pulsar un importe rápido o escribir cualquier cantidad personalizada.",
        "giftcard.amountError": "Introduce un importe válido en euros.",
        "giftcard.step2Title": "Datos de Quien Recibe el Regalo",
        "giftcard.toLabel": "Para (Nombre destinatario/a) *",
        "giftcard.toPlaceholder": "Ej. Lucía Martínez",
        "giftcard.toError": "Por favor, escribe el nombre de quien recibe el regalo.",
        "giftcard.fromLabel": "De parte de (Quienes regalan) *",
        "giftcard.fromPlaceholder": "Ej. Marta y familia",
        "giftcard.fromError": "Indica de parte de quién es el regalo.",
        "giftcard.recipientPhoneLabel": "Teléfono de quien recibe el regalo *",
        "giftcard.recipientPhoneHint": "🤫 Tranquilidad total: si no lo solicitas aquí abajo, NO le enviaremos ningún mensaje para no estropear tu sorpresa (solo lo usamos para registrar su ficha en el centro).",
        "giftcard.recipientPhoneError": "Introduce el teléfono de la persona que recibirá la tarjeta.",
        "giftcard.requestSendWhatsappLabel": "Solicito que Llum de Lluna le envíe un mensaje de WhatsApp en mi nombre avisándole de su regalo (si lo dejas desmarcado, no le enviaremos nada).",
        "giftcard.dedicationLabel": "Dedicatoria personalizada (Opcional)",
        "giftcard.dedicationPlaceholder": "Ej. Por todo lo que cuidas de nosotros, te mereces este ratito solo para ti...",
        "giftcard.dedicationHint": "Aparecerá centrada en cursiva dentro de la tarjeta (máx. 130 caracteres).",
        "giftcard.step3Title": "Tus Datos de Comprador",
        "giftcard.buyerNameLabel": "Tu Nombre y Apellidos *",
        "giftcard.buyerNamePlaceholder": "Ej. Marta Gómez Pérez",
        "giftcard.buyerNameHint": "No aparece impreso en la tarjeta; nos sirve internamente para registrar tu compra.",
        "giftcard.buyerNameError": "Introduce tu nombre y apellidos completos.",
        "giftcard.buyerEmailLabel": "Tu Correo Electrónico *",
        "giftcard.buyerEmailHelp": "Recibirás copia del pedido y el enlace a tu tarjeta.",
        "giftcard.buyerEmailError": "Introduce un correo electrónico válido.",
        "giftcard.buyerPhoneLabel": "Tu Teléfono / WhatsApp *",
        "giftcard.buyerPhoneHelp": "Para cualquier consulta sobre tu compra.",
        "giftcard.buyerPhoneError": "Introduce tu teléfono de contacto.",
        "giftcard.summaryGift": "Experiencia / Bono:",
        "giftcard.summaryValidity": "Caducidad automática:",
        "giftcard.summaryTotal": "Total a abonar:",
        "giftcard.submitBtn": "Confirmar Pedido, Recibir por Correo y Pasar al Pago",
        "giftcard.stepPayTitle": "¡Pedido registrado! Último paso: Abono y Descarga",
        "giftcard.stepPayEmailSent": "Hemos enviado a tu correo electrónico el resumen de la compra junto con el enlace permanente a tu tarjeta regalo.",
        "giftcard.importantPayLabel": "📌 Cómo activar tu Tarjeta Regalo:",
        "giftcard.btnDownloadPNG": "Descargar Tarjeta Regalo (A6 PNG HD)",
        "giftcard.livePreviewTag": "Vista Previa en Vivo",
        "giftcard.hdFormatTag": "Tamaño Estándar A6 (148 × 105 mm)",
        "giftcard.cardBadge": "TARJETA REGALO",
        "giftcard.cardTo": "🎁 Para",
        "giftcard.cardFrom": "💌 De parte de",
        "giftcard.cardGift": "✨ Experiencia Regalo",
        "giftcard.cardDedication": "💬 Dedicatoria",
        "giftcard.cardValidUntil": "Válido hasta:",
        "giftcard.cardDisclaimer": "* Imprescindible reservar cita previa y presentar esta tarjeta. Válida una vez confirmado el abono. No canjeable por efectivo. No admite devoluciones.",
        "giftcard.nonRefundableNotice": "📌 Condición: Las tarjetas regalo no admiten devoluciones ni son canjeables por efectivo.",
        "giftcard.previewNote": "💡 Todas las tarjetas se descargan con medida exacta A6 (148 × 105 mm a 300 DPI) para que puedas imprimirlas fácilmente o enviarlas por WhatsApp.",

        // Footer
        "footer.description": "Espacio dedicado al cuidado consciente de la piel, manicuras premium y rituales de bienestar en L'Eliana (anteriormente Edurne Azcona Estética Avanzada) para realzar tu luz propia.",
        "footer.ownerLabel": "Propietaria y Esteticista:",
        "footer.linksTitle": "Enlaces",
        "footer.hoursTitle": "Horarios",
        "footer.monFri": "Lunes - Viernes",
        "footer.saturday": "Sábados",
        "footer.sunday": "Domingos",
        "footer.closed": "Cerrado",
        "footer.contactTitle": "Contacto",
        "footer.rights": "Todos los derechos reservados.",
        "footer.tagline": "Estética & Bienestar",
        "footer.language": "Idioma:",

        // Hero Section (Home)
        "hero.subtitle": "Centro de Estética en L'Eliana",
        "hero.h1": "Centro de Estética en L'Eliana",
        "hero.lead": "Tu santuario de estética y bienestar en L'Eliana concebido para tu <strong>máxima privacidad, confort y desconexión absoluta</strong>. Disfruta de una atención 100% exclusiva en cabinas individuales a puerta cerrada, combinando alta cosmética con técnicas de masaje únicas.",
        "hero.btnTreatments": "Ver Tratamientos",
        "hero.btnBook": "Reservar Cita",

        // Privacy Section (Home)
        "privacy.tag": "Tu Privacidad Es Nuestra Prioridad",
        "privacy.title": "Máxima Privacidad, Intimidad y Confort",
        "privacy.desc": "Un centro de estética en L'Eliana concebido para ser un refugio íntimo: reservado, pacífico y diseñado para tu relajación plena sin interrupciones.",
        "privacy.p1Title": "Cabinas Privadas Individuales",
        "privacy.p1Desc": "Tratamientos a puerta cerrada con total confidencialidad. Garantizamos tu intimidad absoluta y cero interrupciones mientras cuidamos de ti.",
        "privacy.p2Title": "Ambiente de Calma & Relax",
        "privacy.p2Desc": "Un espacio silencioso y acogedor en L'Eliana con música tenue y aromaterapia donde el estrés cotidiano se detiene.",
        "privacy.p3Title": "Atención Exclusiva 1 a 1",
        "privacy.p3Desc": "Sin aglomeraciones ni prisas. Cada cita está programada holgadamente para dedicarte el 100% de nuestra atención en exclusiva.",
        "privacy.p4Title": "Alta Cosmética Premium",
        "privacy.p4Desc": "Firmas de alta gama como Naturnua, Keenwell, Avène..., respetuosas con tu piel y el planeta, combinando tecnología de vanguardia y manos expertas.",

        // About Section (Home)
        "about.subtitle": "Llum de Lluna",
        "about.title": "Un refugio de armonía y privacidad creado para ti en L'Eliana",
        "about.p1": "Nuestra filosofía nace del respeto profundo por tu cuerpo, tu intimidad y tu bienestar. Concebimos Llum de Lluna en nuestro local de L'Eliana (anteriormente Edurne Azcona Estética Avanzada) como un santuario privado de estética donde no existen los ruidos ni las prisas del exterior.",
        "about.p2": "En cada sesión te recibimos en un entorno individual a puerta cerrada, garantizando que tu privacidad sea absoluta. Trabajamos exclusivamente con firmas cosméticas de alta gama, combinando técnicas avanzadas para lograr resultados visibles en un clima de tranquilidad inigualable.",
        "about.btn": "Reservar tu momento de relax",

        // Star Services Section (Home)
        "services.featuredTag": "Servicios Estrella",
        "services.featuredTitle": "Experiencias Destacadas",
        "services.featuredDesc": "Hemos diseñado una selección de nuestros tratamientos más queridos, ideales para regalarte ese mimo que tanto te mereces.",
        "services.tagFacial": "Facial",
        "services.facialTitleHome": "Ritual Facial Renovador",
        "services.facialDescHome": "Cuidado facial profundo de 60 minutos con limpieza, exfoliación, solución desincrustante, extracción, activo concentrado, mascarilla y masaje relajante.",
        "services.tagMani": "Manicura",
        "services.manicuraTitleHome": "Manicura Semipermanente",
        "services.manicuraDescHome": "Cuidado integral de manos y uñas: manicura natural, esmaltado semipermanente de larga duración y refuerzo de grafeno para uñas impecables.",
        "services.tagHairSpa": "Spa Capilar",
        "services.hairSpaTitleHome": "Ritual Capilar",
        "services.hairSpaDescHome": "Tratamientos intensivos para purificar, equilibrar, hidratar o reparar el cuero cabelludo y la fibra capilar en un ambiente de serenidad y relax.",
        "services.tagLaser": "Depilación",
        "services.laserTitleHome": "Fotodepilación IPL",
        "services.laserDescHome": "Eliminación progresiva y definitiva del vello con tecnología IPL de alta eficacia y máxima seguridad, apta para todo tipo de pieles.",
        "services.learnMore": "Saber más",

        // Contact Section (Home)
        "contact.tag": "Reservas & Sugerencias",
        "contact.title": "¿En qué podemos ayudarte?",
        "contact.desc": "Reserva tu cita online fácilmente a través de Treatwell o envíanos cualquier duda, mejora o sugerencia para seguir perfeccionando nuestro servicio.",
        "contact.formHeader": "Cajón de Sugerencias",
        "contact.formDesc": "Cualquier duda, mejora o sugerencia puede ser escrita aquí. Estaremos encantados de atenderte y seguir mejorando el servicio.",
        "contact.nameLabel": "Nombre Completo",
        "contact.namePlaceholder": "Ej. Sofía Martín",
        "contact.phoneLabel": "Teléfono o Email de Contacto",
        "contact.phonePlaceholder": "Tu número de teléfono o correo",
        "contact.messageLabel": "Tu duda, mejora o sugerencia",
        "contact.messagePlaceholder": "Escribe aquí tu duda, propuesta de mejora o sugerencia...",
        "contact.sendBtn": "Enviar Sugerencia",
        "contact.sendingBtn": "Enviando...",
        "contact.successToast": "¡Gracias {name}! Hemos recibido tu mensaje. Estaremos encantados de escucharte y seguir mejorando nuestro servicio.",
        "contact.errorToast": "Ocurrió un error al enviar el mensaje. Inténtalo de nuevo o escríbenos por WhatsApp.",
        "contact.networkErrorToast": "No se pudo enviar el mensaje. Comprueba tu conexión o contáctanos por teléfono.",
        "contact.infoTitle": "Contacto & Horarios",
        "contact.phoneTitle": "Móvil & WhatsApp:",
        "contact.treatwellDesc": "¿Quieres agendar tu cita online de forma rápida?",
        "contact.treatwellBtn": "Pincha aquí para reservar cita",

        // Treatments Page
        "treatments.pageTag": "Carta de Servicios en L'Eliana",
        "treatments.pageTitle": "Tratamientos Estéticos & Tarifas en L'Eliana",
        "treatments.pageDesc": "Ofrecemos soluciones personalizadas y rituales de estética en cabinas de máxima privacidad en L'Eliana. Pulsa sobre cada categoría para desplegar la descripción detallada de tratamientos y precios.",
        
        "treatments.filterAll": "Todos",
        "treatments.filterFacial": "Facial",
        "treatments.filterHairSpa": "Spa Capilar",
        "treatments.filterBody": "Corporal",
        "treatments.filterNails": "Manicura & Pedicura",
        "treatments.filterWax": "Depilación Cera",
        "treatments.filterIPL": "Depilación IPL",

        "treatments.groupFacial": "Facial",
        "treatments.groupHairSpa": "Spa Capilar",
        "treatments.groupBody": "Corporal",
        "treatments.groupNails": "Manicura y pedicura",
        "treatments.groupWax": "Depilación con cera caliente",
        "treatments.groupIPL": "Fotodepilación IPL (Luz Pulsada)",

        "treatments.subRituals": "Rituales",
        "treatments.subTreatments": "Tratamientos",
        "treatments.subDermapen": "Dermapen",
        "treatments.subCapillaryTreatments": "Tratamientos capilares",
        "treatments.subCapillaryRituals": "Ritual capilar",
        "treatments.subBodyWood": "Maderoterapia",
        "treatments.subBodyMassage": "Masaje Relajante",
        "treatments.subBodyCirculatory": "Masaje Circulatorio",
        "treatments.subFacialCapillaryCombo": "Combinación con spa capilar",
        "treatments.subCapillaryFacialCombo": "Combinación con faciales",
        "treatments.subManicure": "Manicura",
        "treatments.subPedicure": "Pedicura",
        "treatments.subWaxWomen": "Depilación mujer",
        "treatments.subWaxMen": "Depilación hombre",
        "treatments.subIPLWomen": "Zonas IPL Mujer (Por Sesión)",
        "treatments.subIPLWomenPacks": "Packs Combinados IPL Mujer",
        "treatments.subIPLMen": "Zonas IPL Hombre (Por Sesión)",
        "treatments.subIPLMenPacks": "Packs Combinados IPL Hombre",

        "treatments.recTitle": "Recomendaciones generales Pre y Post-sesión",
        "treatments.comingSoon": "Próximamente",
        "treatments.newTreatmentsComingSoon": "Nuevos tratamientos próximamente",
        "treatments.notifyAvailable": "Avísame cuando esté disponible",
        "treatments.bookDermapen": "Pedir Cita por WhatsApp",
        "treatments.consultPrice": "Consultar",

        "treatments.badgeSession1": "1ª Sesión",
        "treatments.badgeSession2": "A partir de 2ª sesión",
        "treatments.fromPrice": "Desde {price}",
        "treatments.perNail": "{price} / uña",

        // 1. Limpiezas faciales
        "t.facial.pre": "Acudir a cara lavada, sin productos ni tratamientos aplicados. Recomendación, acudir con el cabello no recién lavado.",
        "t.facial.post": "Hidratarse correctamente la piel y usar protección solar.",

        "t.facial1.name": "Ritual Facial Renovador",
        "t.facial1.desc": "Tratamiento facial integral de 60 minutos: limpieza profunda, exfoliación, solución desincrustante, extracción (depilación opcional) y principio activo concentrado tras valoración estética. Incluye crema hidratante con masaje facial, mascarilla geloide oclusiva, masaje en zona cervical, pecho y brazos, protector solar y bálsamo labial.",
        "t.facial1.pre": "Evitar usar acidos exfoliantes las semanas previas, recomendación no tener recien lavado el cabello.",
        "t.facial1.post": "Aplicar protector solar diario SPF 50+ y una buena limpieza e hidratación los días posteriores para alargar el efecto.",

        "t.facial2.name": "Ritual Facial Mantenimiento",
        "t.facial2.desc": "Tratamiento facial integral de 60 minutos: limpieza profunda, exfoliación y principio activo concentrado tras valoración estética. Incluye crema hidratante con masaje facial, mascarilla geloide oclusiva, masaje en zona cervical, pecho y brazos, protector solar y bálsamo labial.",
        "t.facial2.pre": "Evitar usar acidos exfoliantes las semanas previas, recomendación no tener recien lavado el cabello.",
        "t.facial2.post": "Aplicar protector solar diario SPF 50+ y una buena limpieza e hidratación los días posteriores para alargar el efecto.",

        "t.facialSupp1.name": "Suplemento Diseño de Cejas",
        "t.facialSupp2.name": "Suplemento Depilación de Bigote",

        "t.facialVitC.name": "Tratamiento Vitamina C",
        "t.facialVitC.desc": "Tratamiento facial integral de 60 minutos: limpieza profunda, exfoliación, solución desincrustante, extracción (depilación opcional) y principio activo concentrado tras valoración estética. Incluye crema hidratante con masaje facial, mascarilla geloide oclusiva, masaje en zona cervical, pecho y brazos, protector solar y bálsamo labial.",
        "t.facialVitC.pre": "Evitar el uso de retinoides o ácidos exfoliantes 48 horas antes de la sesión.",
        "t.facialVitC.post": "Aplicar protector solar diario SPF 50+ y evitar la exposición solar directa prolongada.",

        "t.facialHydra.name": "Tratamiento Hidratacion profunda",
        "t.facialHydra.desc": "Tratamiento facial integral de 60 minutos: limpieza profunda, exfoliación, solución desincrustante, extracción (depilación opcional) y principio activo concentrado tras valoración estética. Incluye crema hidratante con masaje facial, mascarilla geloide oclusiva, masaje en zona cervical, pecho y brazos, protector solar y bálsamo labial.",
        "t.facialHydra.pre": "Acudir con la piel limpia y suspender el uso de exfoliantes agresivos el día anterior.",
        "t.facialHydra.post": "Mantener una buena hidratación bebiendo agua y aplicar la crema hidratante de confianza.",

        "t.facialCalm.name": "Tratamiento Calmante (Pieles Sensibles)",
        "t.facialCalm.desc": "Tratamiento facial integral de 60 minutos: limpieza profunda, exfoliación suave y principio activo concentrado calmante tras valoración estética. Incluye crema hidratante con masaje facial, mascarilla geloide oclusiva, masaje en zona cervical, pecho y brazos, protector solar y bálsamo labial.",
        "t.facialCalm.pre": "Evitar la exposición solar directa y el uso de productos irritantes 48 horas antes.",
        "t.facialCalm.post": "Aplicar productos descongestivos e hidratantes suaves y fotoprotección solar diaria.",

        "t.facialPurify.name": "Tratamiento Purificante (Pieles con Acné)",
        "t.facialPurify.desc": "Tratamiento facial integral de 60 minutos: limpieza profunda, exfoliación purificante, solución desincrustante, extracción meticulosa y principio activo regulador tras valoración estética. Incluye crema seborreguladora con masaje facial, mascarilla geloide, masaje relajante, protector solar y bálsamo labial.",
        "t.facialPurify.pre": "No manipular lesiones cutáneas ni aplicar ácidos agresivos los días previos.",
        "t.facialPurify.post": "Mantener la piel limpia con limpiadores suaves y usar protección solar no comedogénica.",

        "t.facialSpots.name": "Tratamiento reductor de manchas",
        "t.facialSpots.desc": "Tratamiento facial integral de 60 minutos: limpieza profunda, exfoliación, solución desincrustante, extracción (depilación opcional) y principio activo concentrado tras valoración estética. Incluye crema hidratante con masaje facial, mascarilla geloide oclusiva, masaje en zona cervical, pecho y brazos, protector solar y bálsamo labial.",
        "t.facialSpots.pre": "Evitar el bronceado y el uso de autobronceadores durante las dos semanas previas.",
        "t.facialSpots.post": "Usar protección solar fotoprotectora estricta e hidratar la zona a diario.",

        "t.facialAntiage.name": "Tratamiento antiedad",
        "t.facialAntiage.desc": "Tratamiento facial integral de 60 minutos: limpieza profunda, exfoliación, solución desincrustante, extracción (depilación opcional) y principio activo concentrado tras valoración estética. Incluye crema hidratante con masaje facial, mascarilla geloide oclusiva, masaje en zona cervical, pecho y brazos, protector solar y bálsamo labial.",
        "t.facialAntiage.pre": "No realizar depilaciones faciales agresivas ni peelings químicos en la misma semana.",
        "t.facialAntiage.post": "Evitar maquillar la piel durante las primeras 12 horas y utilizar productos reafirmantes.",

        "t.facialRefresh.name": "Tratamiento refrescante",
        "t.facialRefresh.desc": "Tratamiento facial integral de 60 minutos: limpieza profunda, exfoliación, solución desincrustante, extracción (depilación opcional) y principio activo concentrado tras valoración estética. Incluye crema hidratante con masaje facial, mascarilla geloide oclusiva, masaje en zona cervical, pecho y brazos, protector solar y bálsamo labial.",
        "t.facialRefresh.pre": "Evitar tomar el sol el mismo día del tratamiento.",
        "t.facialRefresh.post": "Evitar saunas, baños calientes y ejercicio intenso durante las 24 horas posteriores.",

        "t.dermapenActive.name": "Dermapen con Principio Activo",
        "t.dermapenActive.desc": "Tratamiento de inducción de colágeno mediante microagujas combinado con principio activo concentrado (ácido hialurónico, vitaminas o reafirmante) adaptado a la necesidad de la piel. Atenúa marcas, poros dilatados y líneas de expresión. *(Valoración previa recomendada)*.",
        "t.dermapenActive.pre": "Evitar retinoides, ácidos exfoliantes o depilación facial 48-72h antes. Acudir con la piel limpia y sin maquillaje.",
        "t.dermapenActive.post": "Usar protección solar SPF 50+, alta hidratación regeneradora y evitar sol directo, saunas, maquillaje o ejercicio 24-48h.",

        "t.dermapenExo.name": "Dermapen Regenerativo con Exosomas",
        "t.dermapenExo.desc": "Tratamiento facial biotecnológico avanzado de rejuvenecimiento celular intenso mediante microagujas y exosomas, estimulando la señalización y regeneración profunda de la piel. *(Valoración previa recomendada)*.",
        "t.dermapenExo.pre": "Evitar retinoides o ácidos exfoliantes las 72h previas. Acudir con la piel limpia y libre de productos.",
        "t.dermapenExo.post": "Fotoprotección solar estricta SPF 50+, alta hidratación biocompatible y evitar exposición solar directa o fuentes de calor durante 48h.",

        "t.facialHairCombo.name": "Ritual Facial + Spa Capilar",
        "t.facialHairCombo.desc": "Experiencia integral de 2h 25 min que combina nuestro cuidado facial profundo personalizado con el ritual de spa capilar, incluyendo un profundo masaje relajante facial, craneal, cervical, en pecho, trapecios y brazos para una desconexión total. *(Los últimos 20 minutos están destinados a un secado básico del cabello)*.",

        // 2. Hair Spa
        "t.hairRitual.name": "Ritual Capilar",
        "t.hairRitual.desc": "Ritual capilar intensivo personalizado de 1h 10 min, adaptado en cabina a las necesidades de tu cuero cabelludo y cabello (purificante y equilibrante o de hidratación y nutrición profunda). Incluye un profundo masaje relajante craneal, cervical y en trapecios para liberar tensiones acumuladas y desconectar por completo. *(Los últimos 20 minutos están destinados a un secado básico del cabello)*.",
        "t.hairRitual.pre": "No aplicar aceites ni mascarillas pesadas en el cuero cabelludo antes de la cita y acudir con el cabello suavemente desenredado.",
        "t.hairRitual.post": "Utilizar un champú adecuado a tu tipo de cabello, evitar el agua muy caliente y limitar el uso de planchas o secadores a alta temperatura.",

        "t.hairDamaged.name": "Tratamiento Capilar para Cabello Dañado",
        "t.hairDamaged.desc": "Tratamiento capilar intensivo para reparar la fibra capilar y devolver la vitalidad y el brillo al cabello dañado.",
        "t.hairDamaged.pre": "Evitar tratamientos químicos (tintes, decoloraciones) en los 3 días previos.",
        "t.hairDamaged.post": "Aplicar mascarilla reparadora una vez por semana y proteger del calor extremo.",

        "t.hairRelax.name": "Ritual Capilar Relajación Profunda",
        "t.hairRelax.desc": "Experiencia de bienestar capilar intensiva de 75 minutos diseñada para liberar tensiones acumuladas en el cuero cabelludo, cuello y trapecios, aportando una desconexión y relajación profunda.",
        "t.hairRelax.pre": "Venir con ropa cómoda y sin peinados muy tirantes.",
        "t.hairRelax.post": "Mantener la hidratación y disfrutar de la sensación de ligereza en el cuero cabelludo.",

        "t.hairLoss.name": "Tratamiento Capilar para Caída",
        "t.hairLoss.desc": "Tratamiento capilar intensivo diseñado para fortalecer el folículo, estimular el crecimiento y frenar la caída del cabello.",
        "t.hairLoss.pre": "Acudir con el cuero cabelludo limpio, sin lacas ni fijadores, y cepillado suave antes de la cita.",
        "t.hairLoss.post": "Combinar con masajes capilares suaves y evitar recogidos o peinados muy tirantes.",

        "t.hairDandruff.name": "Tratamiento Capilar para Caspa/Descamación",
        "t.hairDandruff.desc": "Tratamiento capilar intensivo para calmar el cuero cabelludo, eliminar la descamación y prevenir la reaparición de la caspa.",
        "t.hairDandruff.pre": "No rascar ni rascado agresivo del cuero cabelludo antes del servicio, ni champús especificos para no sobrecargar el cuero cabelludo.",
        "t.hairDandruff.post": "Usar champú específico calmante y evitar el secado con aire excesivamente caliente pegado a la raíz.",

        // 3. Corporales & Maderoterapia
        "t.body1.name": "Valoración Inicial + Maderoterapia Corporal Integral",
        "t.body1.desc": "Diagnóstico estético personalizado seguido de una completa sesión de maderoterapia corporal en brazos, abdomen, espalda, glúteos y piernas para evaluar y activar el sistema circulatorio y linfático.",
        "t.body2.name": "Maderoterapia Corporal Reductora Focalizada",
        "t.body2.desc": "Tratamiento remodelante personalizado centrado en las zonas corporales clave detectadas en la valoración inicial. Diseñado para atenuar la celulitis, suavizar la piel de naranja, reducir cúmulos grasos y drenar toxinas. *(El precio varía según las partes corporales tratadas)*.",
        "t.bodyMassage1.name": "Masaje Relajante (Zona Concreta)",
        "t.bodyMassage1.desc": "Masaje manual descontracturante y relajante enfocado en una zona específica (facial, espalda y cuello, o piernas y pies) para liberar tensiones y sobrecargas musculares.",
        "t.bodyMassage2.name": "Masaje Relajante (Cuerpo Completo)",
        "t.bodyMassage2.desc": "Ritual holístico de masaje manual en todo el cuerpo con aceites esenciales nutritivos y aromaterapia, diseñado para desconectar por completo, calmar el sistema nervioso y revitalizar la musculatura.",
        "t.bodyCirculatory1.name": "Masaje Circulatorio (Zona Concreta)",
        "t.bodyCirculatory1.desc": "Masaje manual activador enfocado en una zona específica (piernas y pies, o brazos) para estimular el retorno venoso y linfático, aliviar la pesadez y reducir la retención de líquidos.",
        "t.bodyCirculatory2.name": "Masaje Circulatorio (Cuerpo Completo)",
        "t.bodyCirculatory2.desc": "Ritual completo de masaje manual circulatorio en todo el cuerpo para activar la circulación sanguínea y linfática, oxigenar los tejidos y aportar una sensación inmediata de ligereza.",
        "t.body.pre": "Mantener la piel hidratada diariamente, beber suficiente agua antes de la cita y no aplicar cremas pesadas ni aceites justo antes de la sesión.",
        "t.body.post": "Incrementar el consumo de agua para favorecer el drenaje linfático, evitar el consumo excesivo de sal y realizar actividad física moderada.",

        // 4. Manicura y pedicura
        "t.mani1.name": "Manicura Natural Básica (Sin esmaltado)",
        "t.mani1.desc": "Limpieza y pulido de cutículas, limado y conformado de uñas con nutrición e hidratación.",
        "t.mani1b.name": "Manicura Natural Básica con Esmaltado Tradicional",
        "t.mani1b.desc": "Limpieza y pulido de cutículas, limado y conformado de uñas con nutrición profunda y esmaltado tradicional de secado al aire.",
        "t.mani2.name": "Manicura Semipermanente (Sin refuerzo)",
        "t.mani2.desc": "Preparación de uña natural, acondicionamiento de cutículas y esmaltado semipermanente de alta duración.",
        "t.mani3.name": "Manicura Semipermanente con Refuerzo de Grafeno",
        "t.mani3.desc": "Manicura semipermanente avanzada con capa estructural de grafeno para aportar nivelado, flexibilidad y resistencia extrema a la uña.",
        "t.mani4.name": "Manicura Esculpida en Gel (Puesta Nueva) - Talla S",
        "t.mani4.desc": "Extensión y modelado estructural en gel de alta calidad.",
        "t.mani5.name": "Manicura Esculpida en Gel (Puesta Nueva) - Talla M",
        "t.mani5.desc": "Extensión y modelado estructural en gel de alta calidad.",
        "t.mani6.name": "Manicura Esculpida en Gel (Puesta Nueva) - Talla L",
        "t.mani6.desc": "Extensión y modelado estructural en gel de alta calidad.",
        "t.maniParaffin.name": "Tratamiento de Parafina en Manos",
        "t.maniParaffin.desc": "Baño térmico e hidratación intensiva con parafina caliente para nutrir en profundidad, reparar la piel seca o agrietada y devolver la suavidad a las manos.",
        "t.maniParaffinSupp.name": "Complemento: Tratamiento de Parafina en Manos",
        "t.maniParaffinSupp.desc": "Hidratación profunda con parafina caliente añadida como complemento al realizar tu servicio de manicura.",
        "t.mani7.name": "Suplemento: Reconstrucción de Uña con Poligel (Manos)",
        "t.mani7.desc": "Reparación estructural de uña dañada o rota en manos con poligel *(añadido a un servicio principal)*.",

        "t.pedi1.name": "Pedicura en Seco",
        "t.pedi1.desc": "Trabajo minucioso de cutículas, limado y conformado de uñas sin inmersión previa, finalizado con nutrición e hidratación profunda en uñas y pies.",
        "t.pedi2.name": "Pedicura Nutritiva con Remojo y Exfoliación (Sin esmaltar)",
        "t.pedi2.desc": "Baño relajante de pies, pulido de durezas, exfoliación profunda de arrastre de células muertas, trabajo de cutículas y uñas con nutrición e hidratación profunda en uñas y pies.",
        "t.pedi3.name": "Pedicura Spa Completa",
        "t.pedi3.desc": "Ritual integral para el cuidado podal: baño podal, corte y limado de uñas, eliminación de durezas, exfoliación aromática, esmaltado y masaje relajante.",
        "t.pediParaffin.name": "Tratamiento de Parafina en Pies",
        "t.pediParaffin.desc": "Baño térmico y envoltura nutritiva con parafina caliente para hidratar intensamente, suavizar talones y durezas y aliviar la fatiga podal.",
        "t.pediParaffinSupp.name": "Complemento: Tratamiento de Parafina en Pies",
        "t.pediParaffinSupp.desc": "Hidratación profunda con parafina caliente añadida como complemento al realizar tu servicio de pedicura.",
        "t.pedi4.name": "Extra / Suplemento: Retirado & Pedicura Básica Express",
        "t.pedi4.desc": "Retirado rápido de esmalte anterior y acondicionamiento básico express de uñas.",
        "t.pedi5.name": "Suplemento: Reconstrucción de Uña con Poligel (Pies)",
        "t.pedi5.desc": "Reconstrucción estética y nivelación de uña dañada en pies mediante poligel *(añadido a un servicio principal)*.",

        "t.nails.pre": "No cortar excesivamente ni arrancar las cutículas en días previos y acudir con las uñas limpias sin productos químicos agresivos.",
        "t.nails.post": "Aplicar aceite de cutículas diariamente, usar guantes para tareas domésticas o de limpieza e hidratar las manos y pies periódicamente.",

        // 5. Depilacion con cera caliente
        "t.waxW1.name": "Diseño de Cejas (Cera + Pinzas)",
        "t.waxW2.name": "Depilación de Labio Superior",
        "t.waxW3.name": "Depilación de Nariz",
        "t.waxW4.name": "Depilación de Axilas",
        "t.waxW5.name": "Depilación de Brazos",
        "t.waxW6.name": "Depilación de Ingles",
        "t.waxW7.name": "Depilación de Ingles Completa",
        "t.waxW8.name": "Depilación de Medias Piernas",
        "t.waxW9.name": "Depilación de Piernas Enteras",

        "t.waxM0.name": "Diseño de Cejas (Cera + Pinzas)",
        "t.waxM1.name": "Depilación de Axilas",
        "t.waxM2.name": "Depilación de Pecho o Lumbares",
        "t.waxM3.name": "Depilación de Abdomen",
        "t.waxM4.name": "Depilación de Espalda y Hombros",
        "t.waxM5.name": "Depilación de Medias Piernas",
        "t.waxM6.name": "Depilación de Piernas Enteras",

        "t.wax.pre": "Exfoliar la piel suavemente 24-48 horas antes para prevenir pelos encarnados y no aplicar cremas o lociones el día del servicio.",
        "t.wax.post": "Evitar la exposición solar, saunas, piscinas con cloro y el uso de ropa muy ajustada durante las primeras 24 horas.",

        // 6. Fotodepilación IPL
        "t.iplW1.name": "Labio",
        "t.iplW2.name": "Mentón",
        "t.iplW3.name": "Línea Alba",
        "t.iplW4.name": "Axilas",
        "t.iplW5.name": "Ingles",
        "t.iplW6.name": "Pubis / Intraglúteos",
        "t.iplW7.name": "Brazos",
        "t.iplW8.name": "Espalda",
        "t.iplW9.name": "Muslos",
        "t.iplW10.name": "Glúteos + Intraglúteos",
        "t.iplW11.name": "Medias Piernas",
        "t.iplW12.name": "Piernas Enteras",

        "t.iplWP0.name": "Pack Zona Barba / Mandíbula Completa",
        "t.iplWP0.desc": "Incluye línea mandibular, mentón, patillas y cuello anterior.",
        "t.iplWP1.name": "Pack Axilas + Ingles + Piernas Enteras",
        "t.iplWP1.desc": "Tratamiento de fotodepilación combinada en axilas, ingles y piernas enteras.",
        "t.iplWP2.name": "Pack Axilas + Ingles + Brazos",
        "t.iplWP2.desc": "Fotodepilación rápida y efectiva en axilas, ingles y brazos completos.",
        "t.iplWP3.name": "Pack Brazos + Piernas Enteras",
        "t.iplWP3.desc": "Sesión combinada para la eliminación progresiva del vello en extremidades superiores e inferiores.",
        "t.iplWP4.name": "Pack Cuerpo Entero Mujer",
        "t.iplWP4.desc": "Tratamiento integral de fotodepilación corporal en todas las zonas requeridas.",

        "t.iplM0.name": "Zona Barba / Mandíbula Completa",
        "t.iplM0.desc": "Incluye perfilado y zona completa de barba, mandíbula y cuello anterior.",
        "t.iplM1.name": "Axilas",
        "t.iplM2.name": "Pecho",
        "t.iplM3.name": "Abdomen",
        "t.iplM4.name": "Brazos",
        "t.iplM5.name": "Espalda",
        "t.iplM6.name": "Medias Piernas",
        "t.iplM7.name": "Piernas Enteras",

        "t.iplMP1.name": "Pack Pecho + Abdomen + Brazos",
        "t.iplMP1.desc": "Tratamiento masculino completo de torso superior y brazos.",
        "t.iplMP2.name": "Pack Pecho + Espalda + Brazos",
        "t.iplMP2.desc": "Fotodepilación masculina integral para el área superior del torso, espalda y brazos.",
        "t.iplMP3.name": "Pack Pecho + Abdomen + Espalda + Brazos",
        "t.iplMP3.desc": "Tratamiento integral combinado de torso completo, espalda y brazos.",
        "t.iplMP4.name": "Pack Cuerpo Entero Hombre",
        "t.iplMP4.desc": "Combinación integral de todas las zonas masculinas anteriores (axilas, pecho, abdomen, espalda, brazos y piernas).",

        "t.ipl.pre": "Rasurar la zona a tratar con cuchilla 24 horas antes, no arrancar el vello de raíz (cera o pinzas) durante el tratamiento y evitar la exposición solar directa. Si es zona que vaya cubierta por ropa, venir con ropa cómoda.",
        "t.ipl.post": "Aplicar gel de aloe vera para calmar la piel, usar protección solar alta en zonas expuestas y evitar baños calientes o sudoración excesiva las primeras 24-48 horas.",

        "treatments.noteTitle": "¿Tienes dudas sobre algún tratamiento?",
        "treatments.noteDesc": "Si tienes cualquier duda acerca de un tratamiento o necesitas orientación para elegir el más adecuado, puedes contactar con nosotros sin compromiso.",
        "treatments.noteBtn": "Contactar con Nosotros",

        // Gallery Page
        "gallery.tag": "Instalaciones Privadas en L'Eliana",
        "gallery.title": "Galería & Instalaciones en L'Eliana",
        "gallery.desc": "Descubre el ambiente íntimo y sereno de nuestras cabinas individuales en L'Eliana, concebidas para garantizar tu máxima privacidad, confort y resultados de belleza excepcionales.",
        "gallery.filterAll": "Todos",
        "gallery.filterFacial": "Facial",
        "gallery.filterHair": "Capilar",
        "gallery.filterBody": "Corporal",
        "gallery.filterNails": "Manicura & Pedicura",
        "gallery.filterCenter": "El Centro",

        "gallery.card1Title": "Zona de Espera & Recepción",
        "gallery.card1Desc": "Zona de espera y recepción serena diseñada para darte la bienvenida en un entorno de calma y paz.",
        "gallery.card1bTitle": "Recepción Llum de Lluna",
        "gallery.card1bDesc": "Nuevo mostrador de recepción con paneles de madera, diseño luminoso y atención personalizada.",
        "gallery.card1Category": "El Centro",
        "gallery.card2Title": "Manicura Francesa Rosa",
        "gallery.card2Desc": "Esmaltado semipermanente en rosa con línea francesa blanca: un acabado natural, elegante y duradero.",
        "gallery.card2Category": "Manicura & Pedicura",
        "gallery.card2bTitle": "Pedicura Spa Completa",
        "gallery.card2bDesc": "Ritual de cuidado podal integral con baño aromático, exfoliación, tratamiento de cutículas y masaje.",
        "gallery.card2cTitle": "Nail Art Flor en Pulgares",
        "gallery.card2cDesc": "Detalle de manicura semipermanente francesa con diseño de flores blancas pintadas a mano en los pulgares.",
        "gallery.card3Title": "Spa Capilar & Rituales Capilares",
        "gallery.card3Desc": "Tratamientos intensivos para purificar, hidratar o reparar el cuero cabelludo y la fibra capilar.",
        "gallery.card3Category": "Bienestar & Capilar",
        "gallery.card4Title": "Ritual Facial Renovador",
        "gallery.card4Desc": "Cuidado facial profundo de 60 minutos con limpieza, exfoliación, extracción y mascarilla.",
        "gallery.card4Category": "FACIAL",
        "gallery.card5Title": "Cabina Corporal & Depilación",
        "gallery.card5Desc": "Espacio amplio a puerta cerrada con música de acompañamiento.",
        "gallery.card6Title": "Cabina Faciales & Capilar",
        "gallery.card6Desc": "Iluminación ambiente durante el tratamiento y música relajante.",
        "gallery.card7Title": "Cabina Corporal & Depilación",
        "gallery.card7Desc": "Iluminación ambiente durante el tratamiento y música de acompañamiento.",
        "gallery.card8Title": "Cabina Faciales & Capilar",
        "gallery.card8Desc": "Espacio privado a puerta cerrada con música relajante.",
        "gallery.cardCabinaSpaTitle": "Cabina Privada & Spa Capilar",
        "gallery.cardCabinaSpaDesc": "Cabina individual equipada con tocador y arco de spa capilar para tratamientos a puerta cerrada.",
        "gallery.card9Title": "Ambiente de Calma & Aromaterapia",
        "gallery.card9Desc": "Rincón sensorial con luz cálida, difusor de aromaterapia y velas para una desconexión total.",
        "gallery.cardCosmeticaTitle": "Alta Cosmética Premium",
        "gallery.cardCosmeticaDesc": "Firmas cosméticas profesionales de alta gama como Naturnua, Keenwell, Avène..., seleccionadas para cuidar y respetar tu piel.",
        "gallery.cardFacial1Title": "Tratamiento Facial",
        "gallery.cardFacial1Desc": "Cuidado facial profundo de 60 minutos con limpieza, exfoliación, desincrustante y activo concentrado.",
        "gallery.cardFacial2Title": "Ritual Facial",
        "gallery.cardFacial2Desc": "Masaje facial relajante con técnicas drenantes y reafirmantes para potenciar la luminosidad natural.",
        "gallery.cardFacial3Title": "Masaje & Atención 1 a 1",
        "gallery.cardFacial3Desc": "Dedicación exclusiva sin prisas con maniobras relajantes en rostro, sienes y zona cervical.",
        "gallery.cardFacial4Title": "Ritual Facial",
        "gallery.cardFacial4Desc": "Mascarilla oclusiva refrescante e hidratante combinada con masaje relajante cervical y armónico.",
        "gallery.cardFacial5Title": "Ritual Facial",
        "gallery.cardFacial5Desc": "Preparación artesanal y técnica delicada de aplicación de mascarilla para calmar y renovar la tez.",
        "gallery.cardPortadaFacialTitle": "Rincón Sensorial & Luz Cálida",
        "gallery.cardPortadaFacialDesc": "Iluminación cálida, aromaterapia y detalles pensados para que desconectes desde el primer instante.",
        "gallery.cardCapilarAroTitle": "Hidroterapia con Aro de Agua",
        "gallery.cardCapilarAroDesc": "Lluvia tibia continua con nuestro aro de agua japonesa para relajar cuero cabelludo y liberar tensiones.",
        "gallery.cardCapilarArcillaTitle": "Ritual Capilar & Aplicación Botánica",
        "gallery.cardCapilarArcillaDesc": "Aplicación delicada con brocha de mascarilla y arcilla purificante adaptada a las necesidades de tu cabello.",
        "gallery.cardCapilarVaporTitle": "Vapor Terapéutico en Cabina",
        "gallery.cardCapilarVaporDesc": "Cúpula de vapor hidratante para abrir la cutícula y potenciar la absorción de nutrientes en la fibra capilar.",
        "gallery.cardFacialActivoTitle": "Principio Activo Concentrado",
        "gallery.cardFacialActivoDesc": "Aplicación personalizada de viales y activos concentrados según la valoración de tu piel en cabina.",
        "gallery.cardFacialMascTitle": "Mascarilla Geloide & Masaje Cervical",
        "gallery.cardFacialMascDesc": "Combinación de mascarilla refrescante con masaje relajante en cuello, pecho y trapecios.",
        "gallery.clickToZoom": "Haz clic en la foto para ampliar",
        "gallery.tapToFlip": "Toca para voltear ↺",

        "gallery.ctaSubtitle": "¿Te gustaría vivir la experiencia?",
        "gallery.ctaTitle": "Reserva tu momento de desconexión",
        "gallery.ctaDesc": "Te esperamos en nuestro centro en L'Eliana (Valencia) para brindarte una atención cuidada y 100% personalizada.",
        "gallery.ctaBtn": "Solicitar Cita Ahora"
    },

    va: {
        // Navigation & Header
        "nav.home": "Inici",
        "nav.treatments": "Tractaments",
        "nav.giftcard": "Targeta Regal",
        "nav.gallery": "Galeria",
        "nav.appointment": "Cita",
        "nav.contact": "Contacte i Reserves",
        "nav.instagramPosts": "Publicacions Instagram",
        "header.mode": "Mode",
        "header.modeDark": "Mode Fosc",
        "header.modeLight": "Mode Clar",

        // Gift Card Page & Home Banner
        "giftcard.homeBannerTag": "🎁 Regala Benestar a L'Eliana",
        "giftcard.homeBannerTitle": "Busques un detall únic? Crea una Targeta Regal personalitzada",
        "giftcard.homeBannerDesc": "Tria un tractament o un bo per import en euros, escriu la teua dedicatòria en viu i descarrega-la a l'instant en mida A6 per a enviar-la per WhatsApp o imprimir-la.",
        "giftcard.homeBannerBtn": "Personalitzar Targeta Regal",
        "giftcard.pageTag": "Regala Calma, Bellesa i Privacitat",
        "giftcard.pageTitle": "Targeta Regal Personalitzada",
        "giftcard.pageDesc": "Sorprén a qui més estimes amb una experiència exclusiva en cabines privades a L'Eliana. Tria un tractament de la nostra carta o un bo per import, personalitza la teua dedicatòria i descarrega la teua targeta en mida A6 llista per a imprimir o enviar.",
        "giftcard.sharedBadge": "✨ La Teua Targeta Regal Està Llista",
        "giftcard.sharedTitle": "Ací tens la teua Targeta Regal personalitzada",
        "giftcard.sharedDesc": "Pots descarregar la imatge en alta qualitat (format postal A6) per a enviar-la per WhatsApp o imprimir-la fàcilment. Recorda que per a poder bescanviar-la al centre ha d'haver-se completat l'abonament corresponent en Revolut.",
        "giftcard.sharedPayBtn": "💳 Anar a la Passarel·la de Pagament Revolut",
        "giftcard.sharedNewBtn": "Crear una altra Targeta Regal",
        "giftcard.step1Title": "Què t'agradaria regalar?",
        "giftcard.modeTreatmentTitle": "🌸 Tractament",
        "giftcard.validity3m": "Validesa 3 mesos",
        "giftcard.modeTreatmentDesc": "Tria un o diversos rituals concrets. En la targeta només apareixerà el nom (sense mostrar el preu).",
        "giftcard.modePackTitle": "🎁 Packs Regal",
        "giftcard.modePackDesc": "Experiències completes amb cistella de productes inclosa o disseny a mida.",
        "giftcard.modeAmountTitle": "💶 Bo per Import (€)",
        "giftcard.validity6m": "Validesa 6 mesos",
        "giftcard.modeAmountDesc": "Regala saldo lliure perquè la persona trie el tractament que més li abellisca al centre.",
        "giftcard.selectTreatmentLabel": "Selecciona el Tractament a Regalar *",
        "giftcard.addMoreTreatmentBtn": "Afegir més tractaments",
        "giftcard.selectPackLabel": "Tria el Pack Regal *",
        "giftcard.pack1Title": "✨ Pack Ritual Facial + Capil·lar",
        "giftcard.pack1Desc": "Inclou ritual facial + ritual capil·lar + cistella de productes relacionats amb tots dos serveis.",
        "giftcard.pack2Title": "🌿 Pack Relaxació",
        "giftcard.pack2Desc": "Inclou massatge de cos complet + massatge facial + cistella de productes.",
        "giftcard.pack3Title": "💅 Pack Ungles & Cura",
        "giftcard.pack3Desc": "Inclou manicura + pedicura + cistella de cura (crema hidratant i cura, sense productes d'esmaltat).",
        "giftcard.pack4Title": "🎨 Pack Personalitzat",
        "giftcard.pack4Badge": "A mida",
        "giftcard.pack4Desc": "El dissenyem amb tu per missatge o telefonada segons el teu pressupost i preferències.",
        "giftcard.packUnasOptionLabel": "Tria l'acabat de manicura i pedicura:",
        "giftcard.packUnasSin": "Sense semipermanent",
        "giftcard.packUnasCon": "Amb semipermanent",
        "giftcard.packCustomCtaTitle": "💬 Dissenyem el teu Pack Personalitzat a mida",
        "giftcard.packCustomCtaDesc": "Aquest pack no es compra directament al moment: explica'ns quins tractaments o productes vols combinar i el preparem a la teua mida per WhatsApp o telefonada.",
        "giftcard.packCustomWhatsappBtn": "Consultar per WhatsApp",
        "giftcard.packCustomCallBtn": "Telefonar al 604 87 07 85",
        "giftcard.treatmentHint": "El preu només el veus tu per al pagament; en la targeta regal només figurarà el nom de l'experiència.",
        "giftcard.selectAmountLabel": "Import del Bo Regal (€) *",
        "giftcard.amountHint": "Pots prémer un import ràpid o escriure qualsevol quantitat personalitzada.",
        "giftcard.amountError": "Introdueix un import vàlid en euros.",
        "giftcard.step2Title": "Dades de Qui Rep el Regal",
        "giftcard.toLabel": "Per a (Nom destinatari/ària) *",
        "giftcard.toPlaceholder": "Ex. Llúcia Martínez",
        "giftcard.toError": "Per favor, escriu el nom de qui rep el regal.",
        "giftcard.fromLabel": "De part de (Qui regala) *",
        "giftcard.fromPlaceholder": "Ex. Marta i família",
        "giftcard.fromError": "Indica de part de qui és el regal.",
        "giftcard.recipientPhoneLabel": "Telèfon de qui rep el regal *",
        "giftcard.recipientPhoneHint": "🤫 Tranquil·litat total: si no ho sol·licites ací baix, NO li enviarem cap missatge per a no espatlar la teua sorpresa (només l'usem per a registrar la seua fitxa al centre).",
        "giftcard.recipientPhoneError": "Introdueix el telèfon de la persona que rebrà la targeta.",
        "giftcard.requestSendWhatsappLabel": "Sol·licite que Llum de Lluna li envie un missatge de WhatsApp en el meu nom avisant-li del seu regal (si ho deixes desmarcat, no li enviarem res).",
        "giftcard.dedicationLabel": "Dedicatòria personalitzada (Opcional)",
        "giftcard.dedicationPlaceholder": "Ex. Per tot el que cuides de nosaltres, et mereixes aquest ratet només per a tu...",
        "giftcard.dedicationHint": "Apareixerà centrada en cursiva dins de la targeta (màx. 130 caràcters).",
        "giftcard.step3Title": "Les Teues Dades de Comprador",
        "giftcard.buyerNameLabel": "El Teu Nom i Cognoms *",
        "giftcard.buyerNamePlaceholder": "Ex. Marta Gómez Pérez",
        "giftcard.buyerNameHint": "No apareix imprés en la targeta; ens serveix internament per a registrar la teua compra.",
        "giftcard.buyerNameError": "Introdueix el teu nom i cognoms complets.",
        "giftcard.buyerEmailLabel": "El Teu Correu Electrònic *",
        "giftcard.buyerEmailHelp": "Rebràs còpia de la comanda i l'enllaç a la teua targeta.",
        "giftcard.buyerEmailError": "Introdueix un correu electrònic vàlid.",
        "giftcard.buyerPhoneLabel": "El Teu Telèfon / WhatsApp *",
        "giftcard.buyerPhoneHelp": "Per a qualsevol consulta sobre la teua compra.",
        "giftcard.buyerPhoneError": "Introdueix el teu telèfon de contacte.",
        "giftcard.summaryGift": "Experiència / Bo:",
        "giftcard.summaryValidity": "Caducitat automàtica:",
        "giftcard.summaryTotal": "Total a abonar:",
        "giftcard.submitBtn": "Confirmar Comanda, Rebre per Correu i Passar al Pagament",
        "giftcard.stepPayTitle": "Comanda registrada! Últim pas: Abonament i Descàrrega",
        "giftcard.stepPayEmailSent": "Hem enviat al teu correu electrònic el resum de la compra juntament amb l'enllaç permanent a la teua targeta regal.",
        "giftcard.importantPayLabel": "📌 Com activar la teua Targeta Regal:",
        "giftcard.btnDownloadPNG": "Descarregar Targeta Regal (A6 PNG HD)",
        "giftcard.livePreviewTag": "Vista Prèvia en Viu",
        "giftcard.hdFormatTag": "Mida Estàndard A6 (148 × 105 mm)",
        "giftcard.cardBadge": "TARGETA REGAL",
        "giftcard.cardTo": "🎁 Per a",
        "giftcard.cardFrom": "💌 De part de",
        "giftcard.cardGift": "✨ Experiència Regal",
        "giftcard.cardDedication": "💬 Dedicatòria",
        "giftcard.cardValidUntil": "Vàlid fins a:",
        "giftcard.cardDisclaimer": "* Imprescindible reservar cita prèvia i presentar aquesta targeta. Vàlida una vegada confirmat l'abonament. No bescanviable per efectiu. No admet devolucions.",
        "giftcard.nonRefundableNotice": "📌 Condició: Les targetes regal no admeten devolucions ni són bescanviables per efectiu.",
        "giftcard.previewNote": "💡 Totes les targetes es descarreguen amb mida exacta A6 (148 × 105 mm a 300 DPI) perquè pugues imprimir-les fàcilment o enviar-les per WhatsApp.",

        // Footer
        "footer.description": "Espai dedicat a la cura conscient de la pell, manicures prèmium i rituals de benestar a L'Eliana (anteriorment Edurne Azcona Estètica Avançada) per a realçar la teua llum pròpia.",
        "footer.ownerLabel": "Propietària i Esteticista:",
        "footer.linksTitle": "Enllaços",
        "footer.hoursTitle": "Horaris",
        "footer.monFri": "Dilluns - Divendres",
        "footer.saturday": "Dissabtes",
        "footer.sunday": "Diumenges",
        "footer.closed": "Tancat",
        "footer.contactTitle": "Contacte",
        "footer.rights": "Tots els drets reservats.",
        "footer.tagline": "Estètica i Benestar",
        "footer.language": "Idioma:",

        // Hero Section (Home)
        "hero.subtitle": "Centre d'Estètica a L'Eliana",
        "hero.h1": "Centre d'Estètica a L'Eliana",
        "hero.lead": "El teu santuari d'estètica i benestar a L'Eliana concebut per a la teua <strong>màxima privacitat, confort i desconnexió absoluta</strong>. Gaudeix d'una atenció 100% exclusiva en cabines individuals a porta tancada, combinant alta cosmètica amb tècniques de massatge úniques.",
        "hero.btnTreatments": "Veure Tractaments",
        "hero.btnBook": "Reservar Cita",

        // Privacy Section (Home)
        "privacy.tag": "La Teua Privacitat És La Nostra Prioritat",
        "privacy.title": "Màxima Privacitat, Intimitat i Confort",
        "privacy.desc": "Un centre d'estètica a L'Eliana concebut per a ser un refugi íntim: reservat, pacífic i dissenyat per a la teua relaxació plena sense interrupcions.",
        "privacy.p1Title": "Cabines Privades Individuals",
        "privacy.p1Desc": "Tractaments a porta tancada amb total confidencialitat. Garantim la teua intimitat absoluta i zero interrupcions mentre cuidem de tu.",
        "privacy.p2Title": "Ambient de Calma i Relax",
        "privacy.p2Desc": "Un espai silenciós i acollidor a L'Eliana amb música suau i aromateràpia on l'estrés quotidià s'atura.",
        "privacy.p3Title": "Atenció Exclusiva 1 a 1",
        "privacy.p3Desc": "Sense aglomeracions ni presses. Cada cita està programada amplament per a dedicar-te el 100% de la nostra atenció en exclusiva.",
        "privacy.p4Title": "Alta Cosmètica Prèmium",
        "privacy.p4Desc": "Marques d'alta gamma com Naturnua, Keenwell, Avène..., respectuoses amb la teua pell i el planeta, combinant tecnologia d'avantguarda i mans expertes.",

        // About Section (Home)
        "about.subtitle": "Llum de Lluna",
        "about.title": "Un refugi d'harmonia i privacitat creat per a tu a L'Eliana",
        "about.p1": "La nostra filosofia naix del respecte profund pel teu cos, la teua intimitat i el teu benestar. Concebem Llum de Lluna en el nostre local de L'Eliana (anteriorment Edurne Azcona Estètica Avançada) com un santuari privat d'estètica on no existeixen els sorolls ni les presses de l'exterior.",
        "about.p2": "En cada sessió et rebem en un entorn individual a porta tancada, garantint que la teua privacitat siga absoluta. Treballem exclusivament amb marques cosmètiques d'alta gamma, combinant tècniques avançades per a aconseguir resultats visibles en un clima de tranquil·litat inigualable.",
        "about.btn": "Reservar el teu moment de relax",

        // Star Services Section (Home)
        "services.featuredTag": "Serveis Estrella",
        "services.featuredTitle": "Experiències Destacades",
        "services.featuredDesc": "Haver dissenyat una selecció dels nostres tractaments més estimats, ideals per a regalar-te eixa cura que tant et mereixes.",
        "services.tagFacial": "Facial",
        "services.facialTitleHome": "Ritual Facial Renovador",
        "services.facialDescHome": "Cura facial profunda de 60 minuts amb neteja, exfoliació, solució desincrustant, extracció, actiu concentrat, mascareta i massatge relaxant.",
        "services.tagMani": "Manicura",
        "services.manicuraTitleHome": "Manicura Semipermanent",
        "services.manicuraDescHome": "Cura integral de mans i ungles: manicura natural, esmaltat semipermanent de llarga durada i reforç de grafè per a ungles impecables.",
        "services.tagHairSpa": "Spa Capil·lar",
        "services.hairSpaTitleHome": "Ritual Capil·lar",
        "services.hairSpaDescHome": "Tractaments intensius per purificar, equilibrar, hidratar o reparar el cuir cabellut i la fibra capil·lar en un ambient de serenitat i relax.",
        "services.tagLaser": "Depilació",
        "services.laserTitleHome": "Fotodepilació IPL",
        "services.laserDescHome": "Eliminació progressiva i definitiva del pèl amb tecnologia IPL d'alta eficàcia i màxima seguretat, apte per a tot tipus de pells.",
        "services.learnMore": "Saber més",

        // Contact Section (Home)
        "contact.tag": "Reserves i Suggeriments",
        "contact.title": "En què et podem ajudar?",
        "contact.desc": "Reserva la teua cita online fàcilment a través de Treatwell o envia'ns qualsevol dubte, millora o suggeriment per a continuar perfeccionant el nostre servei.",
        "contact.formHeader": "Bústia de Suggeriments",
        "contact.formDesc": "Qualsevol dubte, millora o suggeriment pot ser escrit ací. Estarem encantats d'atendre't i continuar millorant el servei.",
        "contact.nameLabel": "Nom Complet",
        "contact.namePlaceholder": "Ex. Sofia Martín",
        "contact.phoneLabel": "Telèfon o Email de Contacte",
        "contact.phonePlaceholder": "El teu número de telèfon o correu",
        "contact.messageLabel": "El teu dubte, millora o suggeriment",
        "contact.messagePlaceholder": "Escriu ací el teu dubte, proposta de millora o suggeriment...",
        "contact.sendBtn": "Enviar Suggeriment",
        "contact.sendingBtn": "Enviant...",
        "contact.successToast": "Gràcies {name}! Hem rebut el teu missatge. Estarem encantats d'escoltar-te i continuar millorant el nostre servei.",
        "contact.errorToast": "Hi ha hagut un error en enviar el missatge. Intenta-ho de nou o escriu-nos per WhatsApp.",
        "contact.networkErrorToast": "No s'ha pogut enviar el missatge. Comprova la teua connexió o contacta per telèfon.",
        "contact.infoTitle": "Contacte i Horaris",
        "contact.phoneTitle": "Mòbil i WhatsApp:",
        "contact.treatwellDesc": "Vols agendar la teua cita online de manera ràpida?",
        "contact.treatwellBtn": "Prem ací per a reservar cita",

        // Treatments Page
        "treatments.pageTag": "Carta de Serveis a L'Eliana",
        "treatments.pageTitle": "Tractaments Estètics i Tarifes a L'Eliana",
        "treatments.pageDesc": "Oferim solucions personalitzades i rituals d'estètica en cabines de màxima privacitat a L'Eliana. Prem sobre cada categoria per a desplegar la descripció detallada de tractaments i preus.",
        
        "treatments.filterAll": "Tots",
        "treatments.filterFacial": "Facial",
        "treatments.filterHairSpa": "Spa Capil·lar",
        "treatments.filterBody": "Corporal",
        "treatments.filterNails": "Manicura i Pedicura",
        "treatments.filterWax": "Depilació Cera",
        "treatments.filterIPL": "Depilació IPL",

        "treatments.groupFacial": "Facial",
        "treatments.groupHairSpa": "Spa Capil·lar",
        "treatments.groupBody": "Corporal",
        "treatments.groupNails": "Manicura i pedicura",
        "treatments.groupWax": "Depilació amb cera calenta",
        "treatments.groupIPL": "Fotodepilació IPL (Llum Pulsada)",

        "treatments.subRituals": "Rituals",
        "treatments.subTreatments": "Tractaments",
        "treatments.subDermapen": "Dermapen",
        "treatments.subCapillaryTreatments": "Tractaments capil·lars",
        "treatments.subCapillaryRituals": "Ritual capil·lar",
        "treatments.subBodyWood": "Maderoteràpia",
        "treatments.subBodyMassage": "Massatge Relaxant",
        "treatments.subBodyCirculatory": "Massatge Circulatori",
        "treatments.subFacialCapillaryCombo": "Combinació amb spa capil·lar",
        "treatments.subCapillaryFacialCombo": "Combinació amb facials",
        "treatments.subManicure": "Manicura",
        "treatments.subPedicure": "Pedicura",
        "treatments.subWaxWomen": "Depilació dona",
        "treatments.subWaxMen": "Depilació home",
        "treatments.subIPLWomen": "Zones IPL Dona (Per Sessió)",
        "treatments.subIPLWomenPacks": "Packs Combinats IPL Dona",
        "treatments.subIPLMen": "Zones IPL Home (Per Sessió)",
        "treatments.subIPLMenPacks": "Packs Combinats IPL Home",

        "treatments.recTitle": "Recomanacions generals Pre i Post-sessió",
        "treatments.comingSoon": "Pròximament",
        "treatments.newTreatmentsComingSoon": "Nous tractaments pròximament",
        "treatments.notifyAvailable": "Avisa'm quan estiga disponible",
        "treatments.bookDermapen": "Demanar Cita per WhatsApp",
        "treatments.consultPrice": "Consultar",

        "treatments.badgeSession1": "1a Sessió",
        "treatments.badgeSession2": "A partir de 2a sessió",
        "treatments.fromPrice": "Des de {price}",
        "treatments.perNail": "{price} / ungla",

        // 1. Netejes facials
        "t.facial.pre": "Anar amb la cara lavada, sense productes ni tractaments aplicats. Recomanació: anar amb el cabell no acabat de llavar.",
        "t.facial.post": "Hidratar-se correctament la pell i utilitzar protecció solar.",

        "t.facial1.name": "Ritual Facial Renovador",
        "t.facial1.desc": "Tractament facial integral de 60 minuts: neteja profunda, exfoliació, solució desincrustant, extracció (depilació opcional) i principi actiu concentrat després de valoració estètica. Inclou crema hidratant amb massatge facial, mascareta geloide oclusiva, massatge en zona cervical, pit i braços, protector solar i bàlsam labial.",
        "t.facial1.pre": "Evitar usar àcids exfoliants les setmanes prèvies, recomanació no tindre recent lavat el cabell.",
        "t.facial1.post": "Aplicar protector solar diari SPF 50+ i una bona neteja i hidratació els dies posteriors per a allargar l'efecte.",

        "t.facial2.name": "Ritual Facial Manteniment",
        "t.facial2.desc": "Tractament facial integral de 60 minuts: neteja profunda, exfoliació i principi actiu concentrat després de valoració estètica. Inclou crema hidratante amb massatge facial, mascareta geloide oclusiva, massatge en zona cervical, pit i braços, protector solar i bàlsam labial.",
        "t.facial2.pre": "Evitar usar àcids exfoliants les setmanes prèvies, recomanació no tindre recent lavat el cabell.",
        "t.facial2.post": "Aplicar protector solar diari SPF 50+ i una bona neteja i hidratació els dies posteriors per a allargar l'efecte.",

        "t.facialSupp1.name": "Suplement Disseny de Celles",
        "t.facialSupp2.name": "Suplement Depilació de Bigot",

        "t.facialVitC.name": "Tractament Vitamina C",
        "t.facialVitC.desc": "Tractament facial integral de 60 minuts: neteja profunda, exfoliació, solució desincrustant, extracció (depilació opcional) i principi actiu concentrat després de valoració estètica. Inclou crema hidratant amb massatge facial, mascareta geloide oclusiva, massatge en zona cervical, pit i braços, protector solar i bàlsam labial.",
        "t.facialVitC.pre": "Evitar l'ús de retinoides o àcids exfoliants 48 hores abans de la sessió.",
        "t.facialVitC.post": "Aplicar protector solar diari SPF 50+ i evitar l'exposició solar directa prolongada.",

        "t.facialHydra.name": "Tractament Hidratació profunda",
        "t.facialHydra.desc": "Tractament facial integral de 60 minuts: neteja profunda, exfoliació, solució desincrustant, extracció (depilació opcional) i principi actiu concentrat després de valoració estètica. Inclou crema hidratant amb massatge facial, mascareta geloide oclusiva, massatge en zona cervical, pit i braços, protector solar i bàlsam labial.",
        "t.facialHydra.pre": "Acudir amb la pell neta i suspendre l'ús d'exfoliants agressius el dia anterior.",
        "t.facialHydra.post": "Mantindre una bona hidratació bevent aigua i aplicar la crema hidratant de confiança.",

        "t.facialCalm.name": "Tractament Calmant (Pells Sensibles)",
        "t.facialCalm.desc": "Tractament facial integral de 60 minuts: neteja profunda, exfoliació suau i principi actiu concentrat calmant després de valoració estètica. Inclou crema hidratant amb massatge facial, mascareta geloide oclusiva, massatge en zona cervical, pit i braços, protector solar i bàlsam labial.",
        "t.facialCalm.pre": "Evitar l'exposició solar directa i l'ús de productes irritants 48 hores abans.",
        "t.facialCalm.post": "Aplicar productes descongestius i hidratants suaus i fotoprotecció solar diària.",

        "t.facialPurify.name": "Tractament Purificant (Pells amb Acne)",
        "t.facialPurify.desc": "Tractament facial integral de 60 minuts: neteja profunda, exfoliació purificant, solució desincrustant, extracció meticulosa i principi actiu regulador després de valoració estètica. Inclou crema seborreguladora amb massatge facial, mascareta geloide, massatge relaxant, protector solar i bàlsam labial.",
        "t.facialPurify.pre": "No manipular lesions cutànies ni aplicar àcids agressius els dies prèvis.",
        "t.facialPurify.post": "Mantindre la pell neta amb netejadors suaus i usar protecció solar no comedogènica.",

        "t.facialSpots.name": "Tractament reductor de taques",
        "t.facialSpots.desc": "Tractament facial integral de 60 minuts: neteja profunda, exfoliació, solució desincrustant, extracció (depilació opcional) i principi actiu concentrat després de valoració estètica. Inclou crema hidratant amb massatge facial, mascareta geloide oclusiva, massatge en zona cervical, pit i braços, protector solar i bàlsam labial.",
        "t.facialSpots.pre": "Evitar el bronzejat i l'ús d'autobronzejadors durant les dues setmanes prèvies.",
        "t.facialSpots.post": "Usar protecció solar fotoprotectora estricta i hidratar la zona a diari.",

        "t.facialAntiage.name": "Tractament antiedat",
        "t.facialAntiage.desc": "Tractament facial integral de 60 minuts: neteja profunda, exfoliació, solució desincrustant, extracció (depilació opcional) i principi actiu concentrat després de valoració estètica. Inclou crema hidratant amb massatge facial, mascareta geloide oclusiva, massatge en zona cervical, pit i braços, protector solar i bàlsam labial.",
        "t.facialAntiage.pre": "No realitzar depilacions facials agressives ni peelings químics en la mateixa setmana.",
        "t.facialAntiage.post": "Evitar maquillar la pell durant les primeres 12 hores i utilitzar productes reafirmants.",

        "t.facialRefresh.name": "Tractament refrescant",
        "t.facialRefresh.desc": "Tractament facial integral de 60 minuts: neteja profunda, exfoliació, solució desincrustant, extracció (depilació opcional) i principi actiu concentrat després de valoració estètica. Inclou crema hidratant amb massatge facial, mascareta geloide oclusiva, massatge en zona cervical, pit i braços, protector solar i bàlsam labial.",
        "t.facialRefresh.pre": "Evitar prendre el sol el mateix dia del tractament.",
        "t.facialRefresh.post": "Evitar saunes, banys calents i exercici intens durant les 24 hores posteriors.",

        "t.dermapenActive.name": "Dermapen amb Principi Actiu",
        "t.dermapenActive.desc": "Tractament d'inducció de col·lagen mitjançant microagulles combinat amb principi actiu concentrat (àcid hialurònic, vitamines o reafirmant) adaptat a la necessitat de la pell. Atenua marques, porus dilatats i línies d'expressió. *(Valoració prèvia recomanada)*.",
        "t.dermapenActive.pre": "Evitar retinoides, àcids exfoliants o depilació facial 48-72h abans. Anar amb la pell neta i sense maquillatge.",
        "t.dermapenActive.post": "Usar protecció solar SPF 50+, alta hidratació regeneradora i evitar sol directe, saunes, maquillatge o exercici 24-48h.",

        "t.dermapenExo.name": "Dermapen Regeneratiu amb Exosomes",
        "t.dermapenExo.desc": "Tractament facial biotecnològic avançat de rejoveniment cel·lular intens mitjançant microagulles i exosomes, estimulant la senyalització i regeneració profunda de la pell. *(Valoració prèvia recomanada)*.",
        "t.dermapenExo.pre": "Evitar retinoides o àcids exfoliants les 72h prèvies. Anar amb la pell neta i lliure de productes.",
        "t.dermapenExo.post": "Fotoprotecció solar estricta SPF 50+, alta hidratació biocompatible i evitar exposició solar directa o fonts de calor durant 48h.",

        "t.facialHairCombo.name": "Ritual Facial + Spa Capil·lar",
        "t.facialHairCombo.desc": "Experiència integral de 2h 25 min que combina la nostra cura facial profunda personalitzada amb el ritual de spa capil·lar, incloent un profund massatge relaxant facial, cranial, cervical, en pit, trapezis i braços per a una desconnexió total. *(Els últims 20 minuts estan destinats a un assecat bàsic del cabell)*.",

        // 2. Hair Spa
        "t.hairRitual.name": "Ritual Capil·lar",
        "t.hairRitual.desc": "Ritual capil·lar intensiu personalitzat d'1h 10 min, adaptat en cabina a les necessitats del teu cuir cabellut i cabell (purificant i equilibrant o d'hidratació i nutrició profunda). Inclou un profund massatge relaxant cranial, cervical i en trapezis per a alliberar tensions acumulades i desconnectar per complet. *(Els últims 20 minuts estan destinats a un assecat bàsic del cabell)*.",
        "t.hairRitual.pre": "No aplicar olis ni mascaretes pesades en el cuir cabellut abans de la cita i acudir amb el cabell suaument desenredat.",
        "t.hairRitual.post": "Utilitzar un xampú adequat al teu tipus de cabell, evitar l'aigua molt calenta i limitar l'ús de planxes o secadors a alta temperatura.",

        "t.hairDamaged.name": "Tractament Capil·lar per a Cabell Danyat",
        "t.hairDamaged.desc": "Tractament capil·lar intensiu per a reparar la fibra capil·lar i retornar la vitalitat i la brillantor al cabell danyat.",
        "t.hairDamaged.pre": "Evitar tractaments químics (tints, decoloracions) en els 3 dies previs.",
        "t.hairDamaged.post": "Aplicar mascareta reparadora una vegada per setmana i protegir de la calor extrema.",

        "t.hairRelax.name": "Ritual Capil·lar Relaxació Profunda",
        "t.hairRelax.desc": "Experiència de benestar capil·lar intensiva de 75 minuts dissenyada per a alliberar tensions acumulades al cuir cabellut, coll i trapezis, aportant una desconnexió i relaxació profunda.",
        "t.hairRelax.pre": "Vindre amb roba còmoda i sense pentinats molt tirants.",
        "t.hairRelax.post": "Mantindre la hidratació i gaudir de la sensació de lleugeresa al cuir cabellut.",

        "t.hairLoss.name": "Tractament Capil·lar per a Caiguda",
        "t.hairLoss.desc": "Tractament capil·lar intensiu dissenyat per a enfortir el fol·licle, estimular el creixement i frenar la caiguda del cabell.",
        "t.hairLoss.pre": "Acudir amb el cuir cabellut net, sense laques ni fixadors, i raspallat suau abans de la cita.",
        "t.hairLoss.post": "Combinar amb massatges capil·lars suaus i evitar recollits o pentinats molt tirants.",

        "t.hairDandruff.name": "Tractament Capil·lar per a Caspa/Descamació",
        "t.hairDandruff.desc": "Tractament capil·lar intensiu per a calmar el cuir cabellut, eliminar la descamació i previndre la reaparició de la caspa.",
        "t.hairDandruff.pre": "No rascar el cuir cabellut abans del servei ni utilitzar xampús específics per a no sobrecarregar el cuir cabellut.",
        "t.hairDandruff.post": "Usar xampú específic meula i evitar el assecat amb aire excessivament calent pegat a la arrel.",

        "t.body1.name": "Valoració Inicial + Maderoteràpia Corporal Integral",
        "t.body1.desc": "Diagnòstic estètic personalitzat seguit d'una completa sessió de maderoteràpia corporal en braços, abdomen, esquena, glútis i cames per a avaluar i activar el sistema circulatori i limfàtic.",
        "t.body2.name": "Maderoteràpia Corporal Reductores Focalitzada",
        "t.body2.desc": "Tractament remodelant personalitzat centrat en les zones corporals clau detectades en la valoració inicial. Dissenyat per a atenuar la cel·lulitis, suavitzar la pell de taronja, reduir cúmuls grassos i drenar toxines. *(El preu varia segons les parts corporals tractades)*.",
        "t.bodyMassage1.name": "Massatge Relaxant (Zona Concreta)",
        "t.bodyMassage1.desc": "Massatge manual relaxant i descontracturant suau enfocat en una zona específica (facial, esquena i coll, o cames i peus) per a alliberar tensions acumulades i alleujar la sobrecàrrega.",
        "t.bodyMassage2.name": "Massatge Relaxant (Cos Sencer)",
        "t.bodyMassage2.desc": "Ritual holístic de massatge manual a tot el cos amb olis essencials, dissenyat per a desconnectar per complet, calmar el sistema nerviós i revitalitzar la musculatura.",
        "t.bodyCirculatory1.name": "Massatge Circulatori (Zona Concreta)",
        "t.bodyCirculatory1.desc": "Massatge manual activador enfocat en una zona específica (cames i peus, o braços) per a estimular el retorn venós i limfàtic, alleujar la pesadesa i reduir la retenció de líquids.",
        "t.bodyCirculatory2.name": "Massatge Circulatori (Cos Sencer)",
        "t.bodyCirculatory2.desc": "Ritual complet de massatge manual circulatori a tot el cos per a activar la circulació sanguínia i limfàtica, oxigenar els teixits i aportar una sensació immediata de lleugeresa.",

        "t.mani1.name": "Manicura Natural Bàsica (Sense esmaltat)",
        "t.mani1.desc": "Neteja i poliment de cutícules, llimat i conformat d'ungles amb nutrició i hidratació.",
        "t.mani1b.name": "Manicura Natural Bàsica amb Esmaltat Tradicional",
        "t.mani1b.desc": "Neteja i poliment de cutícules, llimat i conformat d'ungles amb nutrició profunda i esmaltat tradicional d'assecat a l'aire.",
        "t.mani2.name": "Manicura Semipermanent (Sense reforç)",
        "t.mani2.desc": "Preparació d'ungla natural, acondicionament de cutícules i esmaltat semipermanent d'alta durada.",
        "t.mani3.name": "Manicura Semipermanent amb Reforç de Grafè",
        "t.mani3.desc": "Manicura semipermanent avançada amb capa estructural de grafè per a aportar nivellat, flexibilitat i resistència extrema a l'ungla.",
        "t.mani4.name": "Manicura Esculpida en Gel (Nova Posa) - Talla S",
        "t.mani4.desc": "Extensió i modelat estructural en gel d'alta qualitat per a ungles curtes (Talla S).",
        "t.mani5.name": "Manicura Esculpida en Gel (Nova Posa) - Talla M",
        "t.mani5.desc": "Extensió i modelat estructural en gel d'alta qualitat per a ungles de longitud mitjana (Talla M).",
        "t.mani6.name": "Manicura Esculpida en Gel (Nova Posa) - Talla L",
        "t.mani6.desc": "Extensió i modelat estructural en gel d'alta qualitat per a ungles de longitud llarga (Talla L).",
        "t.maniParaffin.name": "Tractament de Parafina en Mans",
        "t.maniParaffin.desc": "Bany tèrmic i hidratació intensiva amb parafina calenta per a nodrir en profunditat, reparar la pell seca o esquerdada i retornar la suavitat a les mans.",
        "t.maniParaffinSupp.name": "Complement: Tractament de Parafina en Mans",
        "t.maniParaffinSupp.desc": "Hidratació profunda amb parafina calenta afegida com a complement en realitzar el teu servei de manicura.",
        "t.mani7.name": "Suplement: Reconstrucció d'Ungla amb Poligel (Mans)",
        "t.mani7.desc": "Reparació estructural d'ungla danyada o trencada en mans amb poligel *(afegit a un servei principal)*.",

        "t.pedi1.name": "Pedicura en Sec",
        "t.pedi1.desc": "Treball minuciós de cutícules, llimat i conformat d'ungles sense immersió prèvia, finalitzat amb nutrició i hidratació profunda en ungles i peus.",
        "t.pedi2.name": "Pedicura Nutritiva amb Remull i Exfoliació (Sense esmaltar)",
        "t.pedi2.desc": "Bany relaxant de peus, poliment de dureses, exfoliació profunda d'arrossegament de cèl·lules meutes, treball de cutícules i ungles amb nutrició i hidratació profunda.",
        "t.pedi3.name": "Pedicura Spa Completa",
        "t.pedi3.desc": "Ritual integral per a la cura podal: bany podal, tall i llimat d'ungles, eliminació de dureses, exfoliació aromàtica, esmaltat i massatge relaxant.",
        "t.pediParaffin.name": "Tractament de Parafina en Peus",
        "t.pediParaffin.desc": "Bany tèrmic i embolcall nutritiu amb parafina calenta per a hidratar intensament, suavitzar talons i dureses i alleujar la fatiga podal.",
        "t.pediParaffinSupp.name": "Complement: Tractament de Parafina en Peus",
        "t.pediParaffinSupp.desc": "Hidratació profunda amb parafina calenta afegida com a complement en realitzar el teu servei de pedicura.",
        "t.pedi4.name": "Extra / Suplement: Retirat i Pedicura Bàsica Express",
        "t.pedi4.desc": "Retirat ràpid d'esmalt anterior i acondicionament bàsic express d'ungles.",
        "t.pedi5.name": "Suplement: Reconstrucció d'Ungla amb Poligel (Peus)",
        "t.pedi5.desc": "Reconstrucció estètica i nivellat d'ungla danyada en peus mitjançant poligel *(afegit a un servei principal)*.",

        "t.waxW1.name": "Disseny de Celles (Cera + Pinces)",
        "t.waxW2.name": "Labi Superior",
        "t.waxW3.name": "Nas",
        "t.waxW4.name": "Aixelles",
        "t.waxW5.name": "Braços",
        "t.waxW6.name": "Angles",
        "t.waxW7.name": "Angles Completa",
        "t.waxW8.name": "Mitges Cames",
        "t.waxW9.name": "Cames Senceres",

        "t.waxM0.name": "Disseny de Celles (Cera + Pinces)",
        "t.waxM1.name": "Aixelles",
        "t.waxM2.name": "Pit o Lombars",
        "t.waxM3.name": "Abdomen",
        "t.waxM4.name": "Esquena i Umerals",
        "t.waxM5.name": "Mitges Cames",
        "t.waxM6.name": "Cames Senceres",

        "t.iplW1.name": "Labi",
        "t.iplW2.name": "Mentó",
        "t.iplW3.name": "Línia Alba",
        "t.iplW4.name": "Aixelles",
        "t.iplW5.name": "Angles",
        "t.iplW6.name": "Pubis / Intraglútis",
        "t.iplW7.name": "Braços",
        "t.iplW8.name": "Esquena",
        "t.iplW9.name": "Cuixes",
        "t.iplW10.name": "Glútis + Intraglútis",
        "t.iplW11.name": "Mitges Cames",
        "t.iplW12.name": "Cames Senceres",

        "t.iplWP0.name": "Pack Zona Barba / Mandíbula Completa",
        "t.iplWP0.desc": "Inclou línia mandibular, mentó, patilles i coll anterior.",
        "t.iplWP1.name": "Pack Aixelles + Angles + Cames Senceres",
        "t.iplWP1.desc": "Tractament de fotodepilació combinada en aixelles, angles i cames senceres.",
        "t.iplWP2.name": "Pack Aixelles + Angles + Braços",
        "t.iplWP2.desc": "Fotodepilació ràpida i efectiva en aixelles, angles i braços complets.",
        "t.iplWP3.name": "Pack Braços + Cames Senceres",
        "t.iplWP3.desc": "Sessió combinada per a l'eliminació progressiva del pèl en extremitats superiors i inferiors.",
        "t.iplWP4.name": "Pack Cos Sencer Dona",
        "t.iplWP4.desc": "Tractament integral de fotodepilació corporal en totes les zones requerides.",

        "t.iplM0.name": "Zona Barba / Mandíbula Completa",
        "t.iplM0.desc": "Inclou perfilat i zona completa de barba, mandíbula i coll anterior.",
        "t.iplM1.name": "Aixelles",
        "t.iplM2.name": "Pit",
        "t.iplM3.name": "Abdomen",
        "t.iplM4.name": "Braços",
        "t.iplM5.name": "Esquena",
        "t.iplM6.name": "Mitges Cames",
        "t.iplM7.name": "Cames Senceres",

        "t.iplMP1.name": "Pack Pit + Abdomen + Braços",
        "t.iplMP1.desc": "Tractament masculí complet de tors superior i braços.",
        "t.iplMP2.name": "Pack Pit + Esquena + Braços",
        "t.iplMP2.desc": "Fotodepilació masculina integral per a l'àrea superior del tors, esquena i braços.",
        "t.iplMP3.name": "Pack Pit + Abdomen + Esquena + Braços",
        "t.iplMP3.desc": "Tractament integral combinat de tors complet, esquena i braços.",
        "t.iplMP4.name": "Pack Cos Sencer Home",
        "t.iplMP4.desc": "Combinació integral de totes les zones masculines anteriors (aixelles, pit, abdomen, esquena, braços i cames).",

        "treatments.noteTitle": "Tens dubtes sobre algun tractament?",
        "treatments.noteDesc": "Si tens qualsevol dubte sobre un tractament o necessites orientació per a triar el més adequat, pots contactar amb nosaltres sense compromís.",
        "treatments.noteBtn": "Contactar amb Nosaltres",

        // Gallery Page
        "gallery.tag": "Instal·lacions Privades a L'Eliana",
        "gallery.title": "Galeria i Instal·lacions a L'Eliana",
        "gallery.desc": "Descobreix l'ambient íntim i serè de les nostres cabines individuals a L'Eliana, concebudes per a garantir la teua màxima privacitat, confort i resultats de bellesa excepcionals.",
        "gallery.filterAll": "Tots",
        "gallery.filterFacial": "Facial",
        "gallery.filterHair": "Capil·lar",
        "gallery.filterBody": "Corporal",
        "gallery.filterNails": "Manicura i Pedicura",
        "gallery.filterCenter": "El Centre",

        "gallery.card1Title": "Zona d'Espera i Recepció",
        "gallery.card1Desc": "Zona d'espera i recepció serena dissenyada per a donar-te la benvinguda en un entorn de calma i pau.",
        "gallery.card1bTitle": "Recepció Llum de Lluna",
        "gallery.card1bDesc": "Nou tauler de recepció amb panells de fusta, disseny lluminós i atenció personalitzada.",
        "gallery.card1Category": "El Centre",
        "gallery.card2Title": "Manicura Francesa Rosa",
        "gallery.card2Desc": "Esmaltat semipermanent en rosa amb línia francesa blanca: un acabat natural, elegant i durador.",
        "gallery.card2Category": "Manicura i Pedicura",
        "gallery.card2bTitle": "Pedicura Spa Completa",
        "gallery.card2bDesc": "Ritual de cura podal integral amb bany aromàtic, exfoliació, tractament de cutícules i massatge.",
        "gallery.card2cTitle": "Nail Art Flor en Polzars",
        "gallery.card2cDesc": "Detall de manicura semipermanent francesa amb disseny de flors blanques pintades a mà en els polzars.",
        "gallery.card3Title": "Spa Capil·lar i Rituals Capil·lars",
        "gallery.card3Desc": "Tractaments intensius per a purificar, hidratar o reparar el cuir cabellut i la fibra capil·lar.",
        "gallery.card3Category": "Benestar i Capil·lar",
        "gallery.card4Title": "Ritual Facial Renovador",
        "gallery.card4Desc": "Cura facial profunda de 60 minuts amb neteja, exfoliació, extracció i mascareta.",
        "gallery.card4Category": "FACIAL",
        "gallery.card5Title": "Cabina Corporal i Depilació",
        "gallery.card5Desc": "Espai àmpli a porta tancada amb música d'acompanyament.",
        "gallery.card6Title": "Cabina Facials i Capil·lar",
        "gallery.card6Desc": "Il·luminació ambient durant el tractament i música relaxant.",
        "gallery.card7Title": "Cabina Corporal i Depilació",
        "gallery.card7Desc": "Il·luminació ambient durant el tractament i música d'acompanyament.",
        "gallery.card8Title": "Cabina Facials i Capil·lar",
        "gallery.card8Desc": "Espai privat a porta tancada amb música relaxant.",
        "gallery.cardCabinaSpaTitle": "Cabina Privada i Spa Capil·lar",
        "gallery.cardCabinaSpaDesc": "Cabina individual equipada amb tocador i arc d'spa capil·lar per a tractaments a porta tancada.",
        "gallery.card9Title": "Ambient de Calma i Aromateràpia",
        "gallery.card9Desc": "Racó sensorial amb llum càlida, difusor d'aromateràpia i espelmes per a una desconnexió total.",
        "gallery.cardCosmeticaTitle": "Alta Cosmètica Premium",
        "gallery.cardCosmeticaDesc": "Firmes cosmètiques professionals d'alta gamma com Naturnua, Keenwell, Avène..., seleccionades per a cuidar i respectar la teua pell.",
        "gallery.cardFacial1Title": "Tractament Facial",
        "gallery.cardFacial1Desc": "Cura facial profunda de 60 minuts amb neteja, exfoliació, desincrustant i actiu concentrat.",
        "gallery.cardFacial2Title": "Ritual Facial",
        "gallery.cardFacial2Desc": "Massatge facial relaxant amb tècniques drenants i reafirmants per a potenciar la lluminositat natural.",
        "gallery.cardFacial3Title": "Massatge i Atenció 1 a 1",
        "gallery.cardFacial3Desc": "Dedicació exclusiva sense presses amb maniobres relaxants en rostre, polsos i zona cervical.",
        "gallery.cardFacial4Title": "Ritual Facial",
        "gallery.cardFacial4Desc": "Mascareta oclusiva refrescant i hidratant combinada amb massatge relaxant cervical i harmònic.",
        "gallery.cardFacial5Title": "Ritual Facial",
        "gallery.cardFacial5Desc": "Preparació artesanal i tècnica delicada d'aplicació de mascareta per a calmar i renovar la tez.",
        "gallery.cardPortadaFacialTitle": "Racó Sensorial i Llum Càlida",
        "gallery.cardPortadaFacialDesc": "Il·luminació càlida, aromateràpia i detalls pensats perquè desconnectes des del primer instant.",
        "gallery.cardCapilarAroTitle": "Hidroteràpia amb Anell d'Aigua",
        "gallery.cardCapilarAroDesc": "Pluja tèbia contínua amb el nostre anell d'aigua japonesa per a relaxar el cuir cabellut i alliberar tensions.",
        "gallery.cardCapilarArcillaTitle": "Ritual Capil·lar i Aplicació Botànica",
        "gallery.cardCapilarArcillaDesc": "Aplicació delicada amb brotxa de mascareta i argila purificant adaptada a les necessitats del teu cabell.",
        "gallery.cardCapilarVaporTitle": "Vapor Terapèutic en Cabina",
        "gallery.cardCapilarVaporDesc": "Cúpula de vapor hidratant per a obrir la cutícula i potenciar l'absorció de nutrients en la fibra capil·lar.",
        "gallery.cardFacialActivoTitle": "Principi Actiu Concentrat",
        "gallery.cardFacialActivoDesc": "Aplicació personalitzada de vials i actius concentrats segons la valoració de la teua pell en cabina.",
        "gallery.cardFacialMascTitle": "Mascareta Geloide i Massatge Cervical",
        "gallery.cardFacialMascDesc": "Combinació de mascareta refrescant amb massatge relaxant en coll, pit i trapezis.",
        "gallery.clickToZoom": "Fes clic en la foto per a ampliar",
        "gallery.tapToFlip": "Toca per a girar ↺",

        "gallery.ctaSubtitle": "T'agradaria viure l'experiència?",
        "gallery.ctaTitle": "Reserva el teu moment de desconnexió",
        "gallery.ctaDesc": "Et esperem al nostre centre a L'Eliana (València) per a oferir-te una atenció cuidada i 100% personalitzada.",
        "gallery.ctaBtn": "Sol·licitar Cita Ara"
    },

    en: {
        // Navigation & Header
        "nav.home": "Home",
        "nav.treatments": "Treatments",
        "nav.giftcard": "Gift Card",
        "nav.gallery": "Gallery",
        "nav.appointment": "Book Now",
        "nav.contact": "Contact & Bookings",
        "nav.instagramPosts": "Instagram Posts",
        "header.mode": "Theme",
        "header.modeDark": "Dark Mode",
        "header.modeLight": "Light Mode",

        // Gift Card Page & Home Banner
        "giftcard.homeBannerTag": "🎁 Gift Wellness in L'Eliana",
        "giftcard.homeBannerTitle": "Looking for a special gift? Create a personalized Gift Card",
        "giftcard.homeBannerDesc": "Choose a specific treatment or a monetary voucher in euros, write your personal message live, and download it in A6 format to send via WhatsApp or print.",
        "giftcard.homeBannerBtn": "Customize Gift Card",
        "giftcard.pageTag": "Gift Calm, Beauty & Privacy",
        "giftcard.pageTitle": "Personalized Gift Card",
        "giftcard.pageDesc": "Surprise your loved ones with an exclusive experience in private rooms in L'Eliana. Choose a treatment from our menu or a monetary voucher, write your message, and download your card in A6 size ready to print or share.",
        "giftcard.sharedBadge": "✨ Your Gift Card Is Ready",
        "giftcard.sharedTitle": "Here is your personalized Gift Card",
        "giftcard.sharedDesc": "You can download the high-resolution image (A6 postcard format) to send via WhatsApp or print easily. Please remember that payment must be completed via Revolut for the card to be active.",
        "giftcard.sharedPayBtn": "💳 Go to Revolut Payment Gateway",
        "giftcard.sharedNewBtn": "Create another Gift Card",
        "giftcard.step1Title": "What would you like to gift?",
        "giftcard.modeTreatmentTitle": "🌸 Treatment",
        "giftcard.validity3m": "Valid for 3 months",
        "giftcard.modeTreatmentDesc": "Choose one or more specific rituals. Only the experience name will appear on the gift card (price is hidden).",
        "giftcard.modePackTitle": "🎁 Gift Packs",
        "giftcard.modePackDesc": "Complete experiences with a curated product basket or custom-designed to your taste.",
        "giftcard.modeAmountTitle": "💶 Monetary Voucher (€)",
        "giftcard.validity6m": "Valid for 6 months",
        "giftcard.modeAmountDesc": "Gift credit so the recipient can choose whichever treatment they prefer at our center.",
        "giftcard.selectTreatmentLabel": "Select Treatment to Gift *",
        "giftcard.addMoreTreatmentBtn": "Add more treatments",
        "giftcard.selectPackLabel": "Choose Your Gift Pack *",
        "giftcard.pack1Title": "✨ Facial + Hair Ritual Pack",
        "giftcard.pack1Desc": "Includes facial ritual + hair spa ritual + product basket tailored to both services.",
        "giftcard.pack2Title": "🌿 Relaxation Pack",
        "giftcard.pack2Desc": "Includes full body massage + facial massage + product basket.",
        "giftcard.pack3Title": "💅 Nails & Care Pack",
        "giftcard.pack3Desc": "Includes manicure + pedicure + care basket (moisturizing cream and care items, no nail polish).",
        "giftcard.pack4Title": "🎨 Custom Pack",
        "giftcard.pack4Badge": "Bespoke",
        "giftcard.pack4Desc": "We design it together via message or phone call based on your budget and preferences.",
        "giftcard.packUnasOptionLabel": "Choose manicure & pedicure finish:",
        "giftcard.packUnasSin": "Without semi-permanent",
        "giftcard.packUnasCon": "With semi-permanent",
        "giftcard.packCustomCtaTitle": "💬 We design your Custom Pack",
        "giftcard.packCustomCtaDesc": "This pack is not purchased online immediately: tell us which treatments or products you want to combine and we'll tailor it for you via WhatsApp or phone call.",
        "giftcard.packCustomWhatsappBtn": "Inquire via WhatsApp",
        "giftcard.packCustomCallBtn": "Call 604 87 07 85",
        "giftcard.treatmentHint": "Only you see the price for payment; only the experience name will appear on the gift card.",
        "giftcard.selectAmountLabel": "Gift Voucher Amount (€) *",
        "giftcard.amountHint": "Click a preset amount or enter any custom value.",
        "giftcard.amountError": "Please enter a valid amount in euros.",
        "giftcard.step2Title": "Recipient Details",
        "giftcard.toLabel": "For (Recipient's Name) *",
        "giftcard.toPlaceholder": "E.g. Lucia Martinez",
        "giftcard.toError": "Please enter the recipient's name.",
        "giftcard.fromLabel": "From (Sender's Name) *",
        "giftcard.fromPlaceholder": "E.g. Marta & family",
        "giftcard.fromError": "Please enter who the gift is from.",
        "giftcard.recipientPhoneLabel": "Recipient's Phone Number *",
        "giftcard.recipientPhoneHint": "🤫 Total peace of mind: unless you request it below, we will NOT send them any message so we don't spoil your surprise (only used for their client record at our center).",
        "giftcard.recipientPhoneError": "Please enter the recipient's phone number.",
        "giftcard.requestSendWhatsappLabel": "I request that Llum de Lluna send a WhatsApp message on my behalf notifying them of their gift (if left unchecked, we will not send anything).",
        "giftcard.dedicationLabel": "Personal Message (Optional)",
        "giftcard.dedicationPlaceholder": "E.g. You deserve this moment of calm and self-care just for you...",
        "giftcard.dedicationHint": "Will appear centered in italics inside the card (max 130 characters).",
        "giftcard.step3Title": "Your Buyer Details",
        "giftcard.buyerNameLabel": "Your Full Name *",
        "giftcard.buyerNamePlaceholder": "E.g. Marta Gomez Perez",
        "giftcard.buyerNameHint": "Not printed on the gift card; used internally to register your purchase.",
        "giftcard.buyerNameError": "Please enter your full name.",
        "giftcard.buyerEmailLabel": "Your Email Address *",
        "giftcard.buyerEmailHelp": "You will receive a copy of your order and the link to your card.",
        "giftcard.buyerEmailError": "Please enter a valid email address.",
        "giftcard.buyerPhoneLabel": "Your Phone / WhatsApp *",
        "giftcard.buyerPhoneHelp": "For any questions regarding your purchase.",
        "giftcard.buyerPhoneError": "Please enter your contact phone number.",
        "giftcard.summaryGift": "Experience / Voucher:",
        "giftcard.summaryValidity": "Automatic validity:",
        "giftcard.summaryTotal": "Total to pay:",
        "giftcard.submitBtn": "Confirm Order, Receive by Email & Proceed to Payment",
        "giftcard.stepPayTitle": "Order Registered! Final Step: Payment & Download",
        "giftcard.stepPayEmailSent": "We have sent the order summary and permanent link to your gift card to your email address.",
        "giftcard.importantPayLabel": "📌 How to activate your Gift Card:",
        "giftcard.btnDownloadPNG": "Download Gift Card (A6 HD PNG)",
        "giftcard.livePreviewTag": "Live Preview",
        "giftcard.hdFormatTag": "Standard A6 Size (148 × 105 mm)",
        "giftcard.cardBadge": "GIFT CARD",
        "giftcard.cardTo": "🎁 For",
        "giftcard.cardFrom": "💌 From",
        "giftcard.cardGift": "✨ Gift Experience",
        "giftcard.cardDedication": "💬 Message",
        "giftcard.cardValidUntil": "Valid until:",
        "giftcard.cardDisclaimer": "* Advance appointment required and card must be presented. Valid once payment is confirmed. Non-refundable and not exchangeable for cash.",
        "giftcard.nonRefundableNotice": "📌 Condition: Gift cards are non-refundable and cannot be exchanged for cash.",
        "giftcard.previewNote": "💡 All cards are downloaded in exact A6 dimensions (148 × 105 mm at 300 DPI) for easy printing or sharing via WhatsApp.",

        // Footer
        "footer.description": "A sanctuary dedicated to conscious skincare, premium manicures, and wellness rituals in L'Eliana (formerly Edurne Azcona Estética Avanzada) to highlight your natural glow.",
        "footer.ownerLabel": "Owner & Esthetician:",
        "footer.linksTitle": "Quick Links",
        "footer.hoursTitle": "Opening Hours",
        "footer.monFri": "Monday - Friday",
        "footer.saturday": "Saturdays",
        "footer.sunday": "Sundays",
        "footer.closed": "Closed",
        "footer.contactTitle": "Contact Us",
        "footer.rights": "All rights reserved.",
        "footer.tagline": "Beauty & Wellness",
        "footer.language": "Language:",

        // Hero Section (Home)
        "hero.subtitle": "Beauty Center in L'Eliana",
        "hero.h1": "Beauty Center in L'Eliana",
        "hero.lead": "Your sanctuary of beauty and wellness in L'Eliana designed for your <strong>maximum privacy, comfort, and ultimate relaxation</strong>. Enjoy 100% exclusive care in private individual treatment rooms, combining high-end cosmetics with signature massage techniques.",
        "hero.btnTreatments": "Explore Treatments",
        "hero.btnBook": "Book an Appointment",

        // Privacy Section (Home)
        "privacy.tag": "Your Privacy Is Our Priority",
        "privacy.title": "Maximum Privacy, Intimacy & Comfort",
        "privacy.desc": "A boutique beauty center in L'Eliana crafted to be an intimate sanctuary: peaceful, private, and tailored for your total relaxation without interruptions.",
        "privacy.p1Title": "Private Individual Rooms",
        "privacy.p1Desc": "Treatments behind closed doors with total confidentiality. We guarantee complete privacy and zero interruptions while caring for you.",
        "privacy.p2Title": "Calm & Relaxing Ambience",
        "privacy.p2Desc": "A quiet and cozy space in L'Eliana with soft music and aromatherapy where daily stress stops.",
        "privacy.p3Title": "Exclusive 1-on-1 Attention",
        "privacy.p3Desc": "No crowds, no rushing. Every appointment is generously scheduled to give you 100% of our undivided attention.",
        "privacy.p4Title": "High-End Premium Cosmetics",
        "privacy.p4Desc": "Top-tier skincare brands like Naturnua, Keenwell, Avène..., respectful of your skin and the planet, combining state-of-the-art technology and expert hands.",

        // About Section (Home)
        "about.subtitle": "Llum de Lluna",
        "about.title": "A sanctuary of harmony and privacy created for you in L'Eliana",
        "about.p1": "Our philosophy stems from deep respect for your body, privacy, and well-being. We conceived Llum de Lluna in our L'Eliana center (formerly Edurne Azcona Estética Avanzada) as a private beauty sanctuary where outside noise and haste do not exist.",
        "about.p2": "In every session, we welcome you in a private room behind closed doors, guaranteeing your absolute privacy. We work exclusively with high-end cosmetic brands, combining advanced techniques to deliver visible results in unmatched tranquility.",
        "about.btn": "Book your relaxation time",

        // Star Services Section (Home)
        "services.featuredTag": "Featured Services",
        "services.featuredTitle": "Signature Experiences",
        "services.featuredDesc": "We have designed a selection of our most loved treatments, ideal for giving yourself that well-deserved care.",
        "services.tagFacial": "Facial",
        "services.facialTitleHome": "Renewal Facial Ritual",
        "services.facialDescHome": "Comprehensive 60-minute facial care featuring deep cleansing, exfoliation, extractions, active ingredients, soothing mask, and relaxation massage.",
        "services.tagMani": "Manicure",
        "services.manicuraTitleHome": "Gel Polish Manicure",
        "services.manicuraDescHome": "Comprehensive hand and nail care: natural manicure, long-lasting gel polish, and graphene structural reinforcement for flawless nails.",
        "services.tagHairSpa": "Spa Capilar",
        "services.hairSpaTitleHome": "Hair Spa Ritual",
        "services.hairSpaDescHome": "Intensive treatments to purify, balance, hydrate, or repair the scalp and hair fiber in a soothing, relaxing atmosphere.",
        "services.tagLaser": "Hair Removal",
        "services.laserTitleHome": "IPL Hair Removal",
        "services.laserDescHome": "Progressive and permanent hair reduction using high-efficiency IPL technology, safe for all skin types.",
        "services.learnMore": "Learn more",

        // Contact Section (Home)
        "contact.tag": "Bookings & Suggestions",
        "contact.title": "How Can We Help You?",
        "contact.desc": "Book your appointment online easily via Treatwell, or send us any questions, improvements, or suggestions to help us keep improving our service.",
        "contact.formHeader": "Suggestion Box",
        "contact.formDesc": "Any questions, improvements, or suggestions can be written here. We will be delighted to assist you and keep improving our service.",
        "contact.nameLabel": "Full Name",
        "contact.namePlaceholder": "E.g. Sofia Martin",
        "contact.phoneLabel": "Contact Phone or Email",
        "contact.phonePlaceholder": "Your phone number or email",
        "contact.messageLabel": "Your Question, Improvement, or Suggestion",
        "contact.messagePlaceholder": "Type your question, improvement idea, or suggestion here...",
        "contact.sendBtn": "Submit Suggestion",
        "contact.sendingBtn": "Sending...",
        "contact.successToast": "Thank you {name}! We have received your message. We are delighted to hear from you and keep improving our service.",
        "contact.errorToast": "An error occurred while sending the message. Please try again or reach us via WhatsApp.",
        "contact.networkErrorToast": "Unable to send message. Check your connection or contact us by phone.",
        "contact.infoTitle": "Contact & Opening Hours",
        "contact.phoneTitle": "Mobile & WhatsApp:",
        "contact.treatwellDesc": "Want to book your appointment online quickly?",
        "contact.treatwellBtn": "Click here to book an appointment",

        // Treatments Page
        "treatments.pageTag": "Service Menu in L'Eliana",
        "treatments.pageTitle": "Beauty Treatments & Rates in L'Eliana",
        "treatments.pageDesc": "We offer personalized solutions and beauty rituals in private rooms in L'Eliana. Click on each category to view detailed treatment descriptions and prices.",
        
        "treatments.filterAll": "All",
        "treatments.filterFacial": "Facial",
        "treatments.filterHairSpa": "Spa Capilar",
        "treatments.filterBody": "Body",
        "treatments.filterNails": "Manicure & Pedicure",
        "treatments.filterWax": "Waxing",
        "treatments.filterIPL": "IPL Hair Removal",

        "treatments.groupFacial": "Facial",
        "treatments.groupHairSpa": "Spa Capilar",
        "treatments.groupBody": "Body",
        "treatments.groupNails": "Manicure & Pedicure",
        "treatments.groupWax": "Hot Waxing",
        "treatments.groupIPL": "IPL Hair Removal (Intense Pulsed Light)",

        "treatments.subRituals": "Rituals",
        "treatments.subTreatments": "Treatments",
        "treatments.subDermapen": "Dermapen",
        "treatments.subCapillaryTreatments": "Hair Treatments",
        "treatments.subCapillaryRituals": "Hair Ritual",
        "treatments.subBodyWood": "Wood Therapy",
        "treatments.subBodyMassage": "Relaxing Massage",
        "treatments.subBodyCirculatory": "Circulatory Massage",
        "treatments.subFacialCapillaryCombo": "Combination with Hair Spa",
        "treatments.subCapillaryFacialCombo": "Combination with Facials",
        "treatments.subManicure": "Manicure",
        "treatments.subPedicure": "Pedicure",
        "treatments.subWaxWomen": "Women's Waxing",
        "treatments.subWaxMen": "Men's Waxing",
        "treatments.subIPLWomen": "Women's IPL Zones (Per Session)",
        "treatments.subIPLWomenPacks": "Women's Combined IPL Packs",
        "treatments.subIPLMen": "Men's IPL Zones (Per Session)",
        "treatments.subIPLMenPacks": "Men's Combined IPL Packs",

        "treatments.recTitle": "General Pre and Post-session Recommendations",
        "treatments.comingSoon": "Coming Soon",
        "treatments.newTreatmentsComingSoon": "New treatments coming soon",
        "treatments.notifyAvailable": "Notify me when available",
        "treatments.bookDermapen": "Book via WhatsApp",
        "treatments.consultPrice": "Inquire",

        "treatments.badgeSession1": "1st Session",
        "treatments.badgeSession2": "From 2nd session",
        "treatments.fromPrice": "From {price}",
        "treatments.perNail": "{price} / nail",

        // 1. Facial Cleansings
        "t.facial.pre": "Arrive with a clean face, without applied products or treatments. Recommendation: arrive with hair that has not been freshly washed.",
        "t.facial.post": "Properly hydrate your skin and use sunscreen.",

        "t.facial1.name": "Renovating Facial Ritual",
        "t.facial1.desc": "Comprehensive 60-minute facial treatment: deep cleansing, exfoliation, desincrustation solution, extraction (optional hair removal) and concentrated active ingredient after skin assessment. Includes hydrating cream with facial massage, occlusive gel mask, cervical, chest and arm massage, sunscreen and lip balm.",
        "t.facial1.pre": "Avoid using exfoliating acids in the weeks prior; recommendation not to have freshly washed hair.",
        "t.facial1.post": "Apply daily SPF 50+ sunscreen and maintain good cleansing and hydration in the following days to extend the effect.",

        "t.facial2.name": "Maintenance Facial Ritual",
        "t.facial2.desc": "Comprehensive 60-minute facial treatment: deep cleansing, exfoliation, and concentrated active ingredient after skin assessment. Includes hydrating cream with facial massage, occlusive gel mask, cervical, chest and arm massage, sunscreen and lip balm.",
        "t.facial2.pre": "Avoid using exfoliating acids in the weeks prior; recommendation not to have freshly washed hair.",
        "t.facial2.post": "Apply daily SPF 50+ sunscreen and maintain good cleansing and hydration in the following days to extend the effect.",

        "t.facialSupp1.name": "Eyebrow Design Supplement",
        "t.facialSupp2.name": "Upper Lip Waxing Supplement",

        "t.facialVitC.name": "Vitamin C Treatment",
        "t.facialVitC.desc": "Comprehensive 60-minute facial treatment: deep cleansing, exfoliation, desincrustation solution, extraction (optional hair removal) and concentrated active ingredient after skin assessment. Includes hydrating cream with facial massage, occlusive gel mask, cervical, chest and arm massage, sunscreen and lip balm.",
        "t.facialVitC.pre": "Avoid using retinoids or exfoliating acids 48 hours before the session.",
        "t.facialVitC.post": "Apply daily SPF 50+ sunscreen and avoid prolonged direct sun exposure.",

        "t.facialHydra.name": "Deep Hydration Treatment",
        "t.facialHydra.desc": "Comprehensive 60-minute facial treatment: deep cleansing, exfoliation, desincrustation solution, extraction (optional hair removal) and concentrated active ingredient after skin assessment. Includes hydrating cream with facial massage, occlusive gel mask, cervical, chest and arm massage, sunscreen and lip balm.",
        "t.facialHydra.pre": "Arrive with clean skin and discontinue aggressive exfoliants the day before.",
        "t.facialHydra.post": "Maintain proper hydration by drinking water and applying your trusted moisturizer.",

        "t.facialCalm.name": "Soothing Treatment (Sensitive Skin)",
        "t.facialCalm.desc": "Comprehensive 60-minute facial treatment: deep cleansing, gentle exfoliation, and concentrated soothing active ingredient after skin assessment. Includes hydrating cream with facial massage, occlusive gel mask, cervical, chest and arm massage, sunscreen, and lip balm.",
        "t.facialCalm.pre": "Avoid direct sun exposure and irritating products 48 hours prior.",
        "t.facialCalm.post": "Apply gentle soothing moisturizers and daily sunscreen photoprotection.",

        "t.facialPurify.name": "Purifying Treatment (Acne-Prone Skin)",
        "t.facialPurify.desc": "Comprehensive 60-minute facial treatment: deep cleansing, purifying exfoliation, desincrustation solution, thorough extraction, and regulating active ingredient after skin assessment. Includes sebum-regulating cream with facial massage, gel mask, relaxing massage, sunscreen, and lip balm.",
        "t.facialPurify.pre": "Do not squeeze blemishes or apply harsh acids in the days prior.",
        "t.facialPurify.post": "Keep skin clean with gentle cleansers and use non-comedogenic sunscreen.",

        "t.facialSpots.name": "Spot Reducing Treatment",
        "t.facialSpots.desc": "Comprehensive 60-minute facial treatment: deep cleansing, exfoliation, desincrustation solution, extraction (optional hair removal) and concentrated active ingredient after skin assessment. Includes hydrating cream with facial massage, occlusive gel mask, cervical, chest and arm massage, sunscreen and lip balm.",
        "t.facialSpots.pre": "Avoid tanning and self-tanning products during the two weeks prior.",
        "t.facialSpots.post": "Use strict photoprotective sunscreen and hydrate the area daily.",

        "t.facialAntiage.name": "Anti-Aging Treatment",
        "t.facialAntiage.desc": "Comprehensive 60-minute facial treatment: deep cleansing, exfoliation, desincrustation solution, extraction (optional hair removal) and concentrated active ingredient after skin assessment. Includes hydrating cream with facial massage, occlusive gel mask, cervical, chest and arm massage, sunscreen and lip balm.",
        "t.facialAntiage.pre": "Do not perform aggressive facial waxing or chemical peels in the same week.",
        "t.facialAntiage.post": "Avoid makeup for the first 12 hours and use firming products.",

        "t.facialRefresh.name": "Refreshing Treatment",
        "t.facialRefresh.desc": "Comprehensive 60-minute facial treatment: deep cleansing, exfoliation, desincrustation solution, extraction (optional hair removal) and concentrated active ingredient after skin assessment. Includes hydrating cream with facial massage, occlusive gel mask, cervical, chest and arm massage, sunscreen and lip balm.",
        "t.facialRefresh.pre": "Avoid sunbathing on the day of treatment.",
        "t.facialRefresh.post": "Avoid saunas, hot baths, and intense exercise for 24 hours.",

        "t.dermapenActive.name": "Dermapen with Active Ingredient",
        "t.dermapenActive.desc": "Collagen induction treatment using microneedles combined with concentrated active ingredients (hyaluronic acid, vitamins, or firming complex) tailored to skin assessment. Smooths acne marks, enlarged pores, and fine lines. *(Prior assessment recommended)*.",
        "t.dermapenActive.pre": "Avoid retinoids, exfoliating acids, or facial waxing 48-72 hours prior. Arrive with clean skin and no makeup.",
        "t.dermapenActive.post": "Use strict SPF 50+ sunscreen, intensive regenerating moisturizer, and avoid direct sun, saunas, makeup, or heavy exercise for 24-48 hours.",

        "t.dermapenExo.name": "Regenerative Dermapen with Exosomes",
        "t.dermapenExo.desc": "Advanced biotechnological cellular rejuvenation treatment using microneedling and exosomes to stimulate deep skin signaling and repair. *(Prior assessment recommended)*.",
        "t.dermapenExo.pre": "Avoid retinoids or exfoliating acids 72h prior. Arrive with clean skin and free of products.",
        "t.dermapenExo.post": "Strict SPF 50+ sunscreen, high biocompatible hydration, and avoid direct sun exposure or heat sources for 48 hours.",

        "t.facialHairCombo.name": "Facial Ritual + Hair Spa",
        "t.facialHairCombo.desc": "Comprehensive 2h 25 min experience combining our personalized deep facial care with the hair spa ritual, including a deep relaxing facial, cranial, neck, chest, shoulder, and arm massage for total disconnection. *(The last 20 minutes are dedicated to a basic hair blow-dry)*.",

        // 2. Hair Spa
        "t.hairRitual.name": "Hair Spa Ritual",
        "t.hairRitual.desc": "Personalized 1h 10 min intensive hair spa ritual, tailored in-cabin to the needs of your scalp and hair (purifying and balancing or deep hydration and nourishment). Includes a deep relaxing cranial, neck, and shoulder massage to release accumulated tension and disconnect completely. *(The last 20 minutes are dedicated to a basic hair blow-dry)*.",
        "t.hairRitual.pre": "Do not apply oils or heavy hair masks to the scalp before the appointment, and arrive with gently detangled hair.",
        "t.hairRitual.post": "Use a shampoo suited to your hair type, avoid very hot water, and limit the use of flat irons or high-heat blow-dryers.",

        "t.hairDamaged.name": "Capillary Treatment for Damaged Hair",
        "t.hairDamaged.desc": "Intensive hair treatment to repair hair fiber and restore vitality and shine to damaged hair.",
        "t.hairDamaged.pre": "Avoid chemical treatments (dyes, bleaching) in the 3 days prior.",
        "t.hairDamaged.post": "Apply a repairing mask once a week and protect from extreme heat.",

        "t.hairRelax.name": "Deep Relaxation Hair Ritual",
        "t.hairRelax.desc": "Intensive 75-minute hair wellness experience designed to relieve accumulated tension in the scalp, neck, and shoulders, delivering deep relaxation and peace.",
        "t.hairRelax.pre": "Wear comfortable clothing and avoid tight hairstyles prior to the appointment.",
        "t.hairRelax.post": "Stay hydrated and enjoy the feeling of lightness throughout your scalp.",

        "t.hairLoss.name": "Hair Loss Treatment",
        "t.hairLoss.desc": "Intensive hair treatment designed to strengthen the follicle, stimulate growth, and reduce hair loss.",
        "t.hairLoss.pre": "Arrive with a clean scalp, free of hairspray or gels, and gently brushed.",
        "t.hairLoss.post": "Combine with gentle scalp massages and avoid tight hairstyles.",

        "t.hairDandruff.name": "Dandruff/Flaking Hair Treatment",
        "t.hairDandruff.desc": "Intensive hair treatment to soothe the scalp, eliminate flaking, and prevent dandruff recurrence.",
        "t.hairDandruff.pre": "Do not scratch aggressively before the service, nor use harsh specific shampoos to avoid scalp overload.",
        "t.hairDandruff.post": "Use a gentle specific soothing shampoo and avoid blow-drying with hot air directly on the roots.",

        "t.body1.name": "Initial Assessment + Full Body Wood Therapy",
        "t.body1.desc": "Personalized skin assessment followed by a complete body wood therapy session on arms, abdomen, back, buttocks, and legs to evaluate and activate the circulatory and lymphatic system.",
        "t.body2.name": "Targeted Sculpting Body Wood Therapy",
        "t.body2.desc": "Customized remodeling treatment focused on key body areas identified in the initial assessment. Designed to reduce cellulite, smooth orange-peel skin, reduce localized fat deposits, and drain toxins. *(Price varies based on treated body parts)*.",
        "t.bodyMassage1.name": "Relaxing Massage (Targeted Area)",
        "t.bodyMassage1.desc": "Gentle manual relaxing and tension-relieving massage focused on a specific area (facial, back & neck, or legs & feet) to release accumulated stress and muscle stiffness.",
        "t.bodyMassage2.name": "Relaxing Massage (Full Body)",
        "t.bodyMassage2.desc": "Holistic full-body manual massage ritual with essential oils, designed to disconnect completely, calm the nervous system, and revitalize muscles.",
        "t.bodyCirculatory1.name": "Circulatory Massage (Targeted Area)",
        "t.bodyCirculatory1.desc": "Activating manual massage focused on a specific area (legs & feet, or arms) to stimulate venous and lymphatic return, relieve heaviness, and reduce fluid retention.",
        "t.bodyCirculatory2.name": "Circulatory Massage (Full Body)",
        "t.bodyCirculatory2.desc": "Complete full-body manual circulatory massage ritual to boost blood and lymphatic circulation, oxygenate tissues, and provide an immediate feeling of lightness.",
        "t.body.pre": "Keep skin hydrated daily, drink plenty of water before appointment, and do not apply heavy creams/oils right before session.",
        "t.body.post": "Increase water consumption to support lymphatic drainage, avoid excessive salt, and engage in moderate physical activity.",

        "t.mani1.name": "Basic Natural Manicure (No Polish)",
        "t.mani1.desc": "Cleansing and polishing of cuticles, nail shaping and filing with deep nourishment and hydration.",
        "t.mani1b.name": "Basic Natural Manicure with Traditional Polish",
        "t.mani1b.desc": "Cuticle care and cleansing, nail shaping and filing with deep nourishment and classic air-dry polish.",
        "t.mani2.name": "Gel Polish Manicure (Without Reinforcement)",
        "t.mani2.desc": "Natural nail preparation, cuticle conditioning, and long-lasting gel polish.",
        "t.mani3.name": "Gel Polish Manicure with Graphene Reinforcement",
        "t.mani3.desc": "Advanced gel manicure with a structural graphene layer for extreme leveling, flexibility, and nail strength.",
        "t.mani4.name": "Sculpted Gel Manicure (Full Set) - Size S",
        "t.mani4.desc": "High-quality structural gel extension and modeling.",
        "t.mani5.name": "Sculpted Gel Manicure (Full Set) - Size M",
        "t.mani5.desc": "High-quality structural gel extension and modeling.",
        "t.mani6.name": "Sculpted Gel Manicure (Full Set) - Size L",
        "t.mani6.desc": "High-quality structural gel extension and modeling.",
        "t.maniParaffin.name": "Hand Paraffin Treatment",
        "t.maniParaffin.desc": "Thermal bath and intensive hydration with warm paraffin to deeply nourish, repair dry or cracked skin, and restore softness to your hands.",
        "t.maniParaffinSupp.name": "Add-on: Hand Paraffin Treatment",
        "t.maniParaffinSupp.desc": "Deep hydration with warm paraffin added as a complement when booking your manicure service.",
        "t.mani7.name": "Supplement: Polygel Nail Repair (Hands)",
        "t.mani7.desc": "Structural repair of damaged or broken hand nail with polygel *(add-on to a primary service)*.",

        "t.pedi1.name": "Dry Pedicure",
        "t.pedi1.desc": "Meticulous cuticle care, filing, and nail shaping without soak, finished with deep nourishment and hydration on nails and feet.",
        "t.pedi2.name": "Nourishing Soak & Scrub Pedicure (No Polish)",
        "t.pedi2.desc": "Relaxing foot soak, callus filing, deep dead cell exfoliation, cuticle and nail work with deep foot and nail nourishment.",
        "t.pedi3.name": "Full Spa Pedicure",
        "t.pedi3.desc": "Comprehensive foot care ritual: foot soak, nail trimming and filing, callus removal, aromatic scrub, polish, and relaxing massage.",
        "t.pediParaffin.name": "Foot Paraffin Treatment",
        "t.pediParaffin.desc": "Thermal bath and nourishing warm paraffin wrap to intensely hydrate, soften heels and calluses, and relieve foot fatigue.",
        "t.pediParaffinSupp.name": "Add-on: Foot Paraffin Treatment",
        "t.pediParaffinSupp.desc": "Deep hydration with warm paraffin added as a complement when booking your pedicure service.",
        "t.pedi4.name": "Extra / Supplement: Removal & Express Basic Pedicure",
        "t.pedi4.desc": "Quick removal of previous polish and basic express nail conditioning.",
        "t.pedi5.name": "Supplement: Polygel Nail Repair (Feet)",
        "t.pedi5.desc": "Cosmetic reconstruction and leveling of damaged toe nail using polygel *(add-on to a primary service)*.",

        "t.nails.pre": "Do not excessively cut or pull cuticles in the days prior, and arrive with clean nails free of harsh chemicals.",
        "t.nails.post": "Apply cuticle oil daily, use gloves for household tasks, and hydrate hands and feet regularly.",

        "t.waxW1.name": "Eyebrow Design (Wax + Tweezers)",
        "t.waxW2.name": "Upper Lip Waxing",
        "t.waxW3.name": "Nose Waxing",
        "t.waxW4.name": "Underarms Waxing",
        "t.waxW5.name": "Arms Waxing",
        "t.waxW6.name": "Bikini Line Waxing",
        "t.waxW7.name": "Full Bikini Waxing",
        "t.waxW8.name": "Half Legs Waxing",
        "t.waxW9.name": "Full Legs Waxing",

        "t.waxM0.name": "Eyebrows Hair Removal (Wax + Tweezers)",
        "t.waxM1.name": "Underarms Waxing",
        "t.waxM2.name": "Chest or Lower Back Waxing",
        "t.waxM3.name": "Abdomen Waxing",
        "t.waxM4.name": "Back & Shoulders Waxing",
        "t.waxM5.name": "Half Legs Waxing",
        "t.waxM6.name": "Full Legs Waxing",

        "t.wax.pre": "Gently exfoliate skin 24-48 hours before to prevent ingrown hairs, and do not apply lotions on the service day.",
        "t.wax.post": "Avoid sun exposure, saunas, chlorinated pools, and tight clothing during the first 24 hours.",

        "t.iplW1.name": "Upper Lip",
        "t.iplW2.name": "Chin",
        "t.iplW3.name": "Linea Alba",
        "t.iplW4.name": "Underarms",
        "t.iplW5.name": "Bikini Line",
        "t.iplW6.name": "Pubis / Inner Glutes",
        "t.iplW7.name": "Arms",
        "t.iplW8.name": "Back",
        "t.iplW9.name": "Thighs",
        "t.iplW10.name": "Glutes + Inner Glutes",
        "t.iplW11.name": "Half Legs",
        "t.iplW12.name": "Full Legs",

        "t.iplWP0.name": "Beard Area / Full Jawline Pack",
        "t.iplWP0.desc": "Includes jawline, chin, sideburns, and anterior neck.",
        "t.iplWP1.name": "Underarms + Bikini + Full Legs Pack",
        "t.iplWP1.desc": "Combined IPL hair removal treatment on underarms, bikini line, and full legs.",
        "t.iplWP2.name": "Underarms + Bikini + Arms Pack",
        "t.iplWP2.desc": "Fast and effective IPL hair removal on underarms, bikini line, and full arms.",
        "t.iplWP3.name": "Arms + Full Legs Pack",
        "t.iplWP3.desc": "Combined session for progressive hair reduction on upper and lower limbs.",
        "t.iplWP4.name": "Women's Full Body Pack",
        "t.iplWP4.desc": "Comprehensive body IPL treatment on all requested areas.",

        "t.iplM0.name": "Beard Area / Full Jawline",
        "t.iplM0.desc": "Includes beard shaping and full beard, jawline, and anterior neck area.",
        "t.iplM1.name": "Underarms",
        "t.iplM2.name": "Chest",
        "t.iplM3.name": "Abdomen",
        "t.iplM4.name": "Arms",
        "t.iplM5.name": "Back",
        "t.iplM6.name": "Half Legs",
        "t.iplM7.name": "Full Legs",

        "t.iplMP1.name": "Chest + Abdomen + Arms Pack",
        "t.iplMP1.desc": "Complete male upper torso and arms treatment.",
        "t.iplMP2.name": "Chest + Back + Arms Pack",
        "t.iplMP2.desc": "Full male IPL hair removal for upper torso, back, and arms.",
        "t.iplMP3.name": "Chest + Abdomen + Back + Arms Pack",
        "t.iplMP3.desc": "Comprehensive combined treatment for full torso, back, and arms.",
        "t.iplMP4.name": "Men's Full Body Pack",
        "t.iplMP4.desc": "Complete combination of all male areas above (underarms, chest, abdomen, back, arms, and legs).",

        "t.ipl.pre": "Shave the area with a razor 24 hours prior; do not pull hair from roots during treatment and avoid direct sun. Wear comfortable clothing.",
        "t.ipl.post": "Apply aloe vera gel to soothe skin, use high SPF on exposed areas, and avoid hot baths or excessive sweating for 24-48 hours.",

        "treatments.noteTitle": "Do you have questions about any treatment?",
        "treatments.noteDesc": "If you have any questions regarding a treatment or need guidance to choose the most suitable one, feel free to contact us without obligation.",
        "treatments.noteBtn": "Contact Us",

        // Gallery Page
        "gallery.tag": "Private Facilities in L'Eliana",
        "gallery.title": "Gallery & Facilities in L'Eliana",
        "gallery.desc": "Discover the intimate and serene ambience of our private individual treatment rooms in L'Eliana, created for your comfort and exceptional results.",
        "gallery.filterAll": "All",
        "gallery.filterFacial": "Facial",
        "gallery.filterHair": "Hair",
        "gallery.filterBody": "Body",
        "gallery.filterNails": "Manicure & Pedicure",
        "gallery.filterCenter": "The Center",

        "gallery.card1Title": "Waiting Area & Reception",
        "gallery.card1Desc": "Serene waiting and reception area designed to welcome you in an atmosphere of peace and calm.",
        "gallery.card1bTitle": "Llum de Lluna Reception Desk",
        "gallery.card1bDesc": "New reception desk with wooden slat panels, bright design and personalized welcome.",
        "gallery.card1Category": "The Center",
        "gallery.card2Title": "Pink French Manicure",
        "gallery.card2Desc": "Pink gel polish with a white French tip: a natural, elegant and long-lasting finish.",
        "gallery.card2Category": "Manicure & Pedicure",
        "gallery.card2bTitle": "Full Spa Pedicure",
        "gallery.card2bDesc": "Comprehensive foot care ritual with aromatic bath, scrub, cuticle treatment, and relaxing massage.",
        "gallery.card2cTitle": "Floral Nail Art on Thumbs",
        "gallery.card2cDesc": "Detail of French gel polish manicure with handcrafted white floral art on thumbs.",
        "gallery.card3Title": "Hair Spa & Scalp Rituals",
        "gallery.card3Desc": "Intensive treatments to purify, hydrate, or repair scalp and hair fiber.",
        "gallery.card3Category": "Wellness & Hair Spa",
        "gallery.card4Title": "Renewal Facial Ritual",
        "gallery.card4Desc": "Comprehensive 60-minute facial care featuring deep cleansing, exfoliation, extractions, and mask.",
        "gallery.card4Category": "FACIAL",
        "gallery.card5Title": "Body & Hair Removal Cabin",
        "gallery.card5Desc": "Spacious closed-door space with background music.",
        "gallery.card6Title": "Facial & Hair Spa Cabin",
        "gallery.card6Desc": "Ambient lighting during treatment and relaxing music.",
        "gallery.card7Title": "Body & Hair Removal Cabin",
        "gallery.card7Desc": "Ambient lighting during treatment and background music.",
        "gallery.card8Title": "Facial & Hair Spa Cabin",
        "gallery.card8Desc": "Private closed-door space with relaxing music.",
        "gallery.cardCabinaSpaTitle": "Private Cabin & Hair Spa",
        "gallery.cardCabinaSpaDesc": "Individual cabin equipped with vanity mirror and hair spa dome for closed-door treatments.",
        "gallery.card9Title": "Calm Ambience & Aromatherapy",
        "gallery.card9Desc": "Sensory corner with warm lighting, aromatherapy diffuser, and candles for complete disconnection.",
        "gallery.cardCosmeticaTitle": "Premium High-End Cosmetics",
        "gallery.cardCosmeticaDesc": "Professional high-end cosmetic brands such as Naturnua, Keenwell, Avène..., carefully selected to care for and respect your skin.",
        "gallery.cardFacial1Title": "Facial Treatment",
        "gallery.cardFacial1Desc": "Comprehensive 60-minute facial care featuring deep cleansing, exfoliation, extractions, and active ingredients.",
        "gallery.cardFacial2Title": "Facial Ritual",
        "gallery.cardFacial2Desc": "Relaxing facial massage with draining and firming techniques to boost natural skin radiance.",
        "gallery.cardFacial3Title": "Massage & 1-on-1 Care",
        "gallery.cardFacial3Desc": "Unhurried exclusive dedication with soothing massage techniques on the face, temples, and neck.",
        "gallery.cardFacial4Title": "Facial Ritual",
        "gallery.cardFacial4Desc": "Occlusive gel mask providing deep hydration combined with soothing cervical massage.",
        "gallery.cardFacial5Title": "Facial Ritual",
        "gallery.cardFacial5Desc": "Delicate application of specialized face masks to soothe, hydrate, and renew your complexion.",
        "gallery.cardPortadaFacialTitle": "Sensory Corner & Warm Lighting",
        "gallery.cardPortadaFacialDesc": "Warm lighting, aromatherapy, and thoughtful details designed so you unwind from the very first moment.",
        "gallery.cardCapilarAroTitle": "Water Halo Hydrotherapy",
        "gallery.cardCapilarAroDesc": "Continuous warm rain with our Japanese water halo to soothe the scalp and release accumulated tension.",
        "gallery.cardCapilarArcillaTitle": "Hair Ritual & Botanical Application",
        "gallery.cardCapilarArcillaDesc": "Gentle brush application of purifying clay and botanical masks tailored to your hair's needs.",
        "gallery.cardCapilarVaporTitle": "Therapeutic Steam Dome",
        "gallery.cardCapilarVaporDesc": "Hydrating steam mist to open the cuticle and boost nutrient absorption into the hair fiber.",
        "gallery.cardFacialActivoTitle": "Concentrated Active Serum",
        "gallery.cardFacialActivoDesc": "Personalized application of concentrated serums following an in-cabin skin assessment.",
        "gallery.cardFacialMascTitle": "Geloid Mask & Neck Massage",
        "gallery.cardFacialMascDesc": "Refreshing occlusive mask paired with a deeply relaxing neck, chest, and shoulder massage.",
        "gallery.clickToZoom": "Click photo to enlarge",
        "gallery.tapToFlip": "Tap to flip ↺",

        "gallery.ctaSubtitle": "Would you like to experience it?",
        "gallery.ctaTitle": "Book your moment of relaxation",
        "gallery.ctaDesc": "We look forward to welcoming you at our center in L'Eliana (Valencia) to provide tailored and 100% personalized care.",
        "gallery.ctaBtn": "Book Appointment Now"
    }
};

class I18nManager {
    constructor() {
        this.currentLang = localStorage.getItem('preferred_lang') || 'es';
        if (!['es', 'va', 'en'].includes(this.currentLang)) {
            this.currentLang = 'es';
        }
    }

    init() {
        this.setLanguage(this.currentLang, false);
        this.bindEvents();
    }

    get(key, lang = this.currentLang, params = {}) {
        let translation = translations[lang]?.[key] || translations['es']?.[key];
        if (!translation) return null;
        if (params && typeof params === 'object') {
            Object.keys(params).forEach(k => {
                translation = translation.replace(new RegExp(`\\{${k}\\}`, 'g'), params[k]);
            });
        }
        return translation;
    }

    setLanguage(lang, save = true) {
        if (!translations[lang]) return;
        this.currentLang = lang;
        if (save) {
            localStorage.setItem('preferred_lang', lang);
        }

        // Update html lang tag
        const langMap = { es: 'es', va: 'ca', en: 'en' };
        document.documentElement.lang = langMap[lang] || 'es';

        // Update elements with data-i18n attribute
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            const translation = this.get(key, lang);
            if (translation) {
                if (translation.includes('<') && translation.includes('>')) {
                    el.innerHTML = translation;
                } else {
                    el.textContent = translation;
                }
            }
        });

        // Update placeholder attributes
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            const translation = this.get(key, lang);
            if (translation) {
                el.setAttribute('placeholder', translation);
            }
        });

        // Update title attributes
        document.querySelectorAll('[data-i18n-title]').forEach(el => {
            const key = el.getAttribute('data-i18n-title');
            const translation = this.get(key, lang);
            if (translation) {
                el.setAttribute('title', translation);
            }
        });

        // Update aria-label attributes
        document.querySelectorAll('[data-i18n-aria]').forEach(el => {
            const key = el.getAttribute('data-i18n-aria');
            const translation = this.get(key, lang);
            if (translation) {
                el.setAttribute('aria-label', translation);
            }
        });

        // Update UI controls
        this.updateUIControls();

        // Dispatch custom event if other modules need to react to language change
        window.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang } }));
    }

    updateUIControls() {
        const langLabel = document.getElementById('currentLangLabel');
        if (langLabel) {
            langLabel.textContent = this.currentLang.toUpperCase();
        }

        // Header options
        document.querySelectorAll('.lang-option-btn').forEach(btn => {
            if (btn.getAttribute('data-lang') === this.currentLang) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // Footer buttons
        document.querySelectorAll('.footer-lang-btn').forEach(btn => {
            if (btn.getAttribute('data-lang') === this.currentLang) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }

    bindEvents() {
        // Dropdown toggle
        const toggleBtn = document.getElementById('langToggleBtn');
        const dropdownMenu = document.getElementById('langDropdownMenu');

        if (toggleBtn && dropdownMenu) {
            toggleBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const isOpen = dropdownMenu.classList.contains('show');
                if (isOpen) {
                    dropdownMenu.classList.remove('show');
                    toggleBtn.setAttribute('aria-expanded', 'false');
                } else {
                    dropdownMenu.classList.add('show');
                    toggleBtn.setAttribute('aria-expanded', 'true');
                }
            });

            document.addEventListener('click', (e) => {
                if (!toggleBtn.contains(e.target) && !dropdownMenu.contains(e.target)) {
                    dropdownMenu.classList.remove('show');
                    toggleBtn.setAttribute('aria-expanded', 'false');
                }
            });
        }

        // Header and Footer option buttons
        document.addEventListener('click', (e) => {
            const langBtn = e.target.closest('[data-lang]');
            if (langBtn) {
                const lang = langBtn.getAttribute('data-lang');
                if (lang) {
                    this.setLanguage(lang);
                    if (dropdownMenu) {
                        dropdownMenu.classList.remove('show');
                    }
                }
            }
        });
    }
}

window.i18n = new I18nManager();

import {
  BAY_AREA_211_URL,
  IRS_GET_TRANSCRIPT_URL,
  SCCHA_RESIDENT_TENANT_PORTAL_URL,
  SCCHA_TENANT_PORTAL_URL,
} from '../data/housingData';
import { TranslationBundle } from './types';

export const ES_TRANSLATIONS: TranslationBundle = {
  languageName: 'Español',
  switcher: {
    label: 'Idioma',
    groupAriaLabel: 'Seleccionar idioma',
  },
  nav: {
    guide: 'Guía',
    scamShield: 'Escudo',
    simulator: 'Simulador',
    advocate: 'Defensoría',
    materials: 'Materiales',
    voice: 'Voz',
    stopVoice: 'Detener voz',
    privacy: 'Privacidad y seguridad',
    sharedDevice: 'Equipo compartido',
    syncedPrivacy: 'Sincronizado · Privacidad',
    primaryNavAria: 'Navegación principal',
  },
  notices: {
    dismiss: 'Cerrar',
    voiceUnsupported: 'La lectura por voz no es compatible con este navegador.',
    voiceUnavailable: 'No se pudo iniciar la lectura por voz en este dispositivo.',
  },
  guide: {
    eyebrow: 'Guía comunitaria independiente · Rutas de WeHOPE, HomeFirst y SCCHA',
    heroTitle: 'Su camino de una estadía temporal a un hogar permanente',
    heroIntroPrefix:
      'Guía comunitaria independiente sobre rutas de vivienda con WeHOPE (We Help Other People Excel), SCCHA y ',
    heroIntroAnd: '',
    heroIntroSuffix:
      'Los refugios temporales y estacionamientos seguros le dan estabilidad; siga estos 4 pasos para preparar sus documentos, inscribirse en SCCHA RentCafé (HCV y PBV) y revisar derivaciones de agencias asociadas para Vales de Propósito Especial (Mainstream, HUD-VASH y FUP/FYI).',
    stepsCompleteOf: 'pasos completados',
    resetProgress: 'Reiniciar progreso',
    progressAria: 'Progreso de preparación para vivienda',
    privacySafeNotice:
      'Privacidad segura: Nunca escriba nombres reales, números de Seguro Social ni identificaciones HMIS aquí. Su progreso se guarda solo en este dispositivo.',
    heroImageAlt:
      'Edificio de apartamentos con patio soleado en el norte de California, porche de madera y olivos',
    heroImageCaption:
      'Una vivienda permanente y estable comienza con Entrada Coordinada y una solicitud activa en SCCHA RentCafé.',
    sectionTitle: 'Guía de 4 pasos para la lista de vivienda',
    tapAnyStep: 'Toque cualquier paso para ver los subpasos',
    stepBadgePrefix: 'PASO 0',
    subStepsLabel: 'Subpasos',
    completeLabel: 'Completo',
    openStep: 'Abrir paso',
    completedBtn: 'Completado',
    markCompleteBtn: 'Marcar completo',
    mythsTitle: 'Mitos vs. Realidad sobre la vivienda',
    mythsSubtitle:
      'Conozca cómo funcionan realmente las listas de vivienda en los condados de Santa Clara y San Mateo.',
    mythPrefix: 'Mito:',
    realityPrefix: 'Realidad:',
    quickJumpTitle: 'Acceso rápido a herramientas',
    quickJumpSubtitle:
      'Abra los talleres para residentes y coordinadores, exporte su resumen en PDF o practique el portal.',
    quickJumpNavigator: 'Talleres y Navegador de Vivienda',
    quickJumpExport: 'Exportar resumen de preparación / PDF',
    quickJumpSimulator: 'Practicar en el simulador RentCafé',
    quickJumpScamShield: 'Verificación rápida Escudo Antifraude',
    exportSummaryBtn: 'Exportar PDF / Imprimir',
    steps: [
      {
        id: 1,
        title: 'Paso 1: Reúna sus documentos principales',
        time: '15–30 min',
        summary:
          'Reúna su identificación con foto, verificación del Seguro Social y comprobantes de ingresos o beneficios.',
        details: [
          'Identificación oficial con foto (ID de California o licencia de conducir). ¿No la tiene? Pida a su gestor de casos un formulario del DMV para ID sin tarifa (DL 933).',
          'Tarjeta del Seguro Social o carta oficial de beneficios de la SSA.',
          'Comprobante de ingresos (carta de SSI/SSDI, talones de pago, GA/CalWORKs o declaración jurada de cero ingresos).',
        ],
      },
      {
        id: 2,
        title: 'Paso 2: Active todas las opciones en RentCafé',
        time: '20 min',
        summary:
          'Solicite en SCCHA RentCafé (HCV y PBV) y consulte sobre derivaciones de agencias para vales especiales.',
        details: [
          'No se limite a la casilla estándar de Sección 8 (HCV): seleccione también Vales Basados en Proyectos (PBV) y las Preferencias Locales del Condado de Santa Clara.',
          'Los Vales de Propósito Especial (Mainstream por discapacidad, HUD-VASH vía el VA para veteranos y FUP/FYI vía DFCS para jóvenes 18–24) requieren derivación de una agencia socia, no son casillas públicas abiertas en RentCafé.',
        ],
      },
      {
        id: 3,
        title: 'Paso 3: Renueve cada 6 meses',
        time: '5 min',
        summary:
          'Entre a su portal de vivienda y actualice su información de contacto cada 6 meses para mantener activa su solicitud.',
        details: [
          'Si cambia su número de teléfono o su refugio, actualice su perfil de inmediato para no perder una carta de selección.',
          'Use un correo electrónico personal permanente en lugar de un correo temporal del sitio.',
        ],
      },
      {
        id: 4,
        title: 'Paso 4: Contrato de alquiler y depósito de seguridad',
        time: '1–2 semanas',
        summary:
          'Cuando reciba una asignación de vivienda, combine su vale con ayuda para el depósito de seguridad.',
        details: [
          'Mientras WeHOPE brinda alojamiento temporal y orientación, socios como HomeFirst ayudan específicamente con el depósito de seguridad cuando ya tiene una unidad asignada.',
          'Lleve su carta de selección a su gestor de casos de inmediato para iniciar la solicitud del depósito.',
        ],
      },
    ],
    myths: [
      {
        myth: '“Estar en un refugio o estacionamiento seguro me pone automáticamente en fila para un apartamento.”',
        reality:
          'El alojamiento temporal le da estabilidad, pero solo entra al grupo de vivienda permanente cuando completa Entrada Coordinada y se inscribe en SCCHA RentCafé.',
      },
      {
        myth: '“Una sola agencia maneja el refugio, la renta mensual y el depósito de seguridad juntos.”',
        reality:
          'Cada socio tiene una función específica: WeHOPE brinda alojamiento temporal y orientación, SCCHA emite los vales mensuales y socios como HomeFirst cubren los depósitos de seguridad.',
      },
      {
        myth: '“Marcar una sola casilla en RentCafé me inscribe en todos los programas de vivienda.”',
        reality:
          'Debe inscribirse primero en HCV y luego agregar las listas PBV elegibles y la Preferencia Local en RentCafé; además, consulte con su gestor sobre derivaciones de socios para Vales de Propósito Especial (Mainstream, HUD-VASH vía VA, FUP/FYI vía DFCS).',
      },
    ],
    cesComparison: {
      eyebrow: 'Condado de Santa Clara · Comparación de sistemas de vivienda',
      title: 'Sistema de Entrada Coordinada (CES) vs. Vales de la Sección 8',
      intro:
        'El Sistema de Entrada Coordinada (CES) es una red local de derivación para personas sin hogar, mientras que la Sección 8 es un programa federal de subsidio de alquiler basado en bajos ingresos. En el condado de Santa Clara, cumplen propósitos distintos, usan métodos de selección diferentes y ofrecen distintos tipos de apoyo de vivienda.',
      tableTitle: 'Diferencias clave de un vistazo',
      colFeature: 'Característica',
      colCes: 'Sistema de Entrada Coordinada (CES)',
      colSection8: 'Vales de la Sección 8 (SCCHA)',
      rows: [
        {
          feature: 'Propósito principal',
          ces: 'Conecta a residentes sin hogar con viviendas de apoyo y refugios',
          section8: 'Ayuda a hogares de bajos ingresos a pagar alquileres en el mercado privado',
        },
        {
          feature: 'Agencia administradora',
          ces: 'Oficina de Vivienda de Apoyo del Condado de Santa Clara (Santa Clara County Office of Supportive Housing)',
          section8: 'Autoridad de Vivienda del Condado de Santa Clara — Santa Clara County Housing Authority (SCCHA)',
        },
        {
          feature: 'Elegibilidad',
          ces: 'Debe encontrarse sin hogar o huyendo de violencia doméstica',
          section8: 'Debe cumplir con los límites de bajos ingresos (no se requiere estar sin hogar)',
        },
        {
          feature: 'Método de selección',
          ces: 'Puntaje de vulnerabilidad (se prioriza primero la mayor necesidad)',
          section8: 'Lotería al azar a partir de listas de interés en línea',
        },
        {
          feature: 'Servicios de apoyo',
          ces: 'Incluidos (a menudo combina la vivienda con gestión de casos)',
          section8: 'No incluidos (brinda únicamente asistencia para el pago de alquiler)',
          cesStatus: 'included',
          section8Status: 'not-included',
        },
      ],
      howItWorksTitle: 'Cómo funciona cada sistema',
      howItWorks: [
        {
          title: 'Sistema de Entrada Coordinada (CES)',
          body: 'CES funciona como una puerta de entrada central para los servicios para personas sin hogar en el condado de Santa Clara. Después de completar una evaluación de vulnerabilidad (VI-SPDAT) en un punto de acceso local, su nombre pasa a la Cola Comunitaria (Community Queue). Cuando se abre un espacio en un edificio de Vivienda Permanente de Apoyo, un programa de Realojamiento Rápido o un refugio, el sistema conecta a la persona con el puntaje de vulnerabilidad más alto y la elegibilidad específica adecuada.',
        },
        {
          title: 'Vales de la Sección 8',
          body: 'Llamados oficialmente Vales de Elección de Vivienda (HCV) o Vales Basados en Proyectos (PBV), la Sección 8 es un subsidio financiero a largo plazo en el que usted suele pagar aproximadamente el 30% de sus ingresos mensuales ajustados para el alquiler (sujeto a los estándares de pago, la renta mínima y si la renta de la unidad supera el estándar de pago de SCCHA). No es necesario estar sin hogar para calificar. Debido a la alta demanda, SCCHA selecciona a los solicitantes de listas públicas por lotería al azar desde su Portal de Solicitantes.',
        },
        {
          title: 'Cómo se complementan',
          body: 'A veces, una unidad de vivienda de apoyo asignada mediante CES está financiada por un vale especial de SCCHA (como un vale Mainstream o VASH). En esos casos, CES gestiona la derivación según su necesidad y SCCHA interviene después para tramitar la documentación del vale, lo que significa que no tiene que ganar la lotería general de la Sección 8 para recibirlo.',
        },
      ],
    },
    zeroIncomeGuide: {
      eyebrow: 'Ayuda de documentos del Paso 1 · Comprobante de $0 ingresos',
      title: 'Comprobante de Cero Ingresos: Guía oficial y opciones locales gratuitas',
      intro:
        'Si actualmente no tiene salarios, beneficios ni ingresos regulares, las autoridades de vivienda o propietarios pueden pedirle un comprobante escrito de $0 ingresos. Elija una de las opciones gratuitas oficiales o locales a continuación; nunca necesita pagar por un formulario.',
      guidanceTitle: 'Guía importante de privacidad y documentación',
      guidancePoints: [
        'Pida primero el formulario gratuito oficial: SCCHA, la Autoridad de Vivienda de San Mateo y la mayoría de los apartamentos ofrecen su propio formulario gratuito de Declaración o Certificación de Cero Ingresos y suelen preferirlo.',
        'Nunca pague por formularios ni listas de espera: Las declaraciones oficiales de vivienda, cartas de gestores de casos y comprobantes de beneficios son 100% gratuitos.',
        'Proteja su privacidad y espere para firmar: Nunca ingrese su número de Seguro Social (SSN) en sitios externos no verificados. Si la oficina pide notarización, espere a firmar frente a un Notario Público.',
      ],
      alternatesTitle: 'Opciones gratuitas para comprobar $0 ingresos',
      alternatesSubtitle:
        'Comience con la opción gratuita que corresponda a quien solicita su verificación de ingresos.',
      alternates: [
        {
          id: 'agency-form',
          costLabel: 'Gratis · Pregunte primero',
          title: 'Formulario oficial de Cero Ingresos de la Autoridad o Propietario',
          bestFor: 'Ideal para SCCHA Sección 8, PBV o solicitudes de apartamentos',
          description:
            'Pida el formulario oficial de Declaración o Certificación de Cero Ingresos de la autoridad de vivienda o del administrador. Es 100% gratuito y ya cumple con sus requisitos.',
          actionLabel: 'Llamar a SCCHA (408) 275-8770',
          actionHref: 'tel:4082758770',
          isExternal: false,
        },
        {
          id: 'benefits-printout',
          costLabel: 'Gratis · Portal oficial',
          title: 'Comprobante de estado en BenefitsCal o Seguro Social (SSA)',
          bestFor: 'Ideal cuando una agencia pide prueba de que no recibe beneficios en efectivo',
          description:
            'Descargue gratis su resumen actual o carta de verificación desde BenefitsCal o su cuenta de SSA mostrando $0 beneficios activos o solo apoyos no salariales.',
          actionLabel: 'Visitar BenefitsCal.com',
          actionHref: 'https://benefitscal.com/',
          isExternal: true,
        },
        {
          id: 'legal-aid',
          costLabel: 'Gratis · Asesoría legal',
          title: 'Ayuda legal gratuita para declaraciones juradas de ingresos',
          bestFor: 'Ideal si un propietario o tribunal exige una declaración notarizada formal',
          description:
            'Law Foundation of Silicon Valley y Bay Area Legal Aid ofrecen orientación gratuita de vivienda y pueden revisar su declaración jurada de cero ingresos de forma segura.',
          actionLabel: 'Llamar a Law Foundation (408) 280-2424',
          actionHref: 'tel:4082802424',
          isExternal: false,
        },
      ],
    },
    scchaZeroIncomeGuide: {
      eyebrow: 'Lista de verificación de SCCHA · Carta del IRS y Cero Ingresos',
      title: 'Guía de verificación de cero ingresos de SCCHA',
      subtitle:
        'Siga estos pasos al presentar una Carta de Verificación de No Declaración del IRS ante la Autoridad de Vivienda del Condado de Santa Clara (SCCHA).',
      eivNoteLabel: 'Nota importante',
      eivNoteBody:
        'SCCHA verifica su expediente con el sistema Enterprise Income Verification (EIV) de HUD. Una carta de no declaración confirma que no presentó impuestos, pero cualquier salario W-2, desempleo o beneficio del Seguro Social en EIV debe seguir reportándose.',
      completedOfLabel: 'pasos completos',
      resetLabel: 'Reiniciar lista',
      allCompleteLabel: 'Los 4 pasos de verificación de cero ingresos de SCCHA están marcados.',
      mainPhoneLabel: 'SCCHA Principal',
      portalHotlineLabel: 'Línea del Portal de Inquilinos',
      steps: [
        {
          id: 'irs-letter',
          title: '1. Obtenga su Carta de Verificación de No Declaración del IRS',
          details:
            'Inicie sesión en su Cuenta Individual en Línea del IRS (vía ID.me) para descargar el PDF de inmediato, o envíe por correo/fax el Formulario IRS 4506-T con la Casilla 7 marcada y 12/31/AAAA en la Línea 9 (~10 días hábiles de procesamiento del IRS más tiempo de correo; las cartas del año fiscal actual suelen estar disponibles después del 15 de junio).',
          linkText: 'Portal Get Transcript del IRS',
          linkUrl: IRS_GET_TRANSCRIPT_URL,
          linkDomain: 'www.irs.gov',
        },
        {
          id: 'zero-income-form',
          title: '2. Complete los formularios de Cero Ingresos de SCCHA',
          details:
            'Llene y firme la Certificación de Cero Ingresos en su paquete de SCCHA. Cada adulto (18+) con $0 ingresos debe llenar su propia declaración y obtener su propia carta del IRS.',
        },
        {
          id: 'submit-packet',
          title: '3. Envíe todos los documentos antes de la fecha límite',
          details:
            'Suba su PDF del IRS y los formularios firmados de SCCHA juntos mediante el Portal de Inquilinos de SCCHA (o Portal de Solicitantes), o entréguelos a su Especialista de Vivienda.',
          linkText: 'Portal de Inquilinos de SCCHA',
          linkUrl: SCCHA_TENANT_PORTAL_URL,
          linkDomain: 'portal.scchousingauthority.org',
        },
        {
          id: 'confirm-receipt',
          title: '4. Guarde el comprobante y confirme la recepción',
          details:
            'Guarde su confirmación de carga del portal y dé seguimiento con su Especialista de Vivienda o llame a SCCHA al (408) 275-8770 (Línea del Portal de Inquilinos: (888) 827-7090).',
        },
      ],
    },
    participantZeroIncomeGuide: {
      eyebrow: 'Participantes actuales de Sección 8 en SCCHA · Derechos y pasos con $0 ingresos',
      title: '¿Ya tiene un vale de Sección 8 y no tiene ingresos ($0)?',
      reassuranceTitle: 'No tener ingresos NO lo descalifica',
      reassuranceBody:
        'No tener ingresos no lo descalifica automáticamente de la asistencia de vivienda Sección 8 ni hace que pierda su vale—solo cambia cómo se calcula su parte de la renta y qué formularios debe presentar.',
      intro:
        'Si ya es participante con la Autoridad de Vivienda del Condado de Santa Clara (SCCHA), esto es lo que puede hacer:',
      lobbyNoticeLabel: 'Aviso de cierre de recepción de SCCHA',
      lobbyNoticeBody:
        'La recepción (lobby) de SCCHA estará cerrada el viernes 18 de diciembre de 2026 y el lunes 21 de diciembre de 2026. Puede enviar cambios por el Portal de Inquilinos o llamar al (408) 275-8770.',
      actions: [
        {
          id: 'report-income-change',
          number: '01',
          title: '1. Reporte el cambio de ingresos de inmediato',
          summary:
            'Inicie sesión en el Portal de Inquilinos para reportar un cambio de ingresos de inmediato. Si pierde su empleo, deja de recibir beneficios o tiene cero ingresos, SCCHA puede recalcular su parte de la renta para que no quede pagando un monto que ya no puede cubrir.',
          linkText: 'Abrir Portal de Inquilinos de SCCHA',
          linkUrl: SCCHA_RESIDENT_TENANT_PORTAL_URL,
          linkDomain: 'portal-scchousingauthority.securecafe.com',
        },
        {
          id: 'zero-income-certification',
          number: '02',
          title: '2. Certificación de Cero Ingresos y Renta Mínima',
          summary:
            'Las autoridades de vivienda solicitan revisiones periódicas de cero ingresos y ofrecen alivio por dificultades económicas si no puede cubrir la renta mínima.',
          bullets: [
            {
              label: 'Formulario de cero ingresos',
              text: 'Las autoridades de vivienda suelen pedir a los hogares con $0 ingresos que completen una breve "Certificación de Cero Ingresos" o cuestionario cada pocos meses explicando cómo cubren sus necesidades básicas (como alimentos, artículos de higiene o servicios públicos)—por ejemplo, mediante CalFresh, ayuda familiar o programas comunitarios.',
            },
            {
              label: 'Renta mínima y exención por dificultad económica',
              text: 'Muchos programas de Sección 8 tienen una renta mínima pequeña (generalmente entre $0 y $50 al mes). Si realmente no tiene ingresos y no puede pagar ni siquiera la renta mínima, puede solicitar una exención por dificultad económica (financial hardship exemption) para suspenderla temporalmente.',
            },
          ],
        },
        {
          id: 'utility-allowances',
          number: '03',
          title: '3. Revise los subsidios de servicios públicos (Utility Allowances)',
          summary:
            'Si paga sus propios servicios públicos y tiene $0 ingresos, podría ser elegible para un cheque de reembolso de servicios (un pequeño pago mensual para ayudar a cubrir costos básicos de electricidad, gas o agua), según los términos de su vale y la tabla local de subsidios.',
        },
        {
          id: 'reasonable-accommodation',
          number: '04',
          title: '4. Solicite una Adaptación Razonable (si se relaciona con una discapacidad)',
          summary:
            'Si una discapacidad afecta su capacidad para trabajar, reunir documentos o cumplir plazos de reporte, también puede enviar una solicitud de adaptación razonable en el Portal de Inquilinos (por ejemplo, pedir más tiempo para completar un formulario de cero ingresos o permitir que un representante le ayude a tramitarlo).',
          linkText: 'Solicitar en el Portal de Inquilinos',
          linkUrl: SCCHA_RESIDENT_TENANT_PORTAL_URL,
          linkDomain: 'portal-scchousingauthority.securecafe.com',
        },
        {
          id: 'local-help-211',
          number: '05',
          title: '5. Ayuda local mientras no tiene ingresos',
          summary:
            'En el condado de Santa Clara, puede llamar al 211 (o visitar su sitio web) para conectarse con asistencia de emergencia para la renta, programas de alimentos (como CalFresh), descuentos en servicios públicos (como los programas CARE/REACH de PG&E) y ayuda en efectivo de Asistencia General (GA).',
          linkText: 'Visitar 211 Bay Area',
          linkUrl: BAY_AREA_211_URL,
          linkDomain: '211bayarea.org',
          phoneLabel: 'Llamar al 211 (Ayuda local 24/7)',
          phoneHref: 'tel:211',
        },
      ],
      specialistTitle: 'Envíe un mensaje a su Especialista de Vivienda o llame a SCCHA',
      specialistBody:
        'Si ya está en el programa de SCCHA, también puede enviar un mensaje directo a su Especialista de Vivienda en el Portal de Inquilinos o llamar a SCCHA al (408) 275-8770 para consultar sobre un ajuste por cero ingresos.',
      tenantPortalBtnLabel: 'Abrir Portal de Inquilinos',
      callScchaLabel: 'Llamar a SCCHA (408) 275-8770',
    },
  },
  stepDetail: {
    backToGuide: 'Volver a la guía de 4 pasos',
    jumpToStepAria: 'Ir al paso',
    stepTabPrefix: 'Paso',
    stepPrefix: 'PASO',
    ofWord: 'DE',
    completedBtn: 'Completado',
    markStepCompleteBtn: 'Marcar paso completo',
    subSectionsAria: 'Subsecciones del paso',
    actionTipHeading: 'Consejo práctico',
    previousBtn: 'Anterior',
    nextSubStepBtn: 'Siguiente subpaso',
    continueToStepPrefix: 'Continuar al paso',
    finishReturnBtn: 'Terminar y volver a la guía',
    subSteps: [
      {
        id: '1.1',
        stepId: 1,
        subLabel: 'Paso 1.1',
        title: 'Cuatro verdades clave sobre la lista de interés',
        readTime: 'Lectura de 3 min',
        summary:
          'Comprenda cómo funcionan realmente las listas de vivienda del condado de Santa Clara antes de llenar formularios.',
        bullets: [
          'Verdad 1 — El refugio temporal o estacionamiento seguro lo protege, pero NO lo incluye automáticamente en listas de vivienda permanente.',
          'Verdad 2 — SCCHA selecciona a los solicitantes de Sección 8 / HCV mediante una lotería informática aleatoria, no por orden de llegada.',
          'Verdad 3 — Marcar una sola casilla limita sus opciones; en RentCafé elija HCV primero, luego PBV y Preferencia Local, y pregunte a su gestor por derivaciones de socios para Vales de Propósito Especial (Mainstream, HUD-VASH vía VA, FUP/FYI vía DFCS).',
          'Verdad 4 — Cada agencia cumple un rol distinto: WeHOPE brinda alojamiento temporal y orientación, SCCHA otorga subsidios mensuales y socios como HomeFirst cubren depósitos de seguridad.',
        ],
        actionTip:
          'Anote su correo electrónico personal permanente y un número de contacto de respaldo antes de abrir cualquier portal.',
      },
      {
        id: '1.2',
        stepId: 1,
        subLabel: 'Paso 1.2',
        title: 'Lista de verificación de documentos básicos',
        readTime: 'Lectura de 4 min',
        summary:
          'Reúna su identificación con foto, verificación del Seguro Social y comprobante de ingresos o beneficios.',
        bullets: [
          'Identificación oficial con foto (ID de California o licencia). Si le falta, pida a su gestor de casos el formulario de ID sin tarifa del DMV (DL 933).',
          'Tarjeta del Seguro Social o carta oficial de verificación de beneficios de la SSA (guarde las copias impresas solo para el portal oficial).',
          'Comprobante de ingresos anuales brutos antes de impuestos (carta SSI/SSDI, talones de pago, GA/CalWORKs o declaración de cero ingresos).',
        ],
        actionTip:
          'Nunca suba ni escriba números de Seguro Social o fechas de nacimiento en herramientas no oficiales; guárdelos estrictamente para portal.scchousingauthority.org.',
      },
      {
        id: '2.1',
        stepId: 2,
        subLabel: 'Paso 2.1',
        title: 'Crear cuenta en RentCafé y regla de "Sin código de registro"',
        readTime: 'Lectura de 3 min',
        summary:
          'Cree su cuenta oficial de solicitante de SCCHA de forma segura en portal.scchousingauthority.org.',
        bullets: [
          'Cuando el sistema pida una carta o código de registro, seleccione "I do NOT have a registration code" (No tengo un código de registro) para crear un nuevo perfil.',
          'Elija su idioma preferido (inglés, español o vietnamita) e ingrese un correo electrónico personal que revise con frecuencia.',
        ],
        actionTip:
          'Guarde su usuario y contraseña de RentCafé en papel o en un gestor seguro; nunca los comparta por mensaje de texto.',
      },
      {
        id: '2.2',
        stepId: 2,
        subLabel: 'Paso 2.2',
        title: 'Active todos los vales elegibles (¡HCV primero!)',
        readTime: 'Lectura de 4 min',
        summary:
          'Inscríbase primero en el Vale de Elección de Vivienda (HCV) y luego agregue PBV y programas específicos.',
        bullets: [
          'Inscríbase PRIMERO en la lista de interés de Vale de Elección de Vivienda (HCV / Sección 8) antes de elegir listas de propiedades PBV.',
          'Consulte además con su gestor de casos sobre Vales de Propósito Especial por derivación de socios: Mainstream (18–61 años con discapacidad), HUD-VASH (veteranos vía el VA) y FUP/FYI (jóvenes de acogida 18–24 vía DFCS).',
          'Indique cualquier discapacidad o necesidad de adaptación razonable (primer piso, accesibilidad auditiva/visual o asistente residente) durante el registro.',
        ],
        actionTip:
          'Las unidades PBV pertenecen a complejos de apoyo específicos y con frecuencia avanzan más rápido que el HCV general.',
      },
      {
        id: '3.1',
        stepId: 3,
        subLabel: 'Paso 3.1',
        title: 'Hábito de renovación activa cada 6 a 12 meses',
        readTime: 'Lectura de 2 min',
        summary:
          'Mantenga activo su perfil de RentCafé para no quedar fuera de las listas de interés.',
        bullets: [
          'Inicie sesión en su portal SCCHA RentCafé cada 6 a 12 meses para confirmar que sigue interesado.',
          'Configure una alarma recurrente cada 180 días o pida a su gestor de casos que agregue un recordatorio de seguimiento en HMIS.',
        ],
        actionTip:
          'Los perfiles inactivos corren riesgo de ser retirados de la lotería aunque su situación de vivienda no haya cambiado.',
      },
      {
        id: '3.2',
        stepId: 3,
        subLabel: 'Paso 3.2',
        title: 'Regla de 15 días hábiles y cambios de contacto',
        readTime: 'Lectura de 2 min',
        summary:
          'Reporte de inmediato cualquier cambio de teléfono, correo, dirección postal o ingresos del hogar.',
        bullets: [
          'Actualice su correo electrónico, teléfono o dirección postal del refugio en RentCafé apenas cambien.',
          'Una vez que tenga contrato con un vale activo, SCCHA exige reportar cambios del hogar o ingresos por escrito en el Portal del Inquilino dentro de 15 días hábiles.',
        ],
        actionTip:
          'Las cartas o correos de selección no entregados son una de las causas más comunes de perder una asignación de vivienda.',
      },
      {
        id: '4.1',
        stepId: 4,
        subLabel: 'Paso 4.1',
        title: 'Asignación de unidad y carpeta para el propietario',
        readTime: 'Lectura de 3 min',
        summary: 'Actúe rápido cuando llegue su carta de vale o asignación de unidad.',
        bullets: [
          'Lleve su carta oficial de orientación del vale o asignación de unidad a su gestor de casos de WeHOPE de inmediato.',
          'Confirme la dirección de la unidad, la fecha de mudanza, la parte mensual del inquilino y los documentos W-9 / razonabilidad de renta del propietario.',
        ],
        actionTip:
          'Tener su identificación y comprobantes de ingresos ya organizados ahorra varios días en la firma del contrato.',
      },
      {
        id: '4.2',
        stepId: 4,
        subLabel: 'Paso 4.2',
        title: 'Socios de asistencia para el depósito de seguridad',
        readTime: 'Lectura de 3 min',
        summary:
          'Combine su vale mensual con asistencia para el depósito de seguridad de mudanza.',
        bullets: [
          'Mientras WeHOPE ofrece alojamiento temporal y orientación y SCCHA paga el subsidio mensual, socios como HomeFirst cubren los depósitos de seguridad.',
          'Presente su solicitud de asistencia para depósito en cuanto su paquete del propietario y carta de asignación estén verificados.',
        ],
        actionTip:
          'Nunca firme un plan de pago de depósito con un tercero no verificado; verifique siempre los pagos directamente con la agencia de vivienda o el propietario.',
      },
    ],
  },
  scamShield: {
    eyebrow: 'Escudo Antifraude · Garantía oficial de gratuidad',
    heroTitle: 'Proteja su búsqueda de vivienda',
    heroBodyPrefix:
      'Los servicios de WeHOPE, las evaluaciones de Entrada Coordinada y las listas de interés de SCCHA RentCafé son',
    freeHighlight: '100% GRATUITOS',
    heroBodySuffix:
      'Cualquier persona que pida dinero o contraseñas para adelantarlo en una lista está cometiendo una estafa.',
    checklistTitle: 'Lista oficial de verificación de SCCHA',
    checklistSubtitle:
      'Confirme cada punto antes de ingresar datos personales o abrir un enlace de vivienda.',
    ofWord: 'de',
    quickCheckTitle: 'Revisión rápida de mensajes y enlaces',
    quickCheckSubtitle:
      '¿Recibió un mensaje de texto, correo o enlace sobre vivienda? Marque las señales de alerta abajo.',
    flagAskedMoney:
      'Pidió dinero, tarjetas de regalo, Zelle/Venmo o una tarifa para entrar a la lista',
    flagAskedSsnPassword:
      'Pidió enviar por texto o mensaje directo su SSN, fecha de nacimiento o contraseña de RentCafé',
    flagUnverifiedDomain: 'El enlace NO termina en scchousingauthority.org',
    redFlagsTitle: 'Señales de alerta frecuentes en estafas de RentCafé',
    redFlagRuleSuffix: 'REGLA DE ALERTA',
    verifyTitle: '¿No está seguro si un mensaje o enlace del portal es real?',
    verifyBody:
      'Llame a una oficina verificada de WeHOPE o consulte el Directorio de Defensoría antes de compartir documentos.',
    openAdvocateBtn: 'Abrir directorio de defensoría',
    checklist: [
      'Verificación de dominio: Los enlaces oficiales de SCCHA terminan en scchousingauthority.org (nunca en .com ni enlaces acortados).',
      'Cero tarifas: Nadie puede cobrar tarifas de solicitud, gestión, tarjetas de regalo ni depósitos por Zelle o Venmo.',
      'Canal seguro: Los números de Seguro Social y fechas de nacimiento se ingresan SOLO dentro de portal.scchousingauthority.org, nunca por mensaje de texto ni correo.',
      'Confirmación con gestor: Cualquier mensaje urgente diciendo que ganó una unidad debe verificarse llamando a SCCHA al (408) 275-8770 o a su oficina de WeHOPE.',
    ],
    rules: [
      {
        id: 1,
        title: 'Nunca pague tarifas de solicitud o lista de espera',
        body: 'Nadie puede cobrarle efectivo, tarjetas de regalo, transferencias ni pagos por Venmo o Zelle para entrar o subir en una lista de vivienda.',
        actionNote:
          'La orientación oficial de WeHOPE, Entrada Coordinada y las listas de SCCHA RentCafé son siempre 100% gratuitas.',
      },
      {
        id: 2,
        title: 'Proteja su SSN y sus contraseñas del portal',
        body: 'Nunca envíe por mensaje de texto su número de Seguro Social, cartas de beneficios ni contraseña de RentCafé a números desconocidos o redes sociales.',
        actionNote:
          'Comparta documentos de verificación solo en persona o mediante canales verificados de WeHOPE o su gestor del condado.',
      },
      {
        id: 3,
        title: 'Verifique los portales oficiales de la autoridad de vivienda',
        body: 'Existen sitios falsos que imitan portales del condado para robar datos personales o cobrar cargos falsos.',
        actionNote:
          'Inicie sesión únicamente mediante enlaces oficiales de la autoridad de vivienda proporcionados por su gestor de casos.',
      },
    ],
    verdicts: {
      safe: {
        headline: 'No se han marcado señales de alerta aún',
        guidance:
          'Siga revisando cada punto de la Lista Oficial de Verificación a la izquierda antes de ingresar datos personales o abrir un enlace desconocido.',
      },
      caution: {
        headline: 'Verifique el sitio web antes de iniciar sesión',
        guidance:
          'Los portales oficiales de Santa Clara County Housing Authority terminan en scchousingauthority.org. Confirme la dirección con un gestor de WeHOPE antes de ingresar su correo o datos.',
      },
      danger: {
        headline: 'Alto riesgo de estafa — No pague ni comparta datos',
        guidance:
          'La orientación oficial de WeHOPE, Entrada Coordinada y las listas de SCCHA RentCafé nunca cobran tarifas ni piden SSN o contraseñas por texto o mensaje directo. Deje de responder y llame directamente a WeHOPE o a SCCHA al (408) 275-8770.',
      },
    },
  },
  simulator: {
    eyebrow: 'Simulador de práctica · Modo seguro',
    title: 'Simulador del portal SCCHA RentCafé',
    description:
      'Practique las opciones exactas de inscripción en RentCafé con un perfil de muestra antes de visitar el portal oficial. Nada de lo que seleccione aquí se envía ni guarda en una lista real.',
    coachTipsOn: 'Consejos: ACTIVADOS',
    coachTipsOff: 'Consejos: DESACTIVADOS',
    screenTabPrefix: 'Pantalla',
    screensAria: 'Pantallas del simulador',
    screenLabel: 'Pantalla',
    ofWord: 'de',
    samplePersona: 'Perfil de ejemplo',
    practiceHeading: 'Practique seleccionando todos los vales elegibles',
    selectedCountSuffix: 'seleccionados',
    coachTipPrefix: 'Consejo del guía:',
    prevBtn: 'Pantalla anterior',
    nextBtn: 'Guardar y siguiente',
    restartBtn: 'Reiniciar recorrido',
    readyTitle: '¿Listo para el portal real de SCCHA?',
    readyBodyPrefix: 'Verifique siempre que la dirección termine en',
    readyBodySuffix: 'y elija “I do NOT have a registration code” al crear una cuenta nueva.',
    screens: [
      {
        step: 1,
        title: 'Configuración de cuenta y contacto',
        fieldLabel: 'Correo principal y teléfono de respaldo',
        sampleValue: 'applicant@example.com | (408) 555-0194',
        coachTip:
          'Use siempre un correo personal que pueda mantener a largo plazo —nunca un correo temporal de refugio— y agregue al gestor de WeHOPE como contacto alterno.',
      },
      {
        step: 2,
        title: 'Preferencia local y de residencia',
        fieldLabel: 'Preferencia de vivir o trabajar en el condado de Santa Clara',
        sampleValue: 'Marcado: Vive o trabaja actualmente en el condado de Santa Clara',
        coachTip:
          'Muchas personas pasan por alto esta casilla. Elegir la Preferencia Local mejora significativamente su prioridad en las listas de SCCHA.',
      },
      {
        step: 3,
        title: 'Listas de interés de vales y derivaciones especiales',
        fieldLabel: 'Listas de RentCafé y rutas por derivación (practique marcando las aplicables)',
        sampleValue: 'Vale de Elección de Vivienda (HCV) + Vales Basados en Proyectos (PBV)',
        coachTip:
          'En RentCafé elija HCV primero y luego las listas PBV elegibles (suelen avanzar más rápido). Los Vales de Propósito Especial (Mainstream, HUD-VASH vía VA, FUP/FYI vía DFCS) requieren derivación de una agencia socia.',
        practiceOptions: [
          'Vale de Elección de Vivienda (HCV / Sección 8 — lista RentCafé)',
          'Vales Basados en Proyectos (PBV — lista RentCafé)',
          'Vales Mainstream (18–61 con discapacidad — derivación de socios)',
          'HUD-VASH (Veteranos — derivación del VA)',
          'FUP / FYI (Jóvenes de acogida 18–24 — derivación de DFCS)',
        ],
      },
      {
        step: 4,
        title: 'Confirmación de renovación activa cada 6 meses',
        fieldLabel: 'Acuerdo para mantener activa la solicitud',
        sampleValue: 'Confirmado: Recordatorio en calendario cada 180 días para entrar al portal',
        coachTip:
          'Ponga una alarma en su teléfono o nota en HMIS para dentro de 5 meses para iniciar sesión antes de que venza el perfil.',
      },
    ],
  },
  materials: {
    eyebrow: 'Materiales de vivienda y listas imprimibles',
    title: 'Lista de 20 pasos de RentCafé y tablas de referencia',
    subtitle:
      'Siga el orden exacto de solicitud, consulte los límites iniciales de Ingresos Muy Bajos (50% AMI) de SCCHA y comuníquese con contactos verificados del condado y WeHOPE.',
    printBtn: 'Imprimir guía',
    exportPdfBtn: 'Exportar resumen / PDF',
    checklistTitle: 'Orden completo de solicitud en 20 puntos',
    checklistSubtitle:
      'Marque cada punto en secuencia mientras prepara y envía sus solicitudes regionales de vivienda.',
    completeSuffix: 'completados',
    ofWord: 'de',
    portalStepsTitle: 'Secuencia de 6 pasos en SCCHA RentCafé',
    tipPrefix: 'Consejo:',
    incomeLimitsTitle: 'Límites de Ingresos Muy Bajos de SCCHA (50% AMI)',
    personWord: 'persona',
    peopleWord: 'personas',
    directContactsTitle: 'Contactos directos de SCCHA',
    applicantPortalLabel: 'Portal de solicitantes',
    officialWebsiteLabel: 'Sitio web oficial',
    wehopeEyebrow: 'WeHOPE · East Palo Alto y San José',
    wehopeTitle: 'Programas comunitarios de WeHOPE',
    wehopeIntro:
      'Comuníquese con un centro de ingreso de WeHOPE para refugio temporal, estacionamiento seguro, duchas móviles, capacitación laboral y orientación de vivienda.',
    wehopeWebsiteLabel: 'Sitio web oficial:',
    wehopeImgAlt: 'Escritorio de centro comunitario luminoso con carpetas organizadas de apoyo de vivienda',
    wehopeImgCaption:
      'Los gestores de casos trabajan junto a cada persona para preparar documentos y activar todas las listas de vivienda elegibles.',
    wehopeServicesTitle: 'Servicios regionales y líneas de apoyo',
  },
  advocate: {
    eyebrow: 'Apoyo de Coordinadores y Directorio · Condados de Santa Clara y San Mateo',
    title: 'Orientación de Vivienda y Apoyo de Coordinadores',
    subtitle:
      'Consulte los pasos de Entrada Coordinada, realice pre-evaluaciones SCCHA sin datos personales, configure su guía de selección en RentCafé o exporte su resumen.',
    exportSummaryBtn: 'Exportar resumen PDF',
    screenerTitle: 'Pre-evaluación SCCHA (Cero datos personales)',
    screenerSubtitle:
      'Estime la elegibilidad de ingresos antes de iniciar en portal.scchousingauthority.org.',
    copyPreIntake: 'Copiar resumen',
    summaryCopied: 'Resumen copiado',
    householdSizeLabel: 'Tamaño del hogar (1–14)',
    annualIncomeLabel: 'Ingreso anual bruto ($)',
    barrierLabel: 'Situación de referencia prioritaria',
    barrierOptions: {
      homeless: 'Actualmente sin vivienda / refugio / estacionamiento seguro',
      youth: 'Joven en transición (18–24 años)',
      dv: 'Huyendo de violencia doméstica',
      none: 'Solicitante con vivienda / bajos ingresos estándar',
    },
    checkOver18: 'El jefe de hogar tiene 18 años o más (o está legalmente emancipado)',
    checkLegalDocs:
      'El hogar está preparado para la verificación de ciudadanía / estatus migratorio elegible de HUD (24 CFR Parte 5)',
    checkLivedWorkedScc: 'Vivió o trabajó en el condado de Santa Clara en los últimos 5 años',
    prepChecklistTitle: 'Lista de preparación para su cita',
    readySuffix: 'listos',
    ofWord: 'de',
    tipsTitle: 'Consejos para la reunión con su gestor',
    directoryTitle: 'Directorio de defensoría de Santa Clara y San Mateo',
    directoryFilterAria: 'Filtrar directorio de defensoría',
    allCategory: 'Todos',
  },
  coordinatedEntryGuide: {
    eyebrow: 'Grupo regional de vivienda · Ruta para personas sin hogar o en crisis',
    title: 'Conéctese a Entrada Coordinada',
    time: '45 min',
    summary:
      'La vivienda permanente en los condados de Santa Clara y San Mateo comienza con una evaluación local de Entrada Coordinada.',
    details: [
      'Estar en un refugio o estacionamiento seguro lo protege hoy, pero no lo coloca automáticamente en una lista de vivienda permanente.',
      'Complete una evaluación de Entrada Coordinada (VI-SPDAT / HMIS) mediante WeHOPE o un punto de acceso del condado para entrar al sistema regional.',
    ],
    subSections: [
      {
        id: 'ce-assessment',
        label: 'Parte 01',
        title: 'Evaluación de Entrada Coordinada (VI-SPDAT / HMIS)',
        readTime: 'Lectura de 4 min',
        summary:
          'Ingrese al grupo regional de vivienda permanente de los condados de Santa Clara y San Mateo.',
        bullets: [
          'Pida a un gestor de casos de WeHOPE o a un punto de acceso del condado que complete o actualice su evaluación de Entrada Coordinada.',
          'Confirme que su teléfono de contacto, refugio actual y contacto de emergencia estén actualizados en HMIS.',
        ],
        actionTip:
          'Si está sin vivienda, huye de violencia doméstica o es joven en transición (18–24 años), solicite una referencia de Entrada Coordinada de inmediato.',
      },
      {
        id: 'live-work-preference',
        label: 'Parte 02',
        title: 'Reclamar la preferencia local de 5 años (Vivir/Trabajar)',
        readTime: 'Lectura de 2 min',
        summary:
          'Verifique historial de haber vivido o trabajado en el condado de Santa Clara para obtener prioridad.',
        bullets: [
          'Cualquier persona puede solicitar en SCCHA, pero los hogares que vivieron o trabajaron en el condado de Santa Clara en los últimos 5 años obtienen prioridad en la lotería local.',
          'Reúna comprobantes simples como cartas de refugio, correspondencia, talones de pago o registros escolares o médicos por si es seleccionado luego.',
        ],
        actionTip:
          'Marque la casilla de Preferencia Local de Vivir/Trabajar en el condado de Santa Clara durante su registro en RentCafé si alguien del hogar califica.',
      },
    ],
    actionTipHeading: 'Consejo práctico',
    directContactsHeading: 'Solicitar una evaluación de Entrada Coordinada',
    homefirstCeLabel: 'HomeFirst (Condado de Santa Clara)',
    wehopeEpaLabel: 'WeHOPE East Palo Alto',
    wehopeSjLabel: 'Oficina de Vivienda de Apoyo (OSH)',
    jumpFromGuideHint:
      '¿Listo para completar una evaluación VI-SPDAT / HMIS o verificar su preferencia local de 5 años en el condado de Santa Clara?',
    jumpFromGuideBtn: 'Abrir guía de Entrada Coordinada',
  },
  assistant: {
    title: 'Navegador Comunitario de Vivienda',
    subtitle:
      'Guía independiente para rutas de HomeFirst, WeHOPE y SCCHA RentCafé, fase por fase.',
    tabNavigator: 'Chat de 5 fases',
    tabStepGuide: 'Guía paso a paso',
    zeroPiiRule:
      'Regla Cero-PII: Nunca comparta SSN, fechas de nacimiento, direcciones ni contraseñas. Ingrese datos sensibles solo en portal.scchousingauthority.org.',
    initialNavigatorGreeting:
      'Soy una guía comunitaria independiente de vivienda, no un sistema oficial de admisión de HomeFirst, WeHOPE ni SCCHA. Antes de revisar las listas de Sección 8, ¿su hogar tiene un lugar seguro para dormir esta noche o necesita refugio inmediato, duchas/lavandería móvil o apoyo alimentario?',
    phaseLabel: 'Fase',
    ofWord: 'de',
    resetBtn: 'Reiniciar',
    quickRepliesLabel: 'Respuestas rápidas:',
    replyInputLabel: 'Responder al Navegador Comunitario de Vivienda',
    replyPlaceholder: 'Ej.: Sí, tenemos dónde dormir hoy. Hogar de 2 personas, $38,000/año.',
    sendBtn: 'Enviar',
    sendingBtn: 'Enviando...',
    stepStarterPrompt: 'Elija una guía práctica común de 1Step2Home:',
    stepCustomLabel: 'O describa lo que desea hacer paso a paso',
    stepCustomPlaceholder: 'Ej.: ¿Cómo reclamo la preferencia local de Santa Clara?',
    startGuideBtn: 'Iniciar guía',
    startingBtn: 'Iniciando...',
  },
  voiceSummaries: {
    guide:
      'Guía de preparación de vivienda en 4 pasos de 1Step2Home. El refugio temporal y el estacionamiento seguro le brindan estabilidad, y estos cuatro pasos le ayudan a preparar sus documentos, activar todos los vales elegibles de RentCafé del condado de Santa Clara, renovar a tiempo y planear su depósito.',
    scamShield:
      'Protección Escudo Antifraude. Los servicios de WeHOPE, las evaluaciones de Entrada Coordinada y las listas de SCCHA RentCafé son 100 por ciento gratuitos. Nunca pague tarifas ni comparta su Seguro Social o contraseñas por mensaje de texto.',
    simulator:
      'Simulador del portal RentCafé. Practique cómo configurar su cuenta de forma segura, reclamar la preferencia local de vivir o trabajar en el condado de Santa Clara y activar todos los vales elegibles antes de solicitar en el portal oficial.',
    advocate:
      'Directorio de defensoría, pre-evaluación y asistente de vivienda. Verifique los límites de ingresos de SCCHA, contacte socios verificados del condado o abra las herramientas de WeHOPE y HomeFirst.',
    materials:
      'Materiales imprimibles de vivienda y lista de 20 puntos. Siga el orden de solicitud en RentCafé, revise los límites de ingresos 50% AMI de SCCHA y encuentre contactos verificados del condado y WeHOPE.',
    fallback:
      'Guía comunitaria independiente de camino a la vivienda 1Step2Home para los condados de Santa Clara y San Mateo.',
    tipWord: 'Consejo:',
  },
};

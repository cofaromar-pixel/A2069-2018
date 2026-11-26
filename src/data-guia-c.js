/* Guía didáctica — Capítulos 7 a 10 */
GUIA.caps[7] = {
  short: 'Actividades contratadas', fase: 'soporte',
  resumen: 'Todo lo tercerizado se define, se acuerda por escrito y se controla. El contratante sigue siendo responsable, evalúa, audita y no permite subcontratar sin aprobación.',
  lema: 'SE TERCERIZA LA TAREA, NO LA RESPONSABILIDAD',
  intro: 'Transporte, depósito, calibración, plagas, limpieza o sistemas: si un tercero hace una parte del proceso, la droguería tiene que haberlo elegido con criterio, firmado un acuerdo claro y auditarlo.',
  ejemplo: [
    'Acuerdo de calidad con el transportista: condiciones, registros, comunicación de incidentes y prohibición de subcontratar.',
    'Auditoría inicial antes del primer viaje y luego según riesgo.',
    'Información entregada: condiciones de conservación de cada producto.',
    'Canal de aviso inmediato ante robo, accidente o pérdida de frío.'
  ],
  pasos: [
    { ref: '7.2.5', t: 'Seleccionar', produce: 'Contratado con locales, equipos, procedimientos y personal competente.', quien: 'Calidad y DT.', evid: 'Evaluación de selección.' },
    { ref: '7.1', t: 'Acordar por escrito', produce: 'Contrato con obligaciones de cada parte.', quien: 'Dirección y DT.', evid: 'Acuerdo firmado.' },
    { ref: '7.2.3', t: 'Auditar', produce: 'Auditoría inicial, ante cambios y en cualquier momento.', quien: 'Calidad.', evid: 'Informes de auditoría.' },
    { ref: '7.2.4', t: 'Informar y comunicar', produce: 'Contratado con la información necesaria y canales de comunicación.', quien: 'Calidad.', evid: 'Instructivos entregados, registros de comunicación.' }
  ],
  sale: [
    { t: 'El transporte tercerizado suma los requisitos de 10.2.8', de: '7.2', ref: '10.2.8' },
    { t: 'La DT aprueba los tercerizados', de: '7.2', ref: '4.3.3.i' }
  ],
  flujo: { titulo: 'Incorporar un contratado', pasos: [
    ['Evaluá su competencia, locales, equipos y personal', '7.2.2 · 7.2.5'],
    ['Firmá un acuerdo escrito con obligaciones de cada parte', '7.1'],
    ['Incluí la prohibición de subcontratar sin aprobación previa', '7.2.6'],
    ['Auditá antes de empezar, según el riesgo', '7.2.3'],
    ['Entregá la información de producto necesaria', '7.2.4'],
    ['Definí la comunicación de incidentes', '7.2.7']
  ], pregunta: '¿Hubo un cambio en el contratado?', si: 'Volvé a auditar (7.2.3)', no: 'Seguimiento periódico' },
  actividad: { q: 'Tu transportista empieza a usar un camión de otra empresa en las rutas del interior sin avisar. ¿Qué requisitos se incumplen?', a: '7.2.6: el contratado no puede ceder trabajos a un tercero sin evaluación y aprobación previa del contratante. También 7.2.3 (debía auditarse ante el cambio) y 10.2.4 (vehículos adecuados bajo responsabilidad del distribuidor). Abrir RNC, suspender el uso, evaluar al subcontratista y actualizar el acuerdo.' }
};

GUIA.secs['7.1'] = {
  idea: 'Toda actividad contratada se define, acuerda y controla con un acuerdo escrito que fija las obligaciones de cada parte.',
  porque: 'Los malentendidos con terceros son una fuente típica de daño al producto.',
  pide: [['Definir, acordar y controlar todas las actividades contratadas.', '7.1'], ['Acuerdo escrito con las obligaciones de cada parte.', '7.1']],
  evid: [['Contratos o acuerdos de calidad firmados y vigentes.', '7.1']],
  check: [['¿Existe un acuerdo escrito vigente con cada contratado, con obligaciones de cada parte?', '7.1', 'Contratos firmados', 'M']],
  preg: [['Muéstreme el contrato con el transportista. ¿Qué dice sobre la temperatura?', '7.1']],
  err: [['Contrato comercial que no menciona requisitos de BPD.', '7.1']],
  ej: 'El acuerdo de calidad con el transportista es un anexo del contrato comercial: condiciones de temperatura, registros, limpieza de vehículos, incidentes, auditorías y subcontratación.',
  dt: 'Revisar los acuerdos cuando cambia la norma o el alcance del servicio.',
  con: [['1.3', 'Las actividades contratadas son parte del sistema.'], ['7.2', 'Obligaciones del contratante.']],
  iso: '8.4.3'
};

GUIA.secs['7.2'] = {
  idea: 'El contratante responde por lo encomendado, evalúa y audita al contratado (al inicio, ante cambios y en cualquier momento), le da la información necesaria, elige agentes idóneos, prohíbe la subcontratación sin aprobación y establece canales de comunicación.',
  porque: 'La auditoría es la única forma de saber si el tercero cumple lo firmado.',
  pide: [
    ['Ser responsable de las actividades encomendadas.', '7.2.1'],
    ['Evaluar la competencia y garantizar BPD mediante acuerdo y auditorías.', '7.2.2'],
    ['Auditar al inicio o ante cambios, según riesgo; poder auditar en cualquier momento.', '7.2.3'],
    ['Proporcionar la información necesaria y minimizar actividades que afecten la calidad.', '7.2.4'],
    ['Seleccionar contratados con locales, equipos, procedimientos, conocimientos y personal competente.', '7.2.5'],
    ['Prohibir la cesión a terceros sin evaluación y aprobación previa.', '7.2.6'],
    ['Establecer mecanismos de comunicación ante circunstancias que afecten la calidad.', '7.2.7']
  ],
  evid: [['Evaluación de competencia.', '7.2.2'], ['Informes de auditoría inicial y ante cambios.', '7.2.3'], ['Cláusula de no subcontratación.', '7.2.6'], ['Registros de comunicaciones de incidentes.', '7.2.7']],
  check: [
    ['¿Se evaluó la competencia del contratado?', '7.2.2', 'Evaluación registrada', 'M'],
    ['¿Se auditó al contratado al inicio o tras cambios, según riesgo?', '7.2.3', 'Informes de auditoría', 'M'],
    ['¿El acuerdo permite auditar en cualquier momento?', '7.2.3', 'Cláusula contractual', 'm'],
    ['¿Se entregó al contratado la información necesaria del producto?', '7.2.4', 'Instructivos o fichas entregadas', 'M'],
    ['¿El acuerdo prohíbe ceder trabajos sin aprobación previa?', '7.2.6', 'Cláusula contractual', 'M'],
    ['¿Hay mecanismos de comunicación de incidentes con el contratado?', '7.2.7', 'Procedimiento y registros', 'M']
  ],
  preg: [['¿Cuándo auditaron por última vez al transportista? Muéstreme el informe.', '7.2.3'], ['Si el transportista sufre un robo, ¿cómo y en cuánto tiempo se enteran?', '7.2.7']],
  err: [['Auditoría inicial nunca realizada.', '7.2.3'], ['Subcontratación de hecho sin aprobación.', '7.2.6']],
  ej: 'El programa anual de auditorías incluye al transportista (riesgo alto, anual), al laboratorio de calibración (evaluación documental) y al control de plagas (verificación en cada visita).',
  dt: 'La aprobación de los tercerizados es responsabilidad de la DT (4.3.3.i): que su firma esté en cada alta.',
  con: [['1.3', 'Gestión de riesgo de lo contratado.'], ['10.2', 'Transporte por terceros: 10.2.8.'], ['10.3', 'Auditorías a depósitos de trasbordo.']],
  iso: '8.4'
};

GUIA.caps[8] = {
  short: 'Reclamos, devoluciones y retiros', fase: 'mejora',
  resumen: 'Cuatro situaciones que no pueden improvisarse: reclamos investigados, devoluciones segregadas y evaluadas antes de reingresar, retiros de mercado inmediatos y probados al menos una vez al año, e ilegítimos separados y notificados.',
  lema: 'CUANDO ALGO SALE MAL',
  intro: 'El capítulo cubre lo que vuelve o lo que hay que sacar del mercado. Cada caso tiene su procedimiento, su registro y una decisión que toma la DT.',
  ejemplo: [
    'Reclamo de calidad: se investiga y se notifica de inmediato al titular.',
    'Devolución: entra a un sector segregado; vuelve al stock solo si cumple las 5 condiciones y la DT lo aprueba.',
    'Retiro: simulacro anual con medición de tiempos y % recuperado.',
    'Ilegítimo: separar, identificar y que la DT notifique a la autoridad.'
  ],
  pasos: [
    { ref: '8.1', t: 'Investigar reclamos', produce: 'Reclamo investigado, CAPA y notificación si es de calidad.', quien: 'Calidad y DT.', evid: 'Registro de reclamos.' },
    { ref: '8.2', t: 'Evaluar devoluciones', produce: 'Decisión de destino; reingreso solo si cumple 8.2.4.', quien: 'Personal entrenado y DT.', evid: 'Registro de devoluciones con firma de la DT.' },
    { ref: '8.3', t: 'Retirar del mercado', produce: 'Lotes identificados, retirados, segregados e informe final.', quien: 'DT.', evid: 'Registros del retiro e informe.' },
    { ref: '8.4', t: 'Tratar ilegítimos', produce: 'Producto separado y autoridad notificada.', quien: 'DT.', evid: 'Notificación a la autoridad.' }
  ],
  sale: [
    { t: 'Los reclamos y el simulacro de retiro alimentan la revisión por la dirección', de: '8.1 · 8.3', ref: '1.4.1 b)' },
    { t: 'El reingreso de devoluciones es responsabilidad de la DT', de: '8.2.4.c', ref: '4.3.3.j' }
  ],
  flujo: { titulo: 'Devolución de un cliente', pasos: [
    ['Recibila en el sector segregado de devoluciones', '8.2.2'],
    ['Registrá el motivo', '8.2.4.e'],
    ['Verificá embalaje intacto, vencimiento y que no esté retirado del mercado', '8.2.4.a'],
    ['Confirmá que se le había enviado ese lote (y esas series si es trazable)', '8.2.4.b'],
    ['Si es de frío, exigí evidencia documental de conservación', '8.2.5'],
    ['Verificá que no salió de la cadena autorizada', '8.2.4.d'],
    ['Examen por personal entrenado y aprobación de la DT', '8.2.4.c']
  ], pregunta: '¿Cumple todas las condiciones?', si: 'Reingreso a stock distribuible', no: 'No conforme: destrucción o devolución al proveedor (6.4)' },
  actividad: { q: 'Un cliente devuelve 10 cajas de insulina "porque pidió de más". Están cerradas y vencen en un año, pero no hay registro de temperatura en su farmacia. ¿Pueden volver al stock?', a: 'No. Por ser producto de cadena de frío, 8.2.5 exige documentación fehaciente y registros que demuestren que se conservó dentro de los límites en todo momento. Sin esa evidencia no se puede aprobar el reingreso (8.2.4.c): se tratan como no conformes (6.4).' }
};

GUIA.secs['8.1'] = {
  idea: 'Todo reclamo se investiga según procedimiento y se registra; si hace falta, CAPA; si es de calidad del producto, se notifica de inmediato al titular y, si corresponde, a la autoridad.',
  porque: 'Un reclamo puede ser la primera señal de un problema de calidad de un lote en todo el mercado.',
  pide: [['Investigar todo reclamo según procedimiento y registrarlo.', '8.1.1'], ['Implementar CAPA cuando sea necesario.', '8.1.2'], ['Notificar de inmediato al titular, y a la autoridad si es pertinente, los reclamos de calidad.', '8.1.3']],
  evid: [['POE de reclamos.', '8.1.1'], ['Registro de reclamos con investigación y cierre.', '8.1.1'], ['Comunicaciones al titular.', '8.1.3']],
  check: [
    ['¿Todos los reclamos se registran e investigan según POE?', '8.1.1', 'Registro de reclamos', 'M'],
    ['¿Se definen CAPA cuando la causa lo amerita?', '8.1.2', 'Reclamos vinculados a RNC', 'M'],
    ['¿Los reclamos de calidad se notificaron de inmediato al titular?', '8.1.3', 'Correo o nota con fecha', 'C']
  ],
  preg: [['Muéstreme el último reclamo de calidad y la comunicación al laboratorio.', '8.1.3'], ['¿Cómo distinguen un reclamo comercial de uno de calidad?', '8.1']],
  err: [['Reclamos telefónicos que no se registran.', '8.1.1'], ['Reclamo de calidad informado al titular días después.', '8.1.3']],
  ej: 'Una farmacia reclama ampollas con partículas. Se registra, se bloquea el lote en stock, se notifica el mismo día al titular y se espera su respuesta antes de liberar.',
  dt: 'Clasificar cada reclamo (comercial / logístico / de calidad) para que los de calidad tengan su circuito urgente.',
  con: [['1.2', 'CAPA.'], ['8.3', 'Un reclamo puede terminar en retiro.'], ['1.4', 'Indicador para la revisión.']],
  iso: '8.2.1 · 9.1.2 · 10.2'
};

GUIA.secs['8.2'] = {
  idea: 'Toda devolución se segrega y evalúa; solo vuelve al stock si el embalaje está intacto, no está vencida ni retirada, el cliente había recibido ese lote, no salió de la cadena autorizada, el motivo está registrado, lo examinó personal entrenado y lo aprobó la DT. En frío, además, con evidencia de conservación.',
  porque: 'La devolución es una vía de entrada de producto mal conservado o ilegítimo.',
  pide: [
    ['Evaluar toda devolución en relación con su destino final.', '8.2.1'],
    ['Almacenarla segregada hasta decidir.', '8.2.2'],
    ['Evaluar integridad y legitimidad antes de considerarla conforme.', '8.2.3'],
    ['Reingresar solo si se confirma y registra: embalaje intacto, no vencido ni retirado; lote enviado a ese destinatario (en SNT, unidades efectivamente enviadas); examen por personal entrenado y aprobación de la DT; sin desvío de la cadena; motivo registrado.', '8.2.4 a) a e)'],
    ['En cadena de frío o condiciones críticas, documentación fehaciente de conservación en todo momento.', '8.2.5']
  ],
  evid: [['Registro de devoluciones con las 5 verificaciones y firma de la DT.', '8.2.4'], ['Sector segregado de devoluciones.', '8.2.2'], ['Evidencia de temperatura para devoluciones de frío.', '8.2.5']],
  check: [
    ['¿Las devoluciones se almacenan segregadas hasta decidir su destino?', '8.2.2', 'Sector identificado', 'C'],
    ['¿Se verifica embalaje intacto, vencimiento y que no estén retiradas?', '8.2.4.a', 'Registro de evaluación', 'M'],
    ['¿Se confirma que el lote (y las series, si es trazable) fue enviado a ese cliente?', '8.2.4.b', 'Cruce con remitos/SNT', 'C'],
    ['¿La DT aprueba cada reingreso a stock?', '8.2.4.c', 'Firma de la DT', 'C'],
    ['¿Se registra el motivo de la devolución?', '8.2.4.e', 'Registro', 'm'],
    ['¿Las devoluciones de frío solo se reingresan con evidencia documental de conservación?', '8.2.5', 'Registros de temperatura del cliente', 'C']
  ],
  preg: [['Tomemos esta devolución reingresada: muéstreme cómo verificaron cada condición.', '8.2.4'], ['¿Aceptan devoluciones de productos refrigerados? ¿Con qué evidencia?', '8.2.5']],
  err: [['Reingreso automático en el sistema al facturar la nota de crédito.', '8.2.4'], ['Devoluciones de frío reingresadas sin registros de temperatura del cliente.', '8.2.5'], ['Devoluciones mezcladas con stock distribuible mientras esperan evaluación.', '8.2.2']],
  ej: 'Las devoluciones entran al sistema en un depósito virtual "Devoluciones" sin disponibilidad; el formulario de evaluación tiene las cinco casillas de 8.2.4 y la firma de la DT habilita el pase a stock.',
  dt: 'Por norma, la DT aprueba el reingreso (4.3.3.j y 8.2.4.c): no delegar esa firma.',
  con: [['5.2', 'Sector segregado.'], ['6.8', 'SNT: no reingresar dispensados.'], ['6.4', 'Destino de las no aptas.']],
  iso: '8.5.3 · 8.7'
};

GUIA.secs['8.3'] = {
  idea: 'El retiro de mercado se implementa en cualquier momento y de inmediato según procedimiento; su eficacia se evalúa al menos una vez al año; se registra en el momento, se identifican destinatarios, se segrega lo recuperado y se emite un informe final.',
  porque: 'Si un lote es peligroso, cada hora cuenta: el simulacro anual demuestra que el sistema funciona.',
  pide: [
    ['Poder implementar el retiro en cualquier momento y de forma inmediata según procedimiento.', '8.3.1'],
    ['Evaluar la eficacia del mecanismo al menos una vez al año.', '8.3.1'],
    ['Registrar el retiro en el momento; identificar de inmediato a los destinatarios; mecanismos de comunicación.', '8.3.2'],
    ['Identificar los lotes, retirarlos del stock distribuible y segregarlos según instrucciones del titular; consolidar e informar al final.', '8.3.3']
  ],
  evid: [['POE de retiro de mercado.', '8.3.1'], ['Informe del simulacro anual con tiempos y % de recuperación.', '8.3.1'], ['Registros y informe final de retiros reales.', '8.3.2 · 8.3.3']],
  check: [
    ['¿Existe POE de retiro de mercado aplicable en cualquier momento (incluso fuera de horario)?', '8.3.1', 'POE con contactos actualizados', 'C'],
    ['¿Se evaluó la eficacia del retiro (simulacro) en los últimos 12 meses?', '8.3.1', 'Informe del simulacro', 'C'],
    ['¿El sistema identifica de inmediato a los destinatarios de un lote?', '8.3.2', 'Prueba en el momento con un lote al azar', 'C'],
    ['¿Los retiros se registran en el momento y cierran con informe final?', '8.3.2 · 8.3.3', 'Registros del último retiro', 'M'],
    ['¿Los productos retirados se segregan en un área destinada?', '8.3.3', 'Sector identificado', 'M']
  ],
  preg: [['Hagamos un simulacro ahora: el lote X se retira. ¿Cuánto tarda en decirme a quién se vendió?', '8.3.2'], ['Muéstreme el informe del último simulacro. ¿Qué porcentaje recuperaron?', '8.3.1']],
  err: [['Simulacro hecho solo "en papel", sin medir tiempos ni contactar clientes.', '8.3.1'], ['Informe final que no consolida cantidades recuperadas vs. distribuidas.', '8.3.3']],
  ej: 'Simulacro: a las 9:00 la DT recibe el aviso; a las 9:12 el sistema lista 47 destinatarios del lote; a las 11:00 todos fueron contactados; el balance cierra con 98 % del lote ubicado. El informe va a la revisión por la dirección.',
  dt: 'La coordinación del retiro es responsabilidad de la DT (4.3.3.g). Definir metas de tiempo para el simulacro y medirlas cada año.',
  con: [['1.2', 'Rastreo de productos: 1.2.8 g).'], ['6.7', 'Datos de destino en el remito.'], ['1.4', 'Resultado del simulacro en la revisión.']],
  iso: '8.5.2 · 8.7'
};

GUIA.secs['8.4'] = {
  idea: 'Medicamentos de contrabando, robados, adulterados, falsificados, prohibidos, sin registro o sospechosos se separan de inmediato, se identifican y la DT notifica de inmediato a la autoridad.',
  porque: 'Un falsificado en la cadena es un riesgo directo para el paciente.',
  pide: [['Separar de inmediato y identificar claramente los ilegítimos o sospechosos.', '8.4.1'], ['Notificación inmediata de la DT a la Autoridad Sanitaria.', '8.4.2']],
  evid: [['POE de sospecha de ilegítimos.', '8.4'], ['Constancia de la notificación a la autoridad.', '8.4.2']],
  check: [
    ['¿Hay procedimiento para separar e identificar productos sospechosos?', '8.4.1', 'POE y sector', 'C'],
    ['¿La DT notificó de inmediato a la autoridad los casos detectados?', '8.4.2', 'Notificaciones con fecha', 'C']
  ],
  preg: [['¿Qué hace si encuentra un producto con un estuche distinto al habitual?', '8.4.1'], ['¿A quién notifica y por qué medio?', '8.4.2']],
  err: [['Devolver el sospechoso al proveedor en lugar de separarlo y notificar.', '8.4'], ['Notificación demorada esperando confirmación del laboratorio.', '8.4.2']],
  ej: 'En recepción aparece un lote con un número que no figura en el sistema del titular. Se separa con cartel "SOSPECHA — NO USAR", se bloquea y la DT notifica a ANMAT ese mismo día.',
  dt: 'Tener a mano los canales oficiales de notificación y los datos del lote antes de llamar.',
  con: [['2.3', 'Ofertas inusuales.'], ['6.4', 'Segregación.'], ['4.3', 'Responsabilidad de la DT: 4.3.3.c.']],
  iso: '8.7'
};

GUIA.caps[9] = {
  short: 'Autoinspecciones', fase: 'mejora',
  resumen: 'Un programa de autoinspecciones que cubre todas las BPD, hecho por personal competente e imparcial, con instrucciones escritas, informe completo, copia a la DT y CAPA con seguimiento. Al menos una vez al año.',
  lema: 'MIRARSE ANTES DE QUE MIRE EL INSPECTOR',
  intro: 'La autoinspección es la herramienta para comprobar que se cumple la norma antes de que llegue una inspección. Las auditorías externas ayudan, pero no la reemplazan.',
  ejemplo: [
    'Programa anual que cubre los 10 capítulos y las 3 sucursales.',
    'Auditores internos que no auditan su propio sector.',
    'Checklist escrito por capítulo (esta guía sirve como base).',
    'Informe a la DT y RNC por cada hallazgo, con seguimiento.'
  ],
  pasos: [
    { ref: '9.2.1', t: 'Programar', produce: 'Programa que abarca todos los aspectos de BPD.', quien: 'Calidad con aprobación de la DT.', evid: 'Programa anual.' },
    { ref: '9.2.3', t: 'Preparar', produce: 'Instrucciones escritas y checklist.', quien: 'Calidad.', evid: 'POE de autoinspección y checklist.' },
    { ref: '9.2.2', t: 'Ejecutar', produce: 'Autoinspección imparcial y detallada.', quien: 'Personal competente.', evid: 'Checklist completado.' },
    { ref: '9.2.4', t: 'Informar y corregir', produce: 'Informe con todas las observaciones, copia a la DT, causas y CAPA.', quien: 'Auditor y responsables.', evid: 'Informe y seguimiento de CAPA.' }
  ],
  sale: [
    { t: 'Los hallazgos se tratan como CAPA', de: '9.2.4', ref: '1.2.8 f)' },
    { t: 'El resultado va a la revisión por la dirección', de: '9.2.4', ref: '1.4.1 b)' }
  ],
  flujo: { titulo: 'Ciclo de una autoinspección', pasos: [
    ['Planificá alcance, fecha y auditor según el programa', '9.2.1'],
    ['Usá el checklist e instrucciones escritas', '9.2.3'],
    ['Inspeccioná con evidencia objetiva, en forma imparcial', '9.2.2'],
    ['Escribí el informe con todas las observaciones', '9.2.4'],
    ['Entregá copia a la DT y a los responsables', '9.2.4'],
    ['Determiná causas, definí CAPA y seguilas', '9.2.4']
  ], pregunta: '¿Se detectó una deficiencia grave fuera del programa?', si: 'Hacé una autoinspección extraordinaria (9.1)', no: 'Próxima según programa' },
  actividad: { q: 'Una auditoría de una consultora externa revisó el depósito en marzo. ¿Alcanza para cumplir la autoinspección anual?', a: 'No. 9.2.2 dice que las auditorías de expertos externos pueden ser útiles pero no reemplazan las autoinspecciones, que deben hacerlas personal competente de la empresa. Además 1.2.8 j) exige al menos una por año.' }
};

GUIA.secs['9.1'] = {
  idea: 'Las autoinspecciones comprueban la aplicación de las BPD y proponen correcciones; se hacen regularmente y siempre que se detecte una deficiencia.',
  porque: 'Encontrar los problemas uno mismo es más barato que que los encuentre la autoridad.',
  pide: [['Realizar autoinspecciones regularmente para comprobar BPD y proponer correcciones.', '9.1'], ['Hacerlas también ante cualquier deficiencia o necesidad de acción correctiva.', '9.1']],
  evid: [['Autoinspecciones regulares y extraordinarias registradas.', '9.1']],
  check: [['¿Se hacen autoinspecciones regulares y también ante deficiencias detectadas?', '9.1 · 1.2.8 j)', 'Programa y autoinspecciones extraordinarias', 'M']],
  preg: [['¿Cuándo fue la última autoinspección? ¿Hicieron alguna fuera de programa?', '9.1']],
  err: [['Autoinspección solo "antes de la inspección" de ANMAT.', '9.1']],
  ej: 'Después de un desvío grave de temperatura, Calidad programa una autoinspección extraordinaria del capítulo 5 en esa sucursal.',
  dt: 'La realización de autoinspecciones programadas es responsabilidad de la DT (4.3.3.l).',
  con: [['9.2', 'Cómo se hacen.'], ['1.2', 'Al menos una vez al año: 1.2.8 j).']],
  iso: '9.2'
};

GUIA.secs['9.2'] = {
  idea: 'Programa que cubre todas las BPD; personal propio competente e imparcial; instrucciones escritas; informe con todas las observaciones y copia a la DT; causas y CAPA con seguimiento.',
  porque: 'Una autoinspección sin método ni seguimiento no mejora nada.',
  pide: [
    ['Programa que abarque todos los aspectos de BPD y el cumplimiento de normas, directrices y procedimientos.', '9.2.1'],
    ['Realización imparcial y detallada por personal competente de la empresa; las externas no las reemplazan.', '9.2.2'],
    ['Seguir instrucciones escritas con exigencias mínimas uniformes.', '9.2.3'],
    ['Registrar todas, con informe de todas las observaciones, copia a la DT, causas y CAPA documentadas con seguimiento.', '9.2.4']
  ],
  evid: [['Programa de autoinspecciones.', '9.2.1'], ['POE e instrumento (checklist).', '9.2.3'], ['Informes con distribución a la DT.', '9.2.4'], ['Seguimiento de CAPA.', '9.2.4']],
  check: [
    ['¿El programa abarca todos los capítulos de las BPD?', '9.2.1', 'Programa vs. capítulos 1 a 10', 'M'],
    ['¿Las realiza personal propio, competente e independiente del área auditada?', '9.2.2', 'Formación del auditor y asignación', 'M'],
    ['¿Siguen instrucciones escritas (POE y checklist)?', '9.2.3', 'POE e instrumento', 'M'],
    ['¿El informe incluye todas las observaciones y se entregó copia a la DT?', '9.2.4', 'Informe y constancia de entrega', 'M'],
    ['¿Se determinaron causas y se siguen las CAPA de los hallazgos?', '9.2.4', 'RNC vinculadas y su estado', 'M']
  ],
  preg: [['Muéstreme el programa de autoinspecciones y el último informe.', '9.2.1 · 9.2.4'], ['¿Quién auditó el depósito? ¿Trabaja en el depósito?', '9.2.2'], ['De los hallazgos del año pasado, ¿cuántos están cerrados?', '9.2.4']],
  err: [['Programa que solo cubre depósito y deja afuera transporte, contratados y documentación.', '9.2.1'], ['El jefe de depósito autoinspecciona su propio depósito.', '9.2.2'], ['Hallazgos sin CAPA ni seguimiento.', '9.2.4']],
  ej: 'El programa anual reparte los 10 capítulos en 4 trimestres por sucursal; los auditores son de otra sucursal o de Calidad; cada informe se envía a la DT y cada hallazgo abre una RNC con fecha de verificación.',
  dt: 'Usar el Checklist de esta guía como base del instrumento escrito (9.2.3) y llevar el porcentaje de cumplimiento a la revisión por la dirección.',
  con: [['1.2', 'CAPA.'], ['4.3', 'Responsabilidad de la DT: 4.3.3.l.'], ['1.4', 'Entrada de la revisión.']],
  iso: '9.2 · 10.2'
};

GUIA.caps[10] = {
  short: 'Transporte', fase: 'operacion',
  resumen: 'El distribuidor protege los medicamentos de roturas, adulteración y robo y demuestra que se conservaron dentro de los límites durante el transporte, propio o tercerizado, incluido el trasbordo y el embalaje.',
  lema: 'LA CALIDAD VIAJA CON EL PRODUCTO',
  intro: 'El transporte es la parte menos controlada de la cadena: el producto está fuera del depósito, expuesto a clima, demoras y robos. La norma pide planificarlo por riesgo y poder demostrar las condiciones.',
  ejemplo: [
    'Análisis de riesgo de rutas: distancia, tiempo, temperatura exterior.',
    'Vehículos aptos, limpios y con mantenimiento; exclusivos cuando sea posible.',
    'Entrega solo en el domicilio habilitado que figura en el remito.',
    'Trasbordo con tiempo mínimo, área controlada y auditada.'
  ],
  pasos: [
    { ref: '10.1', t: 'Planificar por riesgo', produce: 'Rutas y controles definidos por análisis de riesgo.', quien: 'Logística con Calidad.', evid: 'Análisis de riesgo de rutas.' },
    { ref: '10.2.4', t: 'Equipar vehículos', produce: 'Vehículos adecuados, mantenidos y limpios.', quien: 'Logística.', evid: 'POE y registros de mantenimiento y limpieza.' },
    { ref: '10.4', t: 'Embalar y etiquetar', produce: 'Contenedores calificados y rotulados.', quien: 'Preparación.', evid: 'Calificación y etiquetas.' },
    { ref: '10.2.3', t: 'Entregar', produce: 'Entrega en domicilio habilitado sin productos dañados.', quien: 'Choferes.', evid: 'Remito conformado.' },
    { ref: '10.3', t: 'Controlar el trasbordo', produce: 'Permanencia mínima en área controlada y auditada.', quien: 'Logística y Calidad.', evid: 'Auditorías de trasbordo.' }
  ],
  sale: [
    { t: 'El transporte por terceros se rige además por el capítulo 7', de: '10.2.8', ref: '7.2' },
    { t: 'Los daños en tránsito vuelven como no conformes', de: '10.2.2', ref: '6.4' }
  ],
  flujo: { titulo: 'Entrega en ruta', pasos: [
    ['Cargá según el plan y verificá condiciones del vehículo', '10.2.4'],
    ['Mantené las condiciones de conservación durante el viaje', '10.2.1'],
    ['Entregá solo en el domicilio habilitado del remito', '10.2.3'],
    ['Si el producto se dañó, no lo entregues: retorna para registro y disposición', '10.2.2'],
    ['Registrá incidentes (demora, robo, falla de frío) y comunicalos', '7.2.7 · 1.2.8 e)']
  ], pregunta: '¿Hubo desvío de condiciones?', si: 'Retorno, cuarentena y evaluación con el titular', no: 'Entrega conforme' },
  actividad: { q: 'El cliente pide que le dejes el pedido en la farmacia de la otra cuadra porque la suya está cerrada. ¿Qué hacés?', a: 'No se puede: 10.2.3 exige entregar en el domicilio habilitado, coincidente con el de la documentación comercial y de transporte. El pedido retorna y se reprograma la entrega.' }
};

GUIA.secs['10.1'] = {
  idea: 'Proteger de roturas, adulteración y robo; mantener las condiciones del titular; poder demostrar que el producto no estuvo expuesto a condiciones riesgosas; planificar con enfoque de riesgo.',
  porque: 'Lo que pasa en el camión no se ve: solo lo demuestran los registros.',
  pide: [['Proteger de roturas, adulteración y robo y mantener las condiciones del titular durante el transporte.', '10.1'], ['Poder demostrar, cualquiera sea el modo, que no hubo exposición a condiciones riesgosas; planificar por riesgo.', '10.1']],
  evid: [['Análisis de riesgo del transporte.', '10.1'], ['Registros que demuestren las condiciones (registradores, calificación de cajas, tiempos).', '10.1']],
  check: [['¿El transporte se planifica con un análisis de riesgo documentado?', '10.1', 'Análisis de rutas', 'M'], ['¿Se puede demostrar que las condiciones se mantuvieron?', '10.1', 'Registros de envíos', 'C']],
  preg: [['¿Cómo me demuestra que este envío al interior viajó entre 15 y 30 °C?', '10.1']],
  err: [['No poder demostrar condiciones en rutas largas de verano.', '10.1']],
  ej: 'Para rutas de más de 4 horas en verano se usa vehículo climatizado con registrador; para el reparto urbano, cajas calificadas y tiempos máximos.',
  dt: 'Revisar el análisis de rutas cada verano: las temperaturas extremas cambian el riesgo.',
  con: [['1.5', 'Gestión de riesgo.'], ['10.2', 'Condiciones y entrega.']],
  iso: '8.5.4'
};

GUIA.secs['10.2'] = {
  idea: 'Mantener las condiciones en el viaje, no entregar lo dañado, entregar en el domicilio habilitado, vehículos adecuados con POE de uso, mantenimiento y limpieza, controles ambientales según riesgo con equipos calibrados, vehículos exclusivos si es posible, y terceros contratados, evaluados, auditados e informados.',
  porque: 'Cada requisito cubre una forma real de perder la calidad o la legitimidad en el camino.',
  pide: [
    ['Mantener las condiciones de conservación durante el transporte.', '10.2.1'],
    ['No entregar productos dañados; retornarlos para registro y disposición.', '10.2.2'],
    ['Entregar en el domicilio habilitado, coincidente con la documentación comercial y de transporte.', '10.2.3'],
    ['Vehículos y equipos adecuados que eviten exposiciones dañinas.', '10.2.4'],
    ['POE de funcionamiento, mantenimiento, limpieza y seguridad de vehículos y equipos.', '10.2.5'],
    ['Controles ambientales según evaluación de riesgo de rutas; equipos de monitoreo mantenidos y calibrados.', '10.2.6'],
    ['Vehículos exclusivos cuando sea posible; si no, procedimientos que protejan la calidad.', '10.2.7'],
    ['Transporte por terceros con contrato, evaluación de competencia y auditorías periódicas; informar condiciones requeridas.', '10.2.8 · 10.2.8.a']
  ],
  evid: [['POE de vehículos y registros de limpieza y mantenimiento.', '10.2.5'], ['Certificados de calibración de los registradores de transporte.', '10.2.6'], ['Contrato, evaluación y auditorías del transportista.', '10.2.8']],
  check: [
    ['¿Los productos dañados en tránsito retornan sin entregarse y se registran?', '10.2.2', 'Registros de retornos', 'M'],
    ['¿Las entregas se hacen en el domicilio habilitado que figura en la documentación?', '10.2.3', 'Remitos vs. legajos', 'C'],
    ['¿Los vehículos son adecuados para mantener las condiciones?', '10.2.4', 'Inspección de un vehículo', 'M'],
    ['¿Hay POE de uso, mantenimiento, limpieza y seguridad de vehículos con registros?', '10.2.5', 'POE y registros', 'M'],
    ['¿Los controles ambientales en transporte se definieron por riesgo y los equipos están calibrados?', '10.2.6', 'Análisis de rutas y certificados', 'M'],
    ['Si los vehículos no son exclusivos, ¿hay procedimientos que protejan la calidad?', '10.2.7', 'POE', 'm'],
    ['¿El transportista tercerizado está evaluado, auditado y con contrato?', '10.2.8', 'Legajo del transportista', 'M'],
    ['¿Se informa a los transportistas las condiciones requeridas?', '10.2.8.a', 'Instructivo o etiqueta', 'M']
  ],
  preg: [['¿Cuándo se limpió este vehículo? Muéstreme el registro.', '10.2.5'], ['¿Quién calibra el registrador del camión?', '10.2.6'], ['¿Qué hace el chofer si encuentra cerrado el domicilio de entrega?', '10.2.3']],
  err: [['Entregas en domicilios alternativos a pedido del cliente.', '10.2.3'], ['Registrador del vehículo sin calibración.', '10.2.6'], ['Medicamentos transportados con productos de limpieza o alimentos.', '10.2.7']],
  ej: 'Cada vehículo tiene una planilla de limpieza semanal y control diario de estado; los registradores de las cajas de frío se calibran anualmente; el chofer tiene instrucción escrita de no entregar en otro domicilio.',
  dt: 'Auditar al transportista al menos una vez al año, incluida una ruta acompañando la entrega.',
  con: [['7.2', 'Obligaciones del contratante.'], ['6.7', 'Domicilio en la documentación.'], ['5.4', 'Calibración de registradores.']],
  iso: '8.4 · 8.5.1 · 8.5.4'
};

GUIA.secs['10.3'] = {
  idea: 'En el trasbordo: permanencia mínima, área de acceso restringido y ambiente controlado con monitoreo calibrado, frío exclusivo, POE de contingencias y auditorías documentadas.',
  porque: 'El depósito de tránsito es un punto ciego donde el producto queda sin control directo del distribuidor.',
  pide: [
    ['Minimizar el tiempo de permanencia; área de acceso restringido y ambiente controlado con monitoreo y registro calibrado.', '10.3.1'],
    ['Equipo frigorífico exclusivo con monitoreo calibrado para cadena de frío.', '10.3.2'],
    ['POE de manipulación y contingencias (derrames, corte de energía, pérdida de frío).', '10.3.3'],
    ['Documentación de auditorías a los depósitos de trasbordo.', '10.3.4']
  ],
  evid: [['Informes de auditoría a depósitos de trasbordo.', '10.3.4'], ['Registros de temperatura del depósito de trasbordo.', '10.3.1'], ['POE de contingencias.', '10.3.3']],
  check: [
    ['¿Se minimiza y controla el tiempo de permanencia en trasbordo?', '10.3.1', 'Registros de entrada/salida', 'M'],
    ['¿El área de trasbordo es de acceso restringido con temperatura controlada y registrada?', '10.3.1', 'Registros del depósito', 'C'],
    ['¿La cadena de frío en trasbordo usa equipo exclusivo con monitoreo?', '10.3.2', 'Registros', 'C'],
    ['¿Hay POE de contingencias en trasbordo?', '10.3.3', 'POE', 'M'],
    ['¿Hay auditorías documentadas a los depósitos de trasbordo?', '10.3.4', 'Informes', 'M']
  ],
  preg: [['¿Usan cross docking? ¿Cuándo auditaron ese depósito?', '10.3.4']],
  err: [['Trasbordo en un depósito del transportista nunca auditado.', '10.3.4']],
  ej: 'El envío al interior hace trasbordo en un centro del transportista: la droguería lo auditó, recibe los registros de temperatura de cada estadía y el acuerdo fija un máximo de 12 horas.',
  dt: 'Si la sucursal no usa trasbordo, dejarlo escrito en el análisis de riesgo de transporte (no aplica, con justificación).',
  con: [['7.2', 'Auditoría de contratados.'], ['5.5', 'Requisitos de equipos de frío.']],
  iso: '8.4 · 8.5.4'
};

GUIA.secs['10.4'] = {
  idea: 'Contenedores que no afecten la calidad y protejan de influencias externas, elegidos según cantidad, temperaturas extremas, tiempo máximo y calificación, y rotulados con condiciones de manipulación y almacenamiento.',
  porque: 'La caja es la última barrera entre el medicamento y el ambiente.',
  pide: [
    ['Contenedores sin efecto negativo, que protejan de influencias externas y contaminación.', '10.4.1'],
    ['Selección según requisitos, cantidad, temperaturas extremas previstas, tiempo máximo de transporte y calificación del embalaje.', '10.4.2'],
    ['Etiquetas con condiciones de manipulación, almacenamiento y precauciones.', '10.4.3']
  ],
  evid: [['Criterios de selección de embalajes y su calificación.', '10.4.2'], ['Etiquetas de bultos (frío, frágil, condiciones).', '10.4.3']],
  check: [
    ['¿Los contenedores protegen de influencias externas y contaminación?', '10.4.1', 'Inspección de bultos', 'M'],
    ['¿La selección del embalaje considera cantidad, temperaturas extremas, tiempo máximo y calificación?', '10.4.2', 'Criterio escrito y calificación', 'M'],
    ['¿Los bultos están rotulados con condiciones de manipulación y almacenamiento?', '10.4.3', 'Etiquetas en bultos listos', 'M']
  ],
  preg: [['¿Por qué usan esta caja para este destino?', '10.4.2'], ['¿Cómo sabe el transportista que este bulto va refrigerado?', '10.4.3']],
  err: [['Cajas reutilizadas dañadas o sucias.', '10.4.1'], ['Bultos de frío sin rótulo.', '10.4.3']],
  ej: 'Una tabla define el tipo de caja por destino y estación (urbano / interior, verano / invierno) según la calificación; cada bulto refrigerado lleva etiqueta "CONSERVAR ENTRE 2 °C Y 8 °C — NO CONGELAR".',
  dt: 'La calificación del embalaje es la evidencia clave de 10.1: que esté vigente y cubra el peor caso.',
  con: [['5.7', 'Calificación.'], ['6.6', 'Preparación de frío.']],
  iso: '8.5.4'
};

/* Introducción, propósito y alcances (secciones 0) */
GUIA.secs['intro'] = {
  idea: 'La distribución afecta directamente la calidad e integridad de los medicamentos. La norma da herramientas para conservar la calidad y evitar el ingreso de ilegítimos. Se aplica a almacenamiento, distribución y transporte; excluye la dispensa al público.',
  porque: 'Define a quién alcanza: a la droguería sí, al mostrador de la farmacia no.',
  con: [['1.1', 'Principio de gestión de la calidad.'], ['2.1', 'Cadena legal.']],
  iso: '4.3'
};

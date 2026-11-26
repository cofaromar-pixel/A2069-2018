/* Guía didáctica — Capítulos 1 a 3. Formato:
   secs[id] = {idea, porque, pide:[[texto, ref]], evid:[[texto, ref]], check:[[pregunta, ref, evidencia, criticidad C|M|m]],
               preg:[[pregunta, ref]], err:[[texto, ref]], ej, dt, con:[[id, porqué]], iso} */
const GUIA = { caps: {}, secs: {} };

GUIA.caps[1] = {
  short: 'Gestión de la calidad', fase: 'base',
  resumen: 'El paraguas de todo: un sistema de calidad documentado, liderado por la Dirección Técnica y la dirección, que asegura que cada medicamento llegue íntegro, legítimo y a quien corresponde.',
  lema: 'PRIMERO EL SISTEMA',
  intro: 'Antes de recibir una caja, la droguería tiene que tener armado su sistema: quién responde, qué procesos hay, cómo se controlan los cambios, cómo se tratan los desvíos y cómo la dirección revisa que todo funcione.',
  ejemplo: [
    'Sistema: Manual de Calidad con el mapa de procesos (compras, recepción, almacenamiento, preparación, despacho, transporte, devoluciones).',
    'Responsable: la dirección designa por escrito al responsable del sistema; la DT integra la gerencia del sistema.',
    'Desvíos y CAPA: cada desvío a un POE genera una RNC con análisis de causa raíz y acción correctiva.',
    'Revisión: una vez al año la dirección revisa objetivos, indicadores, reclamos, autoinspecciones e inspecciones, y deja acta.'
  ],
  pasos: [
    { ref: '1.2.1', t: 'Establecer el sistema', produce: 'El sistema de calidad con responsabilidades y procesos definidos.', quien: 'Dirección de la empresa y Dirección Técnica.', evid: 'Manual de calidad o instrumento equivalente (1.2.4).' },
    { ref: '1.2.5', t: 'Designar la persona responsable', produce: 'Un responsable del sistema con autoridad y responsabilidad especificadas.', quien: 'La dirección.', evid: 'Designación escrita y descripción del puesto.' },
    { ref: '1.2.8', t: 'Asegurar los 10 resultados', produce: 'BPD cumplidas, registros en tiempo real, desvíos investigados, CAPA, rastreo, control de cambios, contingencias y autoinspección anual.', quien: 'Todo el personal, bajo la DT.', evid: 'Registros de desvíos, CAPA, control de cambios, planes de contingencia, informe de autoinspección.' },
    { ref: '1.3', t: 'Controlar lo contratado', produce: 'Evaluación, responsabilidades y seguimiento de cada tercero.', quien: 'DT y responsable de calidad.', evid: 'Evaluaciones de contratados, contratos, seguimiento.' },
    { ref: '1.4', t: 'Revisar por la dirección', produce: 'Decisiones sobre objetivos, indicadores, normativa y cambios del entorno.', quien: 'La dirección.', evid: 'Acta de revisión documentada y comunicada (1.4.2).' },
    { ref: '1.5', t: 'Gestionar el riesgo', produce: 'Riesgos evaluados, controlados, comunicados y revisados, con esfuerzo proporcional.', quien: 'Responsable de calidad con la DT.', evid: 'Matriz o análisis de riesgo con base científica.' }
  ],
  sale: [
    { t: 'Los desvíos y sus CAPA alimentan la autoinspección y la revisión por la dirección', de: '1.2.8 e) y f)', ref: '1.4.1 b) · 9.2.4' },
    { t: 'El análisis de riesgo define calificaciones, validaciones y controles de transporte', de: '1.5', ref: '5.7.1 · 6.6.3 · 10.2.6' },
    { t: 'La evaluación de contratados se detalla en el capítulo 7', de: '1.3', ref: '7.2.2' }
  ],
  flujo: { titulo: 'Cómo tratar un desvío', pasos: [
    ['Detectá el desvío a lo establecido por procedimiento', '1.2.8 e)'],
    ['Documentalo en el momento (registro en tiempo real)', '1.2.8 d)'],
    ['Investigá la causa con un enfoque de riesgo', '1.2.8 e) · 1.5.2'],
    ['Definí la acción correctiva y la preventiva (CAPA)', '1.2.8 f)'],
    ['Si la CAPA cambia un proceso crítico, pasala por control de cambios', '1.2.8 h) · 1.2.7'],
    ['Verificá la eficacia y llevalo a la revisión por la dirección', '1.4.1 b)']
  ], pregunta: '¿El desvío se repitió?', si: 'Volvé al paso 3: la causa raíz no era esa', no: 'Cerrá la RNC' },
  actividad: { q: 'Elegí un desvío real del último mes (por ejemplo, un registro de temperatura completado al final del día). ¿Qué incisos de 1.2.8 se incumplieron y qué le mostrarías al inspector para demostrar que el sistema lo detectó y lo corrigió?', a: 'Se incumple 1.2.8 d) (registros en tiempo real) y, si no se documentó, 1.2.8 e). Para el inspector: la RNC con la descripción objetiva, el análisis de causa raíz (por qué se registró tarde), la CAPA con responsable y fecha, la evidencia de eficacia (registros posteriores en tiempo real) y, si se modificó el POE, el registro de control de cambios (1.2.8 h).' }
};

GUIA.secs['1.1'] = {
  idea: 'La gestión de la calidad abarca todo lo que puede afectar la calidad del producto, sola o combinada. Las BPD son parte de ella.',
  porque: 'Una droguería no fabrica, pero puede arruinar en horas un medicamento bien fabricado: por calor, por mezcla, por un canal ilegítimo.',
  con: [['1.2', 'El principio se baja a requisitos concretos en el sistema de calidad.'], ['6.1', 'Las operaciones repiten la misma idea: mantener integridad e identidad.']],
  iso: '4.4 · 5.1'
};

GUIA.secs['1.2'] = {
  idea: 'Un sistema de calidad documentado en su totalidad, bajo la responsabilidad de la DT y de la dirección, con un responsable designado, recursos suficientes, control de cambios y diez resultados que tiene que asegurar.',
  porque: 'Es lo primero que mira el inspector: si no hay sistema, cada buena práctica depende de la memoria de alguien.',
  pide: [
    ['Establecer, implementar y mantener un sistema de calidad con responsabilidades y procesos.', '1.2.1'],
    ['Que esté bajo la responsabilidad de la DT y de la dirección, con liderazgo y compromiso de todo el personal.', '1.2.2'],
    ['Que abarque estructura, procesos, recursos, documentos y actividades para mantener calidad, integridad y cadena legal.', '1.2.3'],
    ['Documentarlo en su totalidad, seguir su eficacia y tener un manual de calidad o equivalente.', '1.2.4'],
    ['Designar una persona responsable con autoridad especificada; la DT integra la gerencia del sistema.', '1.2.5 · 1.2.5.a'],
    ['Garantizar recursos: personal competente, locales, equipos e instalaciones.', '1.2.6'],
    ['Registrar toda modificación en el control de cambios y validarla cuando corresponda.', '1.2.7'],
    ['Asegurar los diez resultados de a) a j): BPD, responsabilidades entendidas, entrega correcta, registros en tiempo real, desvíos investigados, CAPA, rastreo, aprobación de cambios críticos, contingencias y autoinspección anual.', '1.2.8']
  ],
  evid: [
    ['Manual de calidad vigente, aprobado y con mapa de procesos.', '1.2.4'],
    ['Designación escrita del responsable del sistema y organigrama donde la DT integra la gerencia de calidad.', '1.2.5'],
    ['Registro de control de cambios con evaluación, aprobación y, cuando corresponde, validación.', '1.2.7 · 1.2.8 h)'],
    ['Registro de desvíos/RNC con investigación y CAPA.', '1.2.8 e) y f)'],
    ['Procedimientos de contingencia (corte de energía, falla de frío, falla del sistema informático, robo).', '1.2.8 i)'],
    ['Informe de la autoinspección del último año.', '1.2.8 j)']
  ],
  check: [
    ['¿Existe un manual de calidad o instrumento equivalente, vigente y aprobado?', '1.2.4', 'Manual con versión, fecha y firma', 'M'],
    ['¿La dirección designó por escrito a la persona responsable del sistema de calidad, con autoridad definida?', '1.2.5', 'Nota de designación y descripción de puesto', 'M'],
    ['¿La Dirección Técnica forma parte de la gerencia del sistema de calidad en todo lo que hace a BPD?', '1.2.5.a', 'Organigrama y firmas de la DT en documentos del SGC', 'M'],
    ['¿Se cuenta con recursos suficientes (personal, locales, equipos) para el sistema?', '1.2.6', 'Dotación vs. carga de trabajo, equipos operativos', 'M'],
    ['¿Las modificaciones del sistema se registran en un control de cambios y se validan cuando corresponde?', '1.2.7 · 1.2.8 h)', 'Registro de control de cambios', 'M'],
    ['¿Los registros se completan al momento de realizar la actividad?', '1.2.8 d)', 'Comparar horario del registro con la actividad; registros sin completar a futuro', 'C'],
    ['¿Todo desvío a un procedimiento se documenta e investiga?', '1.2.8 e)', 'Registro de desvíos/RNC con investigación', 'M'],
    ['¿Se adoptan CAPA según los principios de gestión de riesgo?', '1.2.8 f)', 'RNC con causa raíz, acción, responsable, fecha y verificación de eficacia', 'M'],
    ['¿Hay registros que permitan rastrear la trayectoria de los productos?', '1.2.8 g)', 'Rastreo de un lote de proveedor a destinatario', 'C'],
    ['¿Existen procedimientos para el manejo de contingencias?', '1.2.8 i)', 'POE de contingencias y registro de su aplicación', 'M'],
    ['¿Se realizó al menos una autoinspección en los últimos 12 meses?', '1.2.8 j)', 'Informe de autoinspección con fecha', 'M']
  ],
  preg: [
    ['Muéstreme el manual de calidad. ¿Quién lo aprobó y cuándo se revisó?', '1.2.4'],
    ['¿Quién es la persona responsable del sistema de calidad y dónde consta su designación?', '1.2.5'],
    ['Deme un ejemplo de un cambio reciente en un proceso. ¿Cómo se evaluó y aprobó?', '1.2.7 · 1.2.8 h)'],
    ['¿Cuál fue el último desvío registrado? Muéstreme la investigación y la CAPA.', '1.2.8 e) y f)'],
    ['¿Qué hacen si se corta la luz un viernes a la noche?', '1.2.8 i)'],
    ['Tomemos este lote: muéstreme de quién lo compraron y a quién lo vendieron.', '1.2.8 g)']
  ],
  err: [
    ['Manual de calidad copiado de otra empresa, que no describe los procesos reales de la droguería.', '1.2.3 · 1.2.4'],
    ['CAPA que se cierra al ejecutar la tarea, sin verificar eficacia ni causa raíz.', '1.2.8 f)'],
    ['Cambios de layout, de software o de proveedor de transporte hechos sin pasar por control de cambios.', '1.2.7'],
    ['Registros completados al final del turno o del día ("registros a la vista").', '1.2.8 d)'],
    ['Planes de contingencia escritos pero nunca probados ni conocidos por el personal de guardia.', '1.2.8 i)']
  ],
  ej: 'Una droguería cambia su software de gestión. Antes de usarlo abre un control de cambios: evalúa el riesgo (pérdida de trazabilidad, errores de lote), define pruebas de validación (5.6.1), capacita al personal y recién después aprueba el pase. El registro queda con firma de la DT.',
  dt: 'La DT no puede delegar la responsabilidad del sistema (4.3.1), pero sí funciones. Conviene que firme el manual, el control de cambios y el cierre de las CAPA críticas.',
  con: [['1.4', 'El seguimiento de eficacia se completa con la revisión por la dirección.'], ['3.3', 'Todo lo del sistema se baja a POE.'], ['5.7', 'Los cambios relevantes pueden exigir revalidación.'], ['9.2', 'La autoinspección anual de 1.2.8 j) se detalla en el capítulo 9.']],
  iso: '4.4 · 5.1 · 5.3 · 6.3 · 7.1 · 10.2'
};

GUIA.secs['1.3'] = {
  idea: 'Lo que se terceriza (transporte, depósito, calibración, control de plagas, sistemas) entra en el sistema de calidad, con gestión de riesgo.',
  porque: 'Tercerizar la tarea no terceriza la responsabilidad: si el transportista rompe la cadena de frío, responde la droguería.',
  pide: [
    ['Incluir en el sistema de calidad la revisión y el control de las actividades contratadas, con gestión de riesgo.', '1.3.1'],
    ['Evaluar idoneidad y competencia del contratado para cumplir BPD.', '1.3.1.a'],
    ['Definir responsabilidades y procedimientos de comunicación.', '1.3.1.b'],
    ['Seguir y revisar la actuación del contratado y aplicar mejoras.', '1.3.1.c']
  ],
  evid: [['Listado de actividades contratadas con su evaluación de riesgo.', '1.3.1'], ['Evaluaciones inicial y periódica de cada contratado.', '1.3.1.a y c)'], ['Contratos o acuerdos de calidad con responsabilidades y canales de comunicación.', '1.3.1.b']],
  check: [
    ['¿Están identificadas todas las actividades contratadas que impactan en BPD?', '1.3.1', 'Listado de contratados (transporte, plagas, calibración, limpieza, sistemas)', 'M'],
    ['¿Se evaluó la idoneidad y competencia de cada contratado antes de empezar?', '1.3.1.a', 'Evaluación inicial registrada', 'M'],
    ['¿Las responsabilidades y la comunicación están definidas por escrito?', '1.3.1.b', 'Contrato o acuerdo de calidad', 'M'],
    ['¿Se hace seguimiento periódico del desempeño del contratado?', '1.3.1.c', 'Reevaluación, indicadores, auditorías', 'm']
  ],
  preg: [['¿Qué actividades tercerizan? Muéstreme la evaluación del transportista.', '1.3.1.a'], ['¿Cómo se entera la droguería de una falla del contratado?', '1.3.1.b'], ['¿Cuándo fue la última reevaluación?', '1.3.1.c']],
  err: [['Contratar al transportista o al control de plagas sin evaluación previa.', '1.3.1.a'], ['Evaluación inicial sin reevaluación periódica.', '1.3.1.c']],
  ej: 'La empresa de control de plagas se evalúa al contratarla (habilitación, productos aprobados, plan de cebaderas), firma un acuerdo con responsabilidades y entrega un informe por visita que la DT revisa. Una vez al año se la reevalúa.',
  dt: 'La aprobación de actividades tercerizadas es responsabilidad explícita de la DT (4.3.3.i).',
  con: [['7.2', 'El capítulo 7 detalla las obligaciones del contratante.'], ['10.2', 'El transporte por terceros se rige además por 10.2.8.'], ['4.3', 'La DT aprueba las actividades tercerizadas (4.3.3.i).']],
  iso: '8.4'
};

GUIA.secs['1.4'] = {
  idea: 'La dirección revisa periódicamente el sistema con un proceso formal, mira objetivos, indicadores, normativa nueva y cambios del entorno, y documenta y comunica el resultado.',
  porque: 'Sin revisión, los indicadores se miden pero nadie decide nada con ellos.',
  pide: [
    ['Tener un proceso formal de revisión periódica del sistema de calidad.', '1.4.1'],
    ['Medir el cumplimiento de los objetivos del sistema.', '1.4.1.a'],
    ['Evaluar indicadores: reclamos, autoevaluaciones, CAPA, respuestas a inspecciones y auditorías.', '1.4.1.b'],
    ['Considerar normativas y guías nuevas que puedan repercutir.', '1.4.1.c'],
    ['Considerar cambios en el entorno empresarial y en los objetivos.', '1.4.1.d'],
    ['Documentar puntualmente el resultado y comunicarlo internamente.', '1.4.2']
  ],
  evid: [['Procedimiento de revisión por la dirección.', '1.4.1'], ['Acta de la última revisión con los cuatro temas a) a d) y decisiones.', '1.4.1 · 1.4.2'], ['Evidencia de comunicación interna del resultado.', '1.4.2']],
  check: [
    ['¿Hay un proceso formal de revisión periódica del sistema por la dirección?', '1.4.1', 'POE y cronograma', 'M'],
    ['¿La revisión mide el cumplimiento de objetivos y evalúa indicadores (reclamos, CAPA, autoinspecciones, inspecciones)?', '1.4.1.a y b)', 'Acta con datos', 'M'],
    ['¿Se consideraron normativas nuevas y cambios del entorno?', '1.4.1.c y d)', 'Punto del acta', 'm'],
    ['¿El resultado se documentó y comunicó internamente?', '1.4.2', 'Acta firmada y constancia de difusión', 'm']
  ],
  preg: [['Muéstreme el acta de la última revisión por la dirección. ¿Qué decidieron?', '1.4.2'], ['¿Qué indicadores usan para medir la eficacia de los procesos?', '1.4.1.b'], ['¿Cómo se enteran de una disposición nueva de ANMAT?', '1.4.1.c']],
  err: [['Acta que lista indicadores sin decisiones ni responsables.', '1.4.2'], ['Revisión que no incluye las respuestas a inspecciones ni el estado de las CAPA.', '1.4.1.b']],
  ej: 'En la revisión anual, la dirección ve que los reclamos por faltantes subieron un 30 %, decide reforzar el doble control en preparación y fija un objetivo nuevo. El acta se firma y se difunde a los responsables de las tres sucursales.',
  dt: 'Llevar a la revisión los números que importan: RNC abiertas, cumplimiento de autoinspección, desvíos de temperatura, reclamos y el resultado del simulacro de retiro.',
  con: [['1.2', 'Cierra el seguimiento de eficacia que pide 1.2.4.'], ['9.2', 'Las autoinspecciones son una entrada.'], ['8.1', 'Los reclamos son una entrada.']],
  iso: '9.1.3 · 9.3'
};

GUIA.secs['1.5'] = {
  idea: 'La gestión de riesgo evalúa, controla, comunica y revisa los riesgos para la calidad, con base científica y pensando en el paciente. El esfuerzo y la documentación son proporcionales al riesgo.',
  porque: 'La norma usa el análisis de riesgo como llave para decidir: calibraciones extendidas, validaciones, registradores en envíos de frío, controles en transporte.',
  pide: [
    ['Usar un proceso sistemático de evaluación, control, comunicación y revisión de riesgos, prospectivo o retrospectivo.', '1.5.1'],
    ['Basar la evaluación en conocimiento científico y ligarla a la protección del paciente.', '1.5.2'],
    ['Proporcionar esfuerzo, formalidad y documentación al nivel de riesgo.', '1.5.3']
  ],
  evid: [['Matriz o análisis de riesgos de los procesos críticos (frío, transporte, devoluciones, trazabilidad).', '1.5.1'], ['Análisis de riesgo que sustenta cada decisión que la norma condiciona al riesgo.', '5.4.2.a · 5.7.1 · 6.6.3 · 10.2.6']],
  check: [
    ['¿Existe un análisis de riesgos documentado de los procesos críticos?', '1.5.1', 'Matriz con probabilidad, gravedad, controles y revisión', 'M'],
    ['¿Las decisiones que la norma condiciona al riesgo (calibración, validación, registradores en envíos, controles en transporte) tienen su análisis?', '1.5.1 · 5.7.1 · 6.6.3 · 10.2.6', 'Análisis específicos', 'M'],
    ['¿El análisis se revisa ante cambios o desvíos?', '1.5.1', 'Fecha de revisión', 'm']
  ],
  preg: [['¿En qué análisis de riesgo se basaron para no poner registrador en este envío refrigerado?', '6.6.3'], ['¿Cuáles son los tres riesgos más altos de la droguería y qué controles tienen?', '1.5.1']],
  err: [['Matriz genérica, nunca revisada, que no se usa para decidir.', '1.5.1'], ['Decidir sin análisis documentado algo que la norma condiciona al riesgo.', '5.4.2.a · 6.6.3']],
  ej: 'La droguería evalúa por riesgo si las entregas refrigeradas a menos de 30 minutos necesitan registrador: con cajas calificadas para 8 h, ensayo de verano y desvío nulo en 12 meses, decide usarlo solo en rutas de más de 2 h. Lo documenta y lo revisa cada año.',
  dt: 'Que cada "según análisis de riesgo" de la norma tenga su documento con fecha y firma: el inspector lo pide.',
  con: [['5.7', 'El alcance de calificaciones y validaciones sale del análisis de riesgo.'], ['6.6', 'El uso de registradores en envíos de frío se decide por riesgo.'], ['10.1', 'El transporte se planifica con enfoque de riesgo.']],
  iso: '6.1'
};

GUIA.caps[2] = {
  short: 'Cadena legal', fase: 'base',
  resumen: 'Solo se compra a quien está habilitado y solo se vende a quien está habilitado. La procedencia de cada producto se conoce y se documenta.',
  lema: 'NADA ENTRA NI SALE DE LA CADENA LEGAL',
  intro: 'El capítulo protege contra el medicamento ilegítimo: la droguería verifica habilitaciones de proveedores y clientes antes de operar, desconfía de ofertas raras y puede justificar en todo momento de dónde viene lo que tiene en stock.',
  ejemplo: [
    'Alta de cliente: se pide y verifica la habilitación sanitaria antes de la primera venta; se registra la verificación.',
    'Alta de producto: se verifica el registro ANMAT (certificado/REM) antes de comprarlo.',
    'Oferta rara: un proveedor ofrece un oncológico a mitad de precio; se rechaza y se evalúa informar.',
    'In situ: cada lote en stock tiene su factura de compra disponible.'
  ],
  pasos: [
    { ref: '2.2.3', t: 'Verificar el producto', produce: 'Producto con registro/autorización vigente.', quien: 'Compras con la DT.', evid: 'Constancia de verificación al dar de alta el producto.' },
    { ref: '2.3.1', t: 'Evaluar proveedor y destinatario', produce: 'Establecimientos habilitados para tenencia, distribución, aplicación o dispensa.', quien: 'Calidad / DT.', evid: 'Legajo con habilitaciones verificadas (2.3.2).' },
    { ref: '2.3.3', t: 'Vigilar en forma constante', produce: 'Alertas por ofertas o ventas inusuales.', quien: 'Compras, ventas y DT.', evid: 'Reevaluación periódica y registros de sospechas.' },
    { ref: '2.3.5', t: 'Justificar el stock', produce: 'Documentación comercial de procedencia y listados actualizados.', quien: 'Administración.', evid: 'Facturas in situ y listados de proveedores y clientes.' }
  ],
  sale: [
    { t: 'Recepción: solo de proveedores aprobados', de: '2.3', ref: '6.2.1' },
    { t: 'Despacho: solo a destinatarios habilitados', de: '2.3', ref: '6.7.1' },
    { t: 'Sospecha de ilegítimo: separar y notificar', de: '2.3.3', ref: '8.4' }
  ],
  flujo: { titulo: 'Alta de un nuevo cliente', pasos: [
    ['Pedí la habilitación sanitaria del establecimiento', '2.3.2'],
    ['Verificala contra la fuente oficial (autoridad jurisdiccional o ANMAT)', '2.3.2'],
    ['Confirmá que la habilitación cubre lo que va a comprar (tenencia, dispensa, aplicación)', '2.3.1'],
    ['Registrá la verificación y la fecha de reevaluación', '2.3.2'],
    ['Cargá el domicilio habilitado como único domicilio de entrega', '6.7.1 · 10.2.3'],
    ['Sumalo al listado actualizado de destinatarios', '2.3.5']
  ], pregunta: '¿Vence o cambia la habilitación?', si: 'Bloqueá ventas y volvé al paso 1', no: 'Cliente habilitado' },
  actividad: { q: 'Un cliente nuevo pide 200 unidades de un psicotrópico, paga por adelantado y quiere retirarlas en un domicilio distinto al habilitado. ¿Qué requisitos se ponen en juego y qué hacés?', a: 'Venta inusual de sustancia sujeta a control especial (2.3.4): se retiene, se analiza y, de ser necesario, se informa a la autoridad. La entrega solo puede hacerse en el domicilio habilitado (10.2.3) y a destinatarios habilitados (6.7.1), previa evaluación del cliente (2.3.1).' }
};

GUIA.secs['2.1'] = {
  idea: 'Los distribuidores son fundamentalmente responsables de la legitimidad y procedencia de lo que compran y venden.',
  porque: 'La droguería es la puerta por donde puede entrar el medicamento falsificado, robado o de contrabando.',
  con: [['2.3', 'La evaluación de proveedores y destinatarios baja el principio a la práctica.'], ['8.4', 'Qué hacer si igual aparece un ilegítimo.']],
  iso: '8.4'
};

GUIA.secs['2.2'] = {
  idea: 'La cadena se cierra a establecimientos autorizados. Está prohibido comprar o entregar a no autorizados, aunque sea gratis. Todo producto tiene registro y procedencia documentada.',
  porque: 'Una muestra regalada a un consultorio no habilitado también es una salida de la cadena legal.',
  pide: [
    ['Operar solo con establecimientos autorizados; prohibido adquirir o entregar a no autorizados, a título gratuito u oneroso.', '2.2.1'],
    ['Conocer y documentar la procedencia de los productos.', '2.2.2'],
    ['Distribuir solo productos con registro o autorización, verificándolo al dar de alta un producto.', '2.2.3']
  ],
  evid: [['Constancia de verificación del registro al dar de alta cada producto.', '2.2.3'], ['Facturas de compra que acreditan la procedencia.', '2.2.2']],
  check: [
    ['¿Todos los proveedores y destinatarios están autorizados por la Autoridad Sanitaria?', '2.2.1', 'Muestreo de 10 clientes y 5 proveedores contra legajos', 'C'],
    ['¿La procedencia de los productos es conocida y está documentada?', '2.2.2', 'Rastreo de lotes al azar hasta la factura de compra', 'C'],
    ['¿Se verifica el registro/autorización al dar de alta un producto nuevo?', '2.2.3', 'Constancia en el alta de producto', 'M']
  ],
  preg: [['¿Entregan bonificaciones o muestras sin cargo? ¿A quién?', '2.2.1'], ['Muéstreme cómo verificaron el registro de este producto nuevo.', '2.2.3']],
  err: [['Entregas sin cargo a profesionales o instituciones no habilitadas.', '2.2.1'], ['Alta de producto sin verificar su registro.', '2.2.3']],
  ej: 'Al dar de alta un producto, el sistema obliga a cargar el número de certificado y adjuntar la consulta al listado oficial; sin ese dato el producto queda bloqueado para compra.',
  dt: 'La legitimidad y procedencia de los medicamentos es responsabilidad de la DT (4.3.3.c).',
  con: [['2.3', 'Cómo se verifica la habilitación.'], ['6.7', 'Despacho solo a habilitados.']],
  iso: '8.2 · 8.4'
};

GUIA.secs['2.3'] = {
  idea: 'Antes de cualquier transacción se evalúa a proveedores y destinatarios; la verificación se registra y se reevalúa. Ojo con ofertas y ventas inusuales. Todo el stock se justifica in situ.',
  porque: 'Las habilitaciones vencen, cambian de domicilio o se suspenden: una verificación hecha una sola vez no protege.',
  pide: [
    ['Evaluar proveedores y destinatarios antes de cualquier transacción.', '2.3.1'],
    ['Tener la documentación verificada de habilitaciones, registrar la verificación y reevaluarla periódicamente.', '2.3.2'],
    ['Atender a la aptitud BPD del proveedor en las entregas y a ofertas inusuales (producto, precio, cantidad).', '2.3.3 a) y b)'],
    ['Atender a ventas inusuales de sustancias de control especial e informar a la autoridad si es necesario.', '2.3.4'],
    ['Tener in situ la documentación que justifique el stock y listados actualizados de proveedores y destinatarios.', '2.3.5']
  ],
  evid: [['Legajos de proveedores y clientes con habilitación verificada y fecha.', '2.3.2'], ['Cronograma o registro de reevaluaciones.', '2.3.2'], ['Listados actualizados de proveedores y destinatarios.', '2.3.5'], ['Registro de operaciones sospechosas analizadas.', '2.3.3 · 2.3.4']],
  check: [
    ['¿Se evalúa a proveedores y destinatarios antes de la primera transacción?', '2.3.1', 'Fecha de verificación anterior a la primera factura', 'C'],
    ['¿La verificación de habilitaciones está registrada y se reevalúa periódicamente?', '2.3.2', 'Legajos con fecha y próxima reevaluación', 'M'],
    ['¿Hay un criterio para detectar ofertas inusuales (producto, precio, cantidad)?', '2.3.3.b', 'POE de compras', 'M'],
    ['¿Se analizan las ventas inusuales de psicotrópicos y estupefacientes?', '2.3.4', 'Registro de análisis y, si corresponde, comunicación a la autoridad', 'C'],
    ['¿La documentación comercial que justifica el stock está disponible in situ?', '2.3.5', 'Tomar 5 lotes del depósito y pedir la factura', 'C'],
    ['¿Están actualizados los listados de proveedores y destinatarios?', '2.3.5', 'Listado con fecha reciente', 'M']
  ],
  preg: [['Muéstreme el legajo de este cliente. ¿Cuándo verificaron su habilitación?', '2.3.2'], ['¿Cómo detectan una venta inusual de un estupefaciente?', '2.3.4'], ['Este lote del estante: ¿dónde está la factura de compra?', '2.3.5']],
  err: [['Legajos con habilitaciones vencidas y ventas que siguieron.', '2.3.2'], ['Facturas de compra archivadas en otra sede, no disponibles in situ.', '2.3.5'], ['No tener criterio escrito para ofertas o ventas inusuales.', '2.3.3 · 2.3.4']],
  ej: 'Un sistema de alertas bloquea la facturación a clientes con habilitación vencida y avisa 30 días antes. Ventas de psicotrópicos por encima del promedio histórico del cliente quedan retenidas hasta que la DT las revisa.',
  dt: 'Revisar trimestralmente el reporte de ventas inusuales de control especial y dejar registro de la revisión.',
  con: [['6.2', 'Solo se recibe de proveedores aprobados.'], ['6.7', 'Solo se entrega a destinatarios habilitados.'], ['8.4', 'Sospecha de ilegítimo.']],
  iso: '8.2 · 8.4'
};

GUIA.caps[3] = {
  short: 'Documentación', fase: 'base',
  resumen: 'Lo que no está escrito no existe. Procedimientos claros aprobados por la DT, registros hechos en el momento y conservados al menos dos años.',
  lema: 'SI NO ESTÁ ESCRITO, NO PASÓ',
  intro: 'La documentación evita errores de la comunicación verbal y permite reconstruir qué pasó con cada producto. El capítulo fija cómo se escribe un POE, quién lo aprueba, cómo se controla la versión y cómo se completa y guarda un registro.',
  ejemplo: [
    'POE: formato único con objetivo, alcance, pasos en orden, frecuencias, registros y definiciones.',
    'Aprobación: firma y fecha de la DT en todo POE de BPD.',
    'Versiones: lista maestra; los obsoletos se retiran y archivan.',
    'Registros: en el momento, firmados, legibles; correcciones con firma, fecha y sin tapar el original.'
  ],
  pasos: [
    { ref: '3.3.2', t: 'Redactar el POE', produce: 'Procedimiento con propósito, alcance, pasos, frecuencias y registros.', quien: 'Responsable del proceso con Calidad.', evid: 'Borrador en formato estándar.' },
    { ref: '3.3.3', t: 'Aprobar y distribuir', produce: 'POE aprobado, firmado y fechado por la DT y distribuido.', quien: 'Dirección Técnica.', evid: 'Firma y registro de distribución.' },
    { ref: '3.4.1', t: 'Registrar en el momento', produce: 'Registros fidedignos, inequívocos y firmados.', quien: 'Quien realiza la tarea.', evid: 'Planillas o registros electrónicos.' },
    { ref: '3.3.4', t: 'Revisar y retirar obsoletos', produce: 'Versión vigente única en las áreas de trabajo.', quien: 'Calidad.', evid: 'Lista maestra y archivo de obsoletos.' },
    { ref: '3.4.3', t: 'Conservar', produce: 'Registros guardados 2 años como mínimo.', quien: 'Calidad / administración.', evid: 'Archivo ordenado y recuperable.' }
  ],
  sale: [
    { t: 'Los registros permiten el rastreo que pide el sistema de calidad', de: '3.4.2', ref: '1.2.8 g)' },
    { t: 'Los POE son la base de la capacitación', de: '3.3', ref: '4.4.1' },
    { t: 'Las autoinspecciones siguen instrucciones escritas', de: '3.3', ref: '9.2.3' }
  ],
  flujo: { titulo: 'Ciclo de vida de un POE', pasos: [
    ['Redactá con lenguaje claro y sin términos ambiguos', '3.2.2'],
    ['Incluí propósito, alcance, pasos cronológicos, frecuencia, registros y definiciones', '3.3.2'],
    ['Hacelo aprobar, firmar y fechar por la DT', '3.3.3'],
    ['Distribuilo y asegurá el acceso de cada trabajador', '3.3.3 · 3.2.3'],
    ['Capacitá al personal en la versión nueva', '4.4.1'],
    ['Retirá y archivá la versión anterior', '3.3.4']
  ], pregunta: '¿Toca la revisión periódica o hubo un cambio?', si: 'Volvé al paso 1 con control de cambios', no: 'POE vigente' },
  actividad: { q: 'Encontrás en el depósito una planilla de temperatura con un valor tachado con corrector y reescrito. ¿Qué requisito se incumple y cómo debería haberse hecho?', a: 'Se incumple 3.2.4: la alteración debe estar fechada, firmada por personal autorizado y permitir leer el dato original (sin corrector). Lo correcto: una línea simple sobre el valor erróneo, el valor correcto al lado, firma, fecha y, si corresponde, el motivo. Además, si el valor original era un desvío, hay que tratarlo según 5.4.5.' }
};

GUIA.secs['3.1'] = {
  idea: 'La documentación es parte esencial del sistema: evita errores verbales y permite reconstruir operaciones y trayectorias.',
  porque: 'Ante un retiro de mercado o un reclamo, solo lo escrito permite saber qué pasó.',
  con: [['3.4', 'Los registros son los que permiten la reconstrucción.'], ['8.3', 'El retiro depende de registros completos.']],
  iso: '7.5'
};

GUIA.secs['3.2'] = {
  idea: 'Toda la documentación (POE, instructivos, contratos, registros, facturas, en papel o digital) debe estar disponible para la autoridad, ser clara, accesible para cada trabajador y corregirse sin borrar el original.',
  porque: 'Un documento que el operario no entiende o no encuentra no sirve.',
  pide: [
    ['Considerar documentación a procedimientos, instructivos, contratos, registros y facturación, en papel o electrónica; disponible para la autoridad y de fácil recuperación.', '3.2.1'],
    ['Lenguaje de fácil interpretación, sin términos ambiguos.', '3.2.2'],
    ['Acceso fácil de cada trabajador a la documentación que necesita.', '3.2.3'],
    ['Alteraciones fechadas, firmadas por personal autorizado y que permitan leer el original.', '3.2.4']
  ],
  evid: [['Documentación accesible en el puesto (física o digital).', '3.2.3'], ['Registros corregidos según la regla (sin corrector).', '3.2.4']],
  check: [
    ['¿La documentación se recupera con facilidad ante un pedido de la autoridad?', '3.2.1', 'Pedir 3 documentos al azar y medir el tiempo', 'M'],
    ['¿Los documentos están en lenguaje claro y comprensible para quien los usa?', '3.2.2', 'Preguntar a un operario qué dice un paso del POE', 'm'],
    ['¿Cada trabajador accede a los documentos que necesita en su puesto?', '3.2.3', 'POE disponibles en el sector', 'M'],
    ['¿Las correcciones están fechadas, firmadas y dejan leer el dato original?', '3.2.4', 'Revisar planillas: sin corrector ni sobrescritos', 'M']
  ],
  preg: [['Muéstreme el POE de recepción en el puesto de recepción.', '3.2.3'], ['¿Por qué este dato está corregido? ¿Quién lo corrigió?', '3.2.4']],
  err: [['Uso de corrector o sobrescritura en registros.', '3.2.4'], ['POE solo en la computadora de calidad, sin acceso del depósito.', '3.2.3']],
  ej: 'Cada sector tiene una carpeta o un acceso directo en la tablet con los POE vigentes de su área; en las planillas, la corrección se hace con una línea, firma y fecha.',
  dt: 'Revisar al azar planillas en cada recorrida: las correcciones mal hechas son un hallazgo fácil para el inspector.',
  con: [['3.3', 'Cómo se arma y controla un POE.'], ['3.4', 'Cómo se completa un registro.']],
  iso: '7.5.1 · 7.5.2 · 7.5.3'
};

GUIA.secs['3.3'] = {
  idea: 'Los POE describen en detalle cómo hacer cada tarea, los aprueba, firma y fecha la DT, se revisan periódicamente y los obsoletos se retiran.',
  porque: 'El POE es lo que hace que dos personas hagan la misma tarea igual, y lo que se audita contra la práctica.',
  pide: [
    ['Describir en detalle cómo realizar una tarea para lograr uniformidad.', '3.3.1'],
    ['Incluir propósito, alcance, pasos cronológicos, frecuencia, registros, definiciones y materiales.', '3.3.2'],
    ['Aprobación, firma y fecha de la DT en todas las actividades de BPD; distribución controlada.', '3.3.3'],
    ['Revisión periódica, evitar el uso de versiones antiguas y retirar y archivar obsoletos.', '3.3.4']
  ],
  evid: [['POE con firma y fecha de la DT.', '3.3.3'], ['Lista maestra con versión vigente y fecha de revisión.', '3.3.4'], ['Archivo de obsoletos fuera de las áreas de trabajo.', '3.3.4']],
  check: [
    ['¿Los POE incluyen propósito, alcance, pasos, frecuencia, registros y definiciones?', '3.3.2', 'Revisar 3 POE al azar', 'm'],
    ['¿Todos los POE de BPD están aprobados, firmados y fechados por la DT?', '3.3.3', 'Firmas en POE vigentes', 'M'],
    ['¿Se controla la distribución para usar solo versiones vigentes?', '3.3.3 · 3.3.4', 'Comparar versión en el sector con la lista maestra', 'M'],
    ['¿Los POE se revisan periódicamente?', '3.3.4', 'Fechas de revisión dentro del plazo definido', 'm'],
    ['¿Los POE obsoletos se retiraron de las áreas y se archivaron?', '3.3.4', 'Recorrida por sectores', 'M'],
    ['¿La práctica coincide con lo que dice el POE?', '3.3.1', 'Observar la tarea con el POE en mano', 'M']
  ],
  preg: [['¿Qué POE aplica a esta tarea? Muéstreme cómo la hacen.', '3.3.1'], ['¿Cómo se asegura de que no haya versiones viejas en el depósito?', '3.3.4'], ['¿Quién aprobó este procedimiento?', '3.3.3']],
  err: [['POE que no coincide con lo que se hace en la práctica.', '3.3.1'], ['Versiones viejas impresas pegadas en la pared del depósito.', '3.3.4'], ['POE sin firma de la DT o con firma de otra persona.', '3.3.3']],
  ej: 'La lista maestra indica que el POE de recepción va por la versión 4. En la recorrida, el auditor encuentra la versión 3 en la carpeta de recepción: es un hallazgo de 3.3.4 y una RNC.',
  dt: 'Firmar solo lo que se leyó: el inspector puede preguntar a la DT por el contenido de cualquier POE.',
  con: [['1.2', 'Los cambios en POE críticos pasan por control de cambios.'], ['4.4', 'Cada POE nuevo o modificado requiere capacitación.'], ['9.2', 'Las autoinspecciones siguen instrucciones escritas.']],
  iso: '7.5.2 · 7.5.3 · 8.1'
};

GUIA.secs['3.4'] = {
  idea: 'Los registros se hacen en el momento, son fidedignos, inequívocos y firmados, identifican bien el producto y se conservan al menos dos años.',
  porque: 'El registro es la prueba. Un registro hecho después pierde valor y puede ser considerado falta de integridad de datos.',
  pide: [
    ['Confeccionar los registros en el momento de la tarea; fidedignos, inequívocos y firmados por quien la realiza.', '3.4.1'],
    ['Registros de distribución que identifiquen correctamente los productos.', '3.4.2'],
    ['Conservar los registros no menos de dos años, salvo requisitos mayores sanitarios o fiscales.', '3.4.3']
  ],
  evid: [['Registros firmados por quien hizo la tarea, con hora coherente.', '3.4.1'], ['Archivo de registros de al menos 2 años.', '3.4.3']],
  check: [
    ['¿Los registros se completan en el momento y los firma quien hace la tarea?', '3.4.1', 'Comparar con la actividad en curso', 'C'],
    ['¿Los registros de distribución identifican producto, lote y cantidad?', '3.4.2', 'Remitos y registros de despacho', 'M'],
    ['¿Se conservan los registros por al menos 2 años?', '3.4.3', 'Pedir un registro de hace 20 meses', 'M']
  ],
  preg: [['Pídame el registro de temperatura de hace un año y medio.', '3.4.3'], ['¿Quién completó esta planilla? ¿A qué hora?', '3.4.1']],
  err: [['Planillas completadas por una persona distinta de la que hizo la tarea.', '3.4.1'], ['Registros eliminados antes de los 2 años o imposibles de recuperar.', '3.4.3']],
  ej: 'Los registros de limpieza tienen columna de hora y firma; si se detecta un bloque de firmas iguales a la misma hora, se trata como desvío de integridad de datos.',
  dt: 'Los psicotrópicos, estupefacientes y requisitos fiscales pueden exigir plazos mayores: definir en un POE el plazo de cada tipo de registro.',
  con: [['1.2', 'Registros en tiempo real: 1.2.8 d).'], ['6.2', 'Datos mínimos del registro de recepción.'], ['6.7', 'Datos mínimos de la documentación de despacho.']],
  iso: '7.5.3'
};

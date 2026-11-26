/* Guía didáctica — Capítulos 4 a 6 */
GUIA.caps[4] = {
  short: 'Personal', fase: 'recursos',
  resumen: 'Personal suficiente y competente, organigrama y puestos clave por escrito con suplencias, una DT farmacéutica que responde en persona y un plan de entrenamiento registrado.',
  lema: 'LA DISTRIBUCIÓN DEPENDE DE LAS PERSONAS',
  intro: 'El capítulo define quién hace qué: cuánta gente hace falta, cómo se documentan los puestos, qué responsabilidades indelegables tiene la DT y cómo se entrena al personal, con foco en productos especiales.',
  ejemplo: [
    'Organigrama firmado con áreas y responsables de cada sucursal.',
    'Descripción de puesto de cada puesto clave con su suplente.',
    'La DT firma el plan anual de capacitación (4.3.3.k).',
    'Entrenamiento específico para cadena de frío y psicotrópicos, con evaluación.'
  ],
  pasos: [
    { ref: '4.2.1', t: 'Dimensionar el personal', produce: 'Cantidad suficiente de personal calificado y con experiencia.', quien: 'Dirección.', evid: 'Dotación por sector vs. carga.' },
    { ref: '4.2.2', t: 'Definir organigrama y puestos', produce: 'Organigrama y descripciones de puestos clave con suplencias.', quien: 'Dirección y RR. HH.', evid: 'Organigrama vigente, descripciones firmadas.' },
    { ref: '4.3', t: 'Asignar la Dirección Técnica', produce: 'DT farmacéutica con responsabilidades personales.', quien: 'Dirección.', evid: 'Designación, matrícula y obligaciones por escrito.' },
    { ref: '4.4.1', t: 'Planificar y registrar el entrenamiento', produce: 'Plan inicial y continuo aprobado por la DT.', quien: 'Calidad y DT.', evid: 'Plan anual y registros de asistencia y evaluación.' },
    { ref: '4.4.2', t: 'Entrenar en productos especiales', produce: 'Personal habilitado para frío, control especial, citostáticos.', quien: 'DT.', evid: 'Registros de entrenamiento específico.' }
  ],
  sale: [
    { t: 'Las responsabilidades de la DT atraviesan todos los capítulos', de: '4.3.3', ref: '1.2.5.a · 8.2.4.c · 8.4.2' },
    { t: 'Responsabilidades entendidas por el personal', de: '4.2.1', ref: '1.2.8 b)' }
  ],
  flujo: { titulo: 'Ingreso de una persona nueva al depósito', pasos: [
    ['Asigná un puesto con descripción escrita', '4.2.2.a'],
    ['Dale entrenamiento inicial en BPD según el plan', '4.4.1'],
    ['Entrenala en los POE de su puesto', '4.4.1 · 3.3'],
    ['Si maneja frío, psicotrópicos o citostáticos, entrenamiento específico', '4.4.2'],
    ['Evaluá y registrá el entrenamiento', '4.4.1'],
    ['Habilitala para la tarea y sumala al plan continuo', '4.4.1']
  ], pregunta: '¿Cambió un POE o su puesto?', si: 'Volvé al paso 3', no: 'Entrenamiento continuo' },
  actividad: { q: 'El inspector le pregunta a un operario de depósito qué hace si la heladera marca 9 °C. El operario no sabe. ¿Qué requisitos se ponen en duda y qué evidencia mostrarías?', a: '4.4.2 (entrenamiento específico en termolábiles), 4.4.1 (entrenamiento registrado) y 1.2.8 b) (responsabilidades entendidas). Mostrar el registro de capacitación en el POE de desvíos de temperatura con evaluación; si no existe o el operario no fue capacitado, abrir RNC y capacitar.' }
};

GUIA.secs['4.1'] = {
  idea: 'La correcta distribución depende de las personas: hace falta personal competente y suficiente.',
  porque: 'Con poca gente, los registros se hacen tarde y los controles se saltean.',
  con: [['4.2', 'Cómo se dimensiona y organiza el personal.'], ['1.2', 'Recursos suficientes: 1.2.6.']],
  iso: '7.1.2 · 7.2'
};

GUIA.secs['4.2'] = {
  idea: 'Personal adecuado en número y calificación, organigrama con áreas y responsables, y descripciones de los puestos clave con sus suplencias.',
  porque: 'Si el responsable de recepción está de vacaciones, alguien igual de entrenado tiene que firmar.',
  pide: [
    ['Personal adecuado en número, con calificación y experiencia, y responsabilidades definidas y entendidas.', '4.2.1'],
    ['Organigrama definido con áreas, responsables y atribuciones por escrito.', '4.2.2'],
    ['Funciones y responsabilidades de puestos clave por escrito, con planes de suplencia.', '4.2.2.a']
  ],
  evid: [['Organigrama vigente y aprobado.', '4.2.2'], ['Descripciones de puestos clave con suplente designado.', '4.2.2.a']],
  check: [
    ['¿Hay organigrama vigente con áreas, responsables y atribuciones?', '4.2.2', 'Organigrama firmado', 'M'],
    ['¿Los puestos clave tienen descripción escrita y plan de suplencia?', '4.2.2.a', 'Descripciones y suplentes entrenados', 'M'],
    ['¿El personal conoce y entiende sus responsabilidades?', '4.2.1 · 1.2.8 b)', 'Entrevista a 2 operarios', 'M']
  ],
  preg: [['¿Quién reemplaza al responsable de recepción cuando no está?', '4.2.2.a'], ['Cuénteme cuáles son sus responsabilidades en el puesto.', '4.2.1']],
  err: [['Suplentes designados en papel pero no entrenados.', '4.2.2.a'], ['Organigrama desactualizado con personas que ya no están.', '4.2.2']],
  ej: 'Cada descripción de puesto clave (recepción, cadena de frío, despacho, calidad) indica titular y suplente; el suplente figura en el registro de capacitación de los mismos POE.',
  dt: 'Verificar que la DT y su reemplazo (DT suplente o codirector, si existe) estén informados ante la autoridad.',
  con: [['4.4', 'El suplente también se entrena.'], ['1.2', 'Responsabilidades entendidas: 1.2.8 b).']],
  iso: '5.3 · 7.1.2'
};

GUIA.secs['4.3'] = {
  idea: 'La DT es un farmacéutico que cumple sus responsabilidades en persona: puede delegar funciones, nunca responsabilidades. La norma lista doce responsabilidades compartidas con la dirección.',
  porque: 'Es el corazón regulatorio de la droguería: ante el inspector, la DT responde por todo lo de BPD.',
  pide: [
    ['DT a cargo de un profesional farmacéutico, que cumple personalmente; delega funciones, no responsabilidades.', '4.3.1'],
    ['Obligaciones del personal responsable por escrito y con autoridad suficiente.', '4.3.2'],
    ['Responsabilidades de DT y dirección: requisitos de la autoridad, BPD, legitimidad, conservación, contaminación, rastreo, retiros, sistema de calidad, tercerizados, reingreso de devoluciones, plan de entrenamiento y autoinspecciones.', '4.3.3 a) a l)']
  ],
  evid: [['Designación de la DT y constancia ante la autoridad.', '4.3.1'], ['Documento de responsabilidades de la DT y delegaciones de funciones por escrito.', '4.3.2'], ['Firmas de la DT en: plan de entrenamiento, reingresos de devoluciones, aprobación de tercerizados, informes de autoinspección.', '4.3.3 i) a l)']],
  check: [
    ['¿La DT es farmacéutica y ejerce en persona?', '4.3.1', 'Designación, matrícula y presencia', 'C'],
    ['¿Las delegaciones de funciones están por escrito y no transfieren responsabilidad?', '4.3.1 · 4.3.2', 'Documento de delegación', 'M'],
    ['¿La DT aprobó las actividades tercerizadas?', '4.3.3.i', 'Firma en evaluación o contrato', 'M'],
    ['¿La DT autoriza cada reingreso a stock de devoluciones conformes?', '4.3.3.j', 'Registros de devoluciones con firma de la DT', 'C'],
    ['¿La DT aprobó el plan de entrenamiento inicial y continuo?', '4.3.3.k', 'Plan anual firmado', 'M'],
    ['¿Se realizan autoinspecciones programadas y se corrigen las no conformidades?', '4.3.3.l', 'Programa y seguimiento de CAPA', 'M']
  ],
  preg: [['¿Qué funciones delegó y en quién? Muéstreme dónde consta.', '4.3.1'], ['¿Quién autoriza el reingreso de una devolución?', '4.3.3.j'], ['¿Cómo coordina un retiro de mercado?', '4.3.3.g']],
  err: [['Reingresos de devoluciones firmados por el jefe de depósito en lugar de la DT.', '4.3.3.j · 8.2.4.c'], ['DT ausente en el horario declarado.', '4.3.1'], ['Delegaciones verbales, sin documento.', '4.3.2']],
  ej: 'La DT delega por escrito en el responsable de cadena de frío la verificación diaria de registros (función), pero firma ella las liberaciones de devoluciones y revisa semanalmente las verificaciones delegadas (responsabilidad).',
  dt: 'Tener a mano una tabla con las 12 responsabilidades de 4.3.3 y, al lado de cada una, el documento donde queda la evidencia de que la DT la ejerce.',
  con: [['1.2', 'La DT integra la gerencia del sistema: 1.2.5.a.'], ['8.2', 'Reingreso de devoluciones: 8.2.4.c.'], ['8.4', 'La DT notifica ilegítimos: 8.4.2.'], ['9.2', 'Autoinspecciones programadas.']],
  iso: '5.1 · 5.3'
};

GUIA.secs['4.4'] = {
  idea: 'Todo el personal recibe entrenamiento inicial y continuo en BPD según un plan, con registro. Quien maneja productos especiales recibe entrenamiento específico.',
  porque: 'El inspector le pregunta al operario, no al manual.',
  pide: [
    ['Entrenamiento inicial y continuo en BPD para todo el personal, según un plan previo y registrado.', '4.4.1'],
    ['Entrenamiento específico para quien manipula citostáticos, radiactivos, estupefacientes, psicotrópicos, termolábiles y otros de manejo diferencial.', '4.4.2']
  ],
  evid: [['Plan anual de entrenamiento aprobado por la DT.', '4.4.1 · 4.3.3.k'], ['Registros de asistencia, contenido y evaluación.', '4.4.1'], ['Registros de entrenamiento específico por producto especial.', '4.4.2']],
  check: [
    ['¿Existe un plan de entrenamiento inicial y continuo aprobado?', '4.4.1', 'Plan anual firmado por la DT', 'M'],
    ['¿Los entrenamientos están registrados (fecha, tema, asistentes, evaluación)?', '4.4.1', 'Registros de capacitación', 'M'],
    ['¿El personal nuevo recibió entrenamiento inicial antes de operar?', '4.4.1', 'Legajo de un ingreso reciente', 'M'],
    ['¿Quien manipula termolábiles, psicotrópicos o citostáticos tiene entrenamiento específico?', '4.4.2', 'Registros específicos por persona', 'C'],
    ['¿El personal responde correctamente preguntas básicas de su tarea?', '4.4.1', 'Entrevista en el puesto', 'M']
  ],
  preg: [['¿Qué capacitación recibió este año? ¿Le tomaron evaluación?', '4.4.1'], ['¿Qué hace si se rompe un frasco de un citostático?', '4.4.2 · 5.3.6'], ['Muéstreme el plan de capacitación y cuánto se cumplió.', '4.4.1']],
  err: [['Registro de asistencia sin contenido ni evaluación.', '4.4.1'], ['Plan anual que no cubre a choferes ni personal de limpieza.', '4.4.1'], ['Personal de frío sin capacitación específica.', '4.4.2']],
  ej: 'El plan anual incluye BPD general para todos, cadena de frío para depósito y choferes, control especial para quienes preparan psicotrópicos y derrames para todo el depósito. Cada módulo cierra con una evaluación de 10 preguntas y aprobación con 7.',
  dt: 'Medir la eficacia: el porcentaje del plan cumplido y la nota media son buenos indicadores para la revisión por la dirección.',
  con: [['4.3', 'La DT aprueba el plan: 4.3.3.k.'], ['3.3', 'Se capacita en los POE vigentes.'], ['5.3', 'Derrames: 5.3.6.']],
  iso: '7.2 · 7.3'
};

GUIA.caps[5] = {
  short: 'Instalaciones y equipos', fase: 'recursos',
  resumen: 'Locales diseñados para conservar, áreas identificadas y segregadas, limpieza y seguridad, mapeo y monitoreo continuo de temperatura con equipos calibrados, cadena de frío con respaldo eléctrico, sistemas informatizados validados y calificaciones por riesgo.',
  lema: 'EL DEPÓSITO CONSERVA O DESTRUYE',
  intro: 'Es el capítulo más extenso: 45 incisos. Abarca el edificio, la limpieza, el control de temperatura, las heladeras, el software y las calificaciones. Es donde las inspecciones encuentran más hallazgos.',
  ejemplo: [
    'Mapeo térmico de verano e invierno del depósito antes de usarlo; sensores en los puntos críticos.',
    'Registradores calibrados anualmente por laboratorio acreditado, con alarma probada.',
    'Cámara de frío con generador, conexión exclusiva y mantenimiento preventivo.',
    'Sectores identificados: cuarentena, no conformes, devoluciones, vencidos, control especial con llave.'
  ],
  pasos: [
    { ref: '5.2', t: 'Diseñar y segregar áreas', produce: 'Locales aptos, con áreas identificadas, segregadas y de acceso restringido.', quien: 'Dirección con la DT.', evid: 'Plano con sectores y control de accesos.' },
    { ref: '5.3', t: 'Limpiar y proteger', produce: 'Áreas limpias, plagas controladas, incendio y derrames previstos.', quien: 'Depósito y contratados.', evid: 'Registros de limpieza, plagas, matafuegos y kit de derrames.' },
    { ref: '5.4.1', t: 'Mapear la temperatura', produce: 'Zonas aptas y puntos críticos identificados.', quien: 'Calidad.', evid: 'Informe de mapeo térmico.' },
    { ref: '5.4.2', t: 'Monitorear y alarmar', produce: 'Monitoreo continuo, calibrado, verificado y con alarma testeada.', quien: 'Calidad y depósito.', evid: 'Registros, certificados de calibración, pruebas de alarma.' },
    { ref: '5.5', t: 'Asegurar la cadena de frío', produce: 'Equipos exclusivos con generador y mantenimiento.', quien: 'Mantenimiento y DT.', evid: 'Plan de mantenimiento y registros.' },
    { ref: '5.6', t: 'Validar el software', produce: 'Sistema validado, con accesos, backup y recuperación.', quien: 'Sistemas con Calidad.', evid: 'Validación, descripción, backups.' },
    { ref: '5.7', t: 'Calificar por riesgo', produce: 'Calificaciones y validaciones definidas por análisis de riesgo.', quien: 'Calidad.', evid: 'Plan maestro e informes.' }
  ],
  sale: [
    { t: 'Las zonas aptas del mapeo definen dónde se almacena', de: '5.4.1', ref: '6.3.1' },
    { t: 'Los desvíos de temperatura se investigan como desvíos del sistema', de: '5.4.5', ref: '1.2.8 e)' },
    { t: 'Los materiales de frío se usan en la preparación de pedidos', de: '5.5.6', ref: '6.6.2' }
  ],
  flujo: { titulo: 'Qué hacer ante una alarma de temperatura', pasos: [
    ['Atendé la alarma y verificá el valor en el registrador', '5.4.4'],
    ['Si el equipo falló, trasladá los productos a otro equipo apto', '5.2.2 · 1.2.8 i)'],
    ['Identificá y segregá los productos expuestos hasta evaluar', '5.2.8'],
    ['Investigá y registrá la causa y la corrección', '5.4.5'],
    ['Consultá al titular por la estabilidad si hubo excursión', '6.1'],
    ['Abrí RNC/CAPA y evaluá si hace falta recalificar', '1.2.8 f) · 5.7.3']
  ], pregunta: '¿Falló el sistema de alarma?', si: 'Verificación diaria de máx./mín. hasta repararlo (5.4.4.a)', no: 'Cerrá el desvío' },
  actividad: { q: 'Vas a habilitar un depósito nuevo en una sucursal. Listá, en orden, lo que el capítulo 5 te exige antes de guardar el primer medicamento.', a: 'Locales diseñados y con equipamiento para desvíos de temperatura (5.2.1-5.2.2), sectores identificados y segregados (5.2.7-5.2.8), control de plagas (5.2.5), seguridad e incendio (5.3.4-5.3.5), kit de derrames (5.3.6), mapeo térmico inicial en condiciones representativas (5.4.1), sensores ubicados según el mapeo (5.4.1.a), registradores calibrados (5.4.2), alarma probada (5.4.4), validación del sistema informático si cambia (5.6.1) y análisis de riesgo de calificaciones (5.7.1).' }
};

GUIA.secs['5.1'] = {
  idea: 'Áreas, instalaciones y equipos adecuados para conservar y distribuir correctamente.',
  porque: 'La infraestructura es el primer control de calidad de un distribuidor.',
  con: [['5.2', 'Requisitos de los locales.'], ['5.4', 'Control ambiental.']],
  iso: '7.1.3 · 7.1.4'
};

GUIA.secs['5.2'] = {
  idea: 'Locales diseñados para mantener las condiciones de almacenamiento, con capacidad, luz sin sol directo, control de plagas, superficies lisas, áreas identificadas y de acceso restringido, sectores segregados, recepción protegida y separada de expedición.',
  porque: 'Un depósito desordenado o mal segregado genera mezclas, errores y productos fuera de condición.',
  pide: [
    ['Locales que mantengan las condiciones de almacenamiento en todo momento y con equipamiento ante desvíos de temperatura.', '5.2.1 · 5.2.2'],
    ['Capacidad para almacenamiento racional y libre circulación.', '5.2.3'],
    ['Iluminación adecuada sin sol directo sobre los medicamentos; seguridad del personal.', '5.2.4'],
    ['Diseño contra plagas y programa preventivo de control.', '5.2.5'],
    ['Superficies lisas, lavables, sin roturas ni desprendimiento de polvo.', '5.2.6'],
    ['Áreas identificadas con acceso solo de personal autorizado; separación electrónica validada si reemplaza a la física.', '5.2.7'],
    ['Sectores segregados e identificados para no aptos y pendientes de evaluación.', '5.2.8'],
    ['Depósitos dedicados para productos con autorización local o en investigación clínica.', '5.2.8.a'],
    ['Condiciones especiales controladas durante todo el proceso; control especial en áreas de acceso restringido.', '5.2.8.b · 5.2.8.c'],
    ['Recepción protegida del clima, separada de expedición.', '5.2.9 · 5.2.10'],
    ['Áreas de descanso y sanitarios separados del almacenamiento.', '5.2.11']
  ],
  evid: [['Plano con sectores identificados.', '5.2.7 · 5.2.8'], ['Contrato e informes del control de plagas con plano de cebaderas.', '5.2.5'], ['Control de accesos (llaves, registros, permisos).', '5.2.7 · 5.2.8.c']],
  check: [
    ['¿Hay incidencia directa de luz solar sobre los medicamentos?', '5.2.4', 'Recorrida en horas de sol; ventanas y claraboyas', 'C'],
    ['¿Existe un programa preventivo de control de plagas vigente?', '5.2.5', 'Contrato, plano de cebos, informes de visita', 'M'],
    ['¿Pisos, paredes y techos son lisos, lavables y sin desprendimientos?', '5.2.6', 'Recorrida', 'm'],
    ['¿Las áreas de almacenamiento están identificadas y con acceso restringido?', '5.2.7', 'Señalización y control de accesos', 'M'],
    ['¿Hay sectores segregados e identificados para no conformes, devoluciones, vencidos y cuarentena?', '5.2.8', 'Recorrida por sectores', 'C'],
    ['¿Psicotrópicos y estupefacientes están en área de acceso restringido?', '5.2.8.c', 'Armario/sector con llave y registro', 'C'],
    ['¿La recepción protege del clima y está separada de la expedición?', '5.2.9 · 5.2.10', 'Recorrida', 'M'],
    ['¿Hay capacidad suficiente y libre circulación?', '5.2.3', 'Pasillos libres, sin cajas en el piso', 'M'],
    ['¿Las áreas de descanso y sanitarios no comunican con el almacenamiento?', '5.2.11', 'Plano y recorrida', 'm']
  ],
  preg: [['¿Dónde ponen un producto que llega dañado?', '5.2.8'], ['¿Quién tiene llave del sector de psicotrópicos?', '5.2.8.c'], ['Muéstreme el último informe del control de plagas.', '5.2.5']],
  err: [['Sol directo de una claraboya sobre estanterías.', '5.2.4'], ['Sector "no conformes" que es un rincón sin identificación.', '5.2.8'], ['Cajas en el piso por falta de capacidad.', '5.2.3 · 6.3.5']],
  ej: 'Las claraboyas se cubren con film; el sector de devoluciones tiene cerramiento con cartel y llave; los psicotrópicos están en una jaula con llave en poder de la DT y su suplente.',
  dt: 'Recorrer el depósito con un plano en la mano una vez por mes: la mayoría de los hallazgos de 5.2 se ven a simple vista.',
  con: [['5.4', 'Condiciones de temperatura.'], ['6.4', 'No conformes en áreas segregadas.'], ['8.2', 'Devoluciones segregadas.']],
  iso: '7.1.3 · 7.1.4'
};

GUIA.secs['5.3'] = {
  idea: 'Todo limpio, ordenado y seco, con limpieza registrada, desechos seguros, seguridad del depósito, prevención de incendios y kit de derrames.',
  porque: 'Suciedad, plagas y derrames contaminan productos y ponen en riesgo al personal.',
  pide: [
    ['Áreas limpias, ordenadas, secas y libres de elementos extraños.', '5.3.1'],
    ['Limpieza con la frecuencia necesaria y registrada según POE.', '5.3.2'],
    ['Eliminación segura e higiénica de desechos.', '5.3.3'],
    ['Seguridad de los depósitos para productos y personal.', '5.3.4'],
    ['Prevención y combate de incendios con sistemas o equipamiento.', '5.3.5'],
    ['Materiales para derrames, en especial citostáticos, hormonales, betalactámicos, radiofármacos y anestésicos inhalatorios.', '5.3.6']
  ],
  evid: [['POE y registros de limpieza.', '5.3.2'], ['Matafuegos con carga vigente y plan de evacuación.', '5.3.5'], ['Kit de derrames completo e instructivo.', '5.3.6']],
  check: [
    ['¿Las áreas están limpias, ordenadas, secas y sin elementos extraños?', '5.3.1', 'Recorrida', 'M'],
    ['¿La limpieza se registra según el POE?', '5.3.2', 'Registros al día con firma', 'M'],
    ['¿Hay medidas de seguridad del depósito (accesos, alarma, vigilancia)?', '5.3.4', 'Recorrida y POE', 'M'],
    ['¿Los equipos contra incendio están vigentes y accesibles?', '5.3.5', 'Tarjetas de matafuegos', 'M'],
    ['¿Hay kit de derrames completo y el personal sabe usarlo?', '5.3.6', 'Kit e instructivo; preguntar a un operario', 'M']
  ],
  preg: [['Muéstreme el kit de derrames. ¿Qué tiene adentro?', '5.3.6'], ['¿Cada cuánto se limpia el depósito y dónde se registra?', '5.3.2']],
  err: [['Kit de derrames incompleto o vencido.', '5.3.6'], ['Matafuegos vencidos u obstruidos por mercadería.', '5.3.5'], ['Registros de limpieza completos por adelantado.', '5.3.2 · 3.4.1']],
  ej: 'El kit de derrames tiene guantes de nitrilo, barbijo, antiparras, material absorbente, bolsas rotuladas y el instructivo; se revisa mensualmente con un checklist.',
  dt: 'Incluir el uso del kit de derrames en el plan de capacitación con una práctica.',
  con: [['5.2', 'Control de plagas: 5.2.5.'], ['4.4', 'Entrenamiento específico: 4.4.2.']],
  iso: '7.1.3 · 7.1.4'
};

GUIA.secs['5.4'] = {
  idea: 'Mapear la temperatura antes de usar el área, ubicar sensores en los puntos críticos, monitorear en forma continua con registradores calibrados anualmente por laboratorio acreditado, verificar registros, tener alarma probada e investigar cada desvío.',
  porque: 'Es el control que más pesa en la conservación y el que más evidencia objetiva genera.',
  pide: [
    ['Registro inicial de temperatura (mapeo) en condiciones representativas antes de usar el área.', '5.4.1'],
    ['Ubicar los registradores según las zonas de mayor fluctuación y puntos críticos.', '5.4.1.a'],
    ['Repetir el mapeo tras evaluación de riesgos o modificaciones importantes.', '5.4.1.b'],
    ['Monitoreo continuo de áreas y equipos frigoríficos con registradores calibrados por laboratorio acreditado, trazables.', '5.4.2'],
    ['Calibración al menos anual; toda extensión justificada por análisis de riesgo.', '5.4.2.a'],
    ['Verificación de registros por personal responsable en intervalos definidos; registros manuales solo como complemento.', '5.4.3 · 5.4.3.a'],
    ['Sistema de alarma efectivo y testeado periódicamente.', '5.4.4'],
    ['Si falla la alarma, verificación diaria de máximas y mínimas hasta restablecerla.', '5.4.4.a'],
    ['Investigar, subsanar y registrar las causas de cada desvío.', '5.4.5']
  ],
  evid: [['Informe de mapeo térmico con plano de sensores.', '5.4.1'], ['Certificados de calibración vigentes de laboratorio acreditado.', '5.4.2 · 5.4.2.a'], ['Registros de verificación periódica firmados.', '5.4.3'], ['Registros de prueba de alarmas.', '5.4.4'], ['Registros de desvíos con investigación.', '5.4.5']],
  check: [
    ['¿Existe mapeo térmico del área en condiciones representativas?', '5.4.1', 'Informe con fechas, condiciones y resultados', 'C'],
    ['¿Los sensores están ubicados en los puntos críticos que surgieron del mapeo?', '5.4.1.a', 'Comparar plano de sensores con el informe', 'M'],
    ['¿Se repitió el mapeo tras cambios importantes en la instalación o la climatización?', '5.4.1.b', 'Control de cambios y mapeo posterior', 'M'],
    ['¿El monitoreo es continuo en áreas y equipos frigoríficos?', '5.4.2', 'Registros sin huecos', 'C'],
    ['¿Los registradores están calibrados por laboratorio acreditado, con frecuencia al menos anual?', '5.4.2 · 5.4.2.a', 'Certificados vigentes con acreditación', 'C'],
    ['¿Los registros se verifican por personal responsable en intervalos definidos?', '5.4.3', 'Firma de verificación', 'M'],
    ['¿La alarma funciona y se prueba periódicamente?', '5.4.4', 'Registro de pruebas; probar en el momento', 'C'],
    ['¿Los desvíos se investigan, se corrigen y se registran?', '5.4.5', 'Registros de excursiones con investigación', 'C']
  ],
  preg: [['Muéstreme el mapeo térmico. ¿En qué estación se hizo? ¿Dónde está el punto más caliente?', '5.4.1'], ['¿Cuándo vence la calibración de este registrador? ¿Quién la hizo y está acreditado?', '5.4.2'], ['Hagamos sonar la alarma. ¿Quién recibe el aviso fuera de horario?', '5.4.4'], ['Este pico de 27 °C del mes pasado, ¿cómo se investigó?', '5.4.5']],
  err: [['Mapeo hecho una sola vez y nunca repetido tras ampliar el depósito.', '5.4.1.b'], ['Certificado de calibración de un laboratorio no acreditado.', '5.4.2'], ['Alarma que avisa a un celular que nadie atiende de noche.', '5.4.4'], ['Excursiones registradas sin investigación.', '5.4.5']],
  ej: 'El depósito tiene 12 sensores ubicados según el mapeo de enero (verano) y julio (invierno). La plataforma envía alarmas a la DT y al responsable de guardia; la prueba de alarma se hace el primer lunes de cada mes y se registra.',
  dt: 'Revisar semanalmente el reporte de excursiones y firmar la verificación: así se cumple 5.4.3 y se detectan tendencias.',
  con: [['5.7', 'El mapeo es parte de la calificación.'], ['1.5', 'La extensión de la calibración exige análisis de riesgo.'], ['1.2', 'Cada desvío se trata como desvío del sistema.']],
  iso: '7.1.4 · 7.1.5'
};

GUIA.secs['5.5'] = {
  idea: 'Los equipos de frío mantienen la temperatura requerida, son de uso exclusivo, tienen generador, conexión eléctrica exclusiva y mantenimiento preventivo. Hay materiales para preparar pedidos de frío.',
  porque: 'Un corte de luz de pocas horas puede inutilizar todo el stock refrigerado.',
  pide: [
    ['Equipos capaces de mantener la temperatura, con espacio y circulación de aire frío.', '5.5.1'],
    ['Funcionamiento permanente, red eléctrica y respaldo por generador.', '5.5.2'],
    ['Conexión eléctrica exclusiva por equipo.', '5.5.3'],
    ['Uso exclusivo para productos farmacéuticos, secos e higiénicos.', '5.5.4'],
    ['Plan de mantenimiento preventivo y registro de verificaciones.', '5.5.5'],
    ['Materiales para preparar pedidos de cadena de frío que mantengan las condiciones en períodos definidos.', '5.5.6']
  ],
  evid: [['Generador con registro de pruebas.', '5.5.2'], ['Plan y registros de mantenimiento preventivo.', '5.5.5'], ['Stock de cajas térmicas y refrigerantes calificados.', '5.5.6']],
  check: [
    ['¿Las heladeras/cámaras mantienen la temperatura con circulación de aire entre productos?', '5.5.1', 'Registros y carga ordenada', 'C'],
    ['¿Hay generador o fuente alternativa y se prueba?', '5.5.2', 'Registro de pruebas del generador', 'C'],
    ['¿Cada equipo tiene conexión eléctrica exclusiva?', '5.5.3', 'Inspección visual (sin zapatillas)', 'M'],
    ['¿Los equipos son de uso exclusivo para productos farmacéuticos (sin alimentos)?', '5.5.4', 'Recorrida', 'C'],
    ['¿Hay plan de mantenimiento preventivo y registro de verificaciones?', '5.5.5', 'Plan y registros', 'M'],
    ['¿Hay materiales calificados para preparar pedidos de frío?', '5.5.6', 'Cajas y refrigerantes con su calificación', 'M']
  ],
  preg: [['¿Cuánto tiempo aguanta la cámara si se corta la luz? ¿Arranca solo el generador?', '5.5.2'], ['Muéstreme el último mantenimiento de esta heladera.', '5.5.5']],
  err: [['Heladera conectada con zapatilla compartida.', '5.5.3'], ['Comida del personal en la heladera de productos.', '5.5.4'], ['Productos pegados al evaporador sin circulación de aire.', '5.5.1']],
  ej: 'Cada heladera tiene un tomacorriente exclusivo identificado, el generador arranca automáticamente y se prueba en carga cada mes, y el service hace mantenimiento semestral con informe.',
  dt: 'La conservación según el titular es responsabilidad de la DT (4.3.3.d): revisar en persona los equipos de frío en cada recorrida.',
  con: [['5.4', 'Monitoreo y alarma de los equipos.'], ['6.6', 'Preparación de pedidos de frío.'], ['10.3', 'Frío en trasbordo.']],
  iso: '7.1.3'
};

GUIA.secs['5.6'] = {
  idea: 'El sistema informático se valida antes de usarlo, está descripto, tiene accesos por usuario autorizado, backup periódico y procedimientos ante fallas y para recuperar datos.',
  porque: 'Recepción, trazabilidad y SNT dependen del sistema: si falla o pierde datos, se pierde el rastreo.',
  pide: [
    ['Validación o verificación previa que demuestre resultados precisos, coherentes y reproducibles.', '5.6.1'],
    ['Descripción detallada del sistema y sus interfaces.', '5.6.2'],
    ['Datos ingresados o modificados solo por personal autorizado, con seguridad física o electrónica.', '5.6.3'],
    ['Copias de seguridad en intervalos regulares.', '5.6.4'],
    ['Procedimientos ante fallas y para recuperar datos.', '5.6.5']
  ],
  evid: [['Informe de validación del sistema.', '5.6.1'], ['Descripción del sistema y diagrama de interfaces (ERP, SNT, registradores).', '5.6.2'], ['Matriz de usuarios y permisos.', '5.6.3'], ['Registro de backups y prueba de restauración.', '5.6.4 · 5.6.5']],
  check: [
    ['¿El sistema informatizado fue validado o verificado antes de usarse?', '5.6.1', 'Informe de validación', 'M'],
    ['¿Hay descripción del sistema y de su relación con otros sistemas?', '5.6.2', 'Documento descriptivo', 'm'],
    ['¿Solo personal autorizado carga o modifica datos, con usuarios individuales?', '5.6.3', 'Matriz de permisos; sin usuarios compartidos', 'M'],
    ['¿Se hacen copias de seguridad periódicas?', '5.6.4', 'Registro de backups', 'M'],
    ['¿Existe procedimiento ante fallas y de recuperación de datos, y se probó?', '5.6.5', 'POE y prueba de restauración', 'M']
  ],
  preg: [['Si se cae el sistema, ¿cómo siguen recibiendo y despachando?', '5.6.5'], ['¿Quién puede modificar un lote ya recibido?', '5.6.3'], ['¿Cuándo probaron restaurar un backup?', '5.6.4']],
  err: [['Usuarios genéricos compartidos en depósito.', '5.6.3'], ['Backups que nunca se probaron restaurar.', '5.6.4'], ['Actualización de versión del software sin validación ni control de cambios.', '5.6.1 · 1.2.7']],
  ej: 'Cada actualización del ERP pasa por control de cambios con un set de pruebas (recepción, lote, vencimiento, remito, informe al SNT) y la firma de Calidad antes de pasar a producción.',
  dt: 'La separación electrónica de áreas (por ejemplo, cuarentena virtual) solo vale si está validada (5.2.7).',
  con: [['5.2', 'Separación electrónica validada.'], ['6.8', 'Informes al SNT por interfase.'], ['1.2', 'Control de cambios.']],
  iso: '7.1.3 · 7.5.3'
};

GUIA.secs['5.7'] = {
  idea: 'El distribuidor decide por análisis de riesgo documentado qué calificar y validar, informa resultados y desvíos, y considera revalidar tras reparaciones.',
  porque: 'Calificar demuestra que el depósito, la cámara o la caja térmica hacen lo que se supone.',
  pide: [
    ['Identificar las calificaciones o validaciones necesarias y su alcance por análisis de riesgo documentado.', '5.7.1'],
    ['Informes con resumen de resultados y comentarios de cada desvío.', '5.7.2'],
    ['Considerar revalidación tras reparación o mantenimiento, justificada por riesgo.', '5.7.3']
  ],
  evid: [['Plan maestro de validación o análisis de riesgo de calificaciones.', '5.7.1'], ['Informes de calificación (depósito, cámara, cajas térmicas, vehículos).', '5.7.2'], ['Decisiones de revalidación justificadas.', '5.7.3']],
  check: [
    ['¿Hay un análisis de riesgo documentado que define qué se califica o valida?', '5.7.1', 'Plan maestro o análisis', 'M'],
    ['¿Los informes de calificación resumen resultados y comentan cada desvío?', '5.7.2', 'Informes', 'M'],
    ['¿Tras reparaciones o mantenimientos se evaluó la revalidación?', '5.7.3', 'Registro de la decisión', 'M']
  ],
  preg: [['¿Qué calificaron y por qué eso y no otra cosa?', '5.7.1'], ['Cambiaron el compresor de la cámara: ¿la recalificaron?', '5.7.3']],
  err: [['Cajas térmicas usadas sin calificación de tiempo de autonomía.', '5.7.1 · 6.6.2'], ['Reparación de la cámara sin evaluación de revalidación.', '5.7.3']],
  ej: 'Tras cambiar el compresor de la cámara, Calidad evalúa el riesgo: el equipo se reemplazó por uno equivalente, pero cambia el ciclo de frío; se decide un mapeo corto de 72 h vacío y con carga antes de volver a usarla.',
  dt: 'Calificar las cajas térmicas en condiciones de verano extremo de la ruta más larga: es la prueba que más pide el inspector.',
  con: [['5.4', 'El mapeo térmico es una calificación.'], ['1.5', 'Base del análisis de riesgo.'], ['10.4', 'Calificación del embalaje.']],
  iso: '7.1.5 · 8.5.1 f)'
};

GUIA.caps[6] = {
  short: 'Operaciones', fase: 'operacion',
  resumen: 'El recorrido físico del medicamento: recepción, almacenamiento, no conformes, preparación (también de frío), despacho e informes al SNT. Integridad e identidad intactas en cada paso.',
  lema: 'DEL MUELLE AL REMITO',
  intro: 'Es la operación diaria. Cada paso tiene sus controles y registros: qué se verifica al recibir, cómo se ordena el stock, qué pasa con un vencido, qué lleva un remito y cómo se informa al SNT.',
  ejemplo: [
    'Recepción: se verifica pedido, proveedor aprobado, documentación y embalaje; prioridad a frío.',
    'Almacenamiento: por lote y vencimiento, sin contacto con piso ni paredes.',
    'Preparación: frío programado, cajas calificadas, documentación en cada envío.',
    'Despacho y SNT: remito con lote y domicilio habilitado; informe en tiempo real.'
  ],
  pasos: [
    { ref: '6.2', t: 'Recibir', produce: 'Producto verificado y registrado en el sistema.', quien: 'Recepción.', evid: 'Registro informatizado de recepción (6.2.6).' },
    { ref: '6.3', t: 'Almacenar', produce: 'Stock ordenado por lote y vencimiento, inventariado.', quien: 'Depósito.', evid: 'Inventarios y registros de vencidos.' },
    { ref: '6.4', t: 'Segregar no conformes', produce: 'No conformes aislados y destino registrado.', quien: 'Depósito con DT.', evid: 'Registro de no conformes y destrucciones.' },
    { ref: '6.5', t: 'Preparar pedidos', produce: 'Envío acondicionado con su documentación.', quien: 'Preparación.', evid: 'Remito y control de preparación.' },
    { ref: '6.7', t: 'Despachar', produce: 'Entrega a destinatario habilitado con documentación completa.', quien: 'Expedición.', evid: 'Factura/remito con datos mínimos.' },
    { ref: '6.8', t: 'Informar al SNT', produce: 'Movimientos informados en tiempo real.', quien: 'Administración / sistemas.', evid: 'Transacciones del SNT.' }
  ],
  sale: [
    { t: 'El transporte mantiene las condiciones del envío', de: '6.5.2', ref: '10.2.1' },
    { t: 'Las devoluciones vuelven por el capítulo 8', de: '6.7', ref: '8.2' },
    { t: 'Los registros de despacho permiten el retiro de mercado', de: '6.7.2', ref: '8.3.2' }
  ],
  flujo: { titulo: 'Recepción de una entrega', pasos: [
    ['¿Es lo pedido y viene de un proveedor aprobado con su documentación?', '6.2.1'],
    ['Priorizá frío y control especial', '6.2.2'],
    ['Verificá embalajes y correspondencia con la documentación', '6.2.4'],
    ['Si el transporte no fue adecuado, contactá al proveedor y registrá la medida', '6.2.3'],
    ['Registrá en el sistema: fecha, cantidad, producto, presentación, proveedor, lote y documentación', '6.2.6'],
    ['No lo pases a distribuible hasta tener control y liberación', '6.2.4']
  ], pregunta: '¿Se detecta daño después de recibir?', si: 'Identificá, aislá y comunicá por escrito al remitente (6.2.5)', no: 'Producto disponible' },
  actividad: { q: 'Llega un pedido de vacunas con el indicador de temperatura activado y el chofer apurado para irse. ¿Qué hacés según la norma?', a: 'Prioridad al producto de frío (6.2.2); el transporte no fue adecuado: contactar al proveedor y registrar la medida en base a análisis de riesgo (6.2.3). Recibir en cuarentena, segregado e identificado (5.2.8), sin pasarlo a distribuible (6.2.4) hasta que el titular evalúe la estabilidad. Registrar todo en la recepción (6.2.6).' }
};

GUIA.secs['6.1'] = {
  idea: 'Toda operación mantiene la integridad e identidad del producto y sigue las indicaciones del titular y las BPD.',
  porque: 'La droguería manipula, no transforma: el producto tiene que salir igual que como entró.',
  con: [['6.2', 'Recepción.'], ['6.3', 'Almacenamiento.']],
  iso: '8.1 · 8.5.4'
};

GUIA.secs['6.2'] = {
  idea: 'Al recibir se verifica que sea lo pedido, de proveedor aprobado, con documentación y sin daño; se prioriza frío y control especial; se registra en el sistema con datos mínimos y no se distribuye hasta liberar.',
  porque: 'La recepción es la última barrera antes de que un producto dañado o ilegítimo entre al stock.',
  pide: [
    ['Asegurar que lo recibido sea lo solicitado, de proveedor aprobado, con documentación de procedencia y sin daños visibles.', '6.2.1'],
    ['Tratamiento prioritario a productos con condiciones especiales.', '6.2.2'],
    ['Si el transporte no fue adecuado, contactar al proveedor y registrar la medida en base a análisis de riesgo.', '6.2.3'],
    ['Examinar embalajes y documentación; no transferir a distribución sin control y liberación del titular cuando corresponda.', '6.2.4'],
    ['Daños detectados después de recibir: identificar, aislar y comunicar por escrito al remitente.', '6.2.5'],
    ['Registro de recepción informatizado con fecha, cantidad, producto, presentación, proveedor, lote y documentación.', '6.2.6']
  ],
  evid: [['POE de recepción.', '6.2'], ['Registro informatizado de recepción con los 7 datos mínimos.', '6.2.6'], ['Registros de incidencias de transporte comunicadas al proveedor.', '6.2.3 · 6.2.5']],
  check: [
    ['¿Se verifica que el proveedor esté aprobado y que la mercadería tenga su documentación?', '6.2.1', 'Observar una recepción', 'C'],
    ['¿Los productos de frío y control especial se reciben con prioridad?', '6.2.2', 'Tiempo desde la llegada hasta la heladera', 'C'],
    ['¿Se registra la medida tomada cuando el transporte no fue adecuado?', '6.2.3', 'Registro de incidencias', 'M'],
    ['¿Se verifica la integridad de los embalajes y la correspondencia con la documentación?', '6.2.4', 'Observar una recepción', 'M'],
    ['¿Los productos no se distribuyen hasta su control y liberación?', '6.2.4', 'Estado en el sistema (cuarentena/disponible)', 'C'],
    ['¿El registro informatizado incluye fecha, cantidad, producto, presentación, proveedor, lote y documentación?', '6.2.6', 'Consulta en el sistema', 'M']
  ],
  preg: [['Muéstreme la recepción de esta mañana en el sistema.', '6.2.6'], ['¿Cuánto tarda un producto de frío desde el camión a la cámara?', '6.2.2'], ['¿Qué hacen si llega una caja aplastada?', '6.2.5']],
  err: [['Productos de frío que esperan en el muelle mientras se cuenta la mercadería seca.', '6.2.2'], ['Registro de recepción sin lote.', '6.2.6'], ['Mercadería disponible para venta antes de completar el control.', '6.2.4']],
  ej: 'El chofer llega con 20 bultos, 2 refrigerados. Recepción los separa, verifica el indicador de temperatura y los guarda en la cámara en menos de 10 minutos; luego controla el resto, carga los lotes en el sistema y libera el stock.',
  dt: 'Definir en el POE un tiempo máximo de permanencia de productos de frío fuera de la cámara durante la recepción.',
  con: [['2.3', 'Proveedores aprobados.'], ['5.2', 'Áreas de recepción protegidas.'], ['3.4', 'Registros.']],
  iso: '8.4.2 · 8.6'
};

GUIA.secs['6.3'] = {
  idea: 'Almacenar en áreas definidas y señalizadas, ordenadas por lote y vencimiento, sin roturas ni mezclas, sin contacto con piso ni paredes, con inventarios periódicos y vencidos segregados y registrados.',
  porque: 'El orden por vencimiento (FEFO) evita vencidos y el inventario detecta faltantes que pueden esconder desvíos.',
  pide: [
    ['Áreas definidas, de acceso restringido cuando corresponda, señalizadas y separadas de productos que afecten su calidad.', '6.3.1'],
    ['Orden que permita individualizar cada lote y expedirlo preferentemente por vencimiento.', '6.3.2'],
    ['Manipulación que evite roturas, daños, derrames, contaminación y mezclas.', '6.3.3'],
    ['Inventario periódico; discrepancias investigadas, justificadas y registradas.', '6.3.4'],
    ['Sin contacto con piso ni paredes y a distancia adecuada del techo.', '6.3.5'],
    ['Vencidos identificados y segregados, con registro de producto, lote, cantidad, fecha y destino.', '6.3.6']
  ],
  evid: [['Inventarios con análisis de discrepancias.', '6.3.4'], ['Registro de vencidos con destino.', '6.3.6'], ['Sistema con gestión de lotes y vencimientos.', '6.3.2']],
  check: [
    ['¿Cada lote se individualiza y se expide por vencimiento?', '6.3.2', 'Comparar lote en picking con el más próximo a vencer', 'M'],
    ['¿Hay productos mezclados, rotos o derramados?', '6.3.3', 'Recorrida', 'M'],
    ['¿Se hacen inventarios periódicos y se investigan las diferencias?', '6.3.4', 'Último inventario y su análisis', 'M'],
    ['¿Hay productos en contacto con piso o paredes, o muy cerca del techo?', '6.3.5', 'Recorrida', 'M'],
    ['¿Los vencidos están segregados y registrados con su destino?', '6.3.6', 'Sector de vencidos y registro', 'C']
  ],
  preg: [['¿Cómo saben qué lote despachar primero?', '6.3.2'], ['Muéstreme el último inventario y cómo justificaron las diferencias.', '6.3.4'], ['¿Dónde están los vencidos y qué destino tienen?', '6.3.6']],
  err: [['Vencidos en la estantería de distribuibles.', '6.3.6'], ['Diferencias de inventario ajustadas sin investigación.', '6.3.4'], ['Cajas apoyadas directamente en el piso.', '6.3.5']],
  ej: 'El sistema propone el lote de vencimiento más próximo; un reporte mensual lista lo que vence en 90 días y lo pasa a "próximo a vencer". Al vencer, se bloquea automáticamente y se traslada al sector de vencidos.',
  dt: 'El ajuste de inventario de psicotrópicos y estupefacientes merece una investigación firmada por la DT.',
  con: [['5.2', 'Áreas segregadas.'], ['6.4', 'No conformes.'], ['5.4', 'Zonas aptas del mapeo.']],
  iso: '8.5.4'
};

GUIA.secs['6.4'] = {
  idea: 'Los no conformes van a áreas segregadas e identificadas; si se destruyen, se registra y se hace según la normativa de residuos.',
  porque: 'Un no conforme sin segregar puede volver al circuito por error.',
  pide: [['Almacenar no conformes en áreas segregadas e identificadas.', '6.4.1'], ['Registrar la destrucción y hacerla según la normativa de residuos, cuidando el ambiente.', '6.4.2']],
  evid: [['Sector de no conformes identificado.', '6.4.1'], ['Certificados de destrucción de operador habilitado y registro interno.', '6.4.2']],
  check: [
    ['¿Los no conformes están en área segregada e identificada?', '6.4.1', 'Recorrida', 'C'],
    ['¿Las destrucciones están registradas y respaldadas por operador habilitado?', '6.4.2', 'Certificados de destrucción', 'M']
  ],
  preg: [['¿Quién decide que un producto es no conforme y adónde va?', '6.4.1'], ['Muéstreme el último certificado de destrucción.', '6.4.2']],
  err: [['No conformes mezclados con devoluciones pendientes de evaluar.', '6.4.1'], ['Destrucción sin certificado ni registro.', '6.4.2']],
  ej: 'Los no conformes quedan bloqueados en el sistema y físicamente en una jaula con cartel rojo; cada destrucción tiene el manifiesto del operador de residuos y el acta interna con lote y cantidad.',
  dt: 'Firmar el acta de destrucción: confirma la salida del producto de la cadena.',
  con: [['5.2', 'Sectores segregados: 5.2.8.'], ['6.3', 'Vencidos: 6.3.6.'], ['8.4', 'Ilegítimos.']],
  iso: '8.7'
};

GUIA.secs['6.5'] = {
  idea: 'Al preparar pedidos se evita mezclar con productos que afecten la calidad, se acondiciona para mantener la conservación y cada envío lleva su documentación.',
  porque: 'En la preparación convergen categorías distintas: es el punto de mayor riesgo de mezcla y error.',
  pide: [['Evitar despachar con otros productos que afecten la calidad.', '6.5.1'], ['Acondicionar para mantener la conservación durante el transporte.', '6.5.2'], ['Acompañar todos los envíos con su documentación comercial.', '6.5.3']],
  evid: [['POE de preparación con reglas de incompatibilidades.', '6.5.1'], ['Control de preparación (doble control o escaneo).', '6.5'], ['Remito/factura en cada bulto o envío.', '6.5.3']],
  check: [
    ['¿Se evita mezclar medicamentos con productos incompatibles (químicos, alimentos, perfumería)?', '6.5.1', 'Observar la preparación', 'M'],
    ['¿El acondicionamiento mantiene las condiciones de conservación?', '6.5.2', 'Bultos armados', 'M'],
    ['¿Cada envío lleva su documentación comercial?', '6.5.3', 'Revisar bultos listos', 'M']
  ],
  preg: [['¿Cómo evitan que salga un producto equivocado o un lote distinto al facturado?', '6.5'], ['¿Qué productos no pueden ir juntos en un mismo bulto?', '6.5.1']],
  err: [['Medicamentos embalados junto a productos de limpieza.', '6.5.1'], ['Bultos que salen sin remito.', '6.5.3']],
  ej: 'El preparador escanea cada unidad contra el pedido; un segundo operario controla el lote y el estado del bulto; las incompatibilidades están en una tabla pegada en el puesto.',
  dt: 'El error de preparación es un indicador clave: medirlo por cada 1.000 líneas.',
  con: [['6.6', 'Pedidos de frío.'], ['10.4', 'Embalaje y etiquetado.']],
  iso: '8.5.1 · 8.5.4'
};

GUIA.secs['6.6'] = {
  idea: 'Los pedidos de frío se programan para evitar desvíos, se acondicionan con sistemas calificados y, según análisis de riesgo, llevan un registrador de temperatura.',
  porque: 'La preparación es el momento en que el producto refrigerado sale de la cámara: el riesgo es máximo.',
  pide: [['Programar la preparación para evitar desvíos.', '6.6.1'], ['Usar acondicionamiento que mantenga la temperatura en intervalos definidos.', '6.6.2'], ['Evaluar por riesgo si el envío requiere dispositivo de control y registro visible.', '6.6.3']],
  evid: [['POE de preparación de frío con tiempos.', '6.6.1'], ['Calificación de cajas y esquema de refrigerantes.', '6.6.2'], ['Análisis de riesgo sobre uso de registradores.', '6.6.3']],
  check: [
    ['¿La preparación de frío se programa para minimizar el tiempo fuera de cámara?', '6.6.1', 'POE y observación', 'C'],
    ['¿Las cajas y refrigerantes están calificados para el tiempo de la ruta?', '6.6.2', 'Informe de calificación', 'C'],
    ['¿Hay análisis de riesgo para decidir el uso de registradores en envíos?', '6.6.3', 'Documento del análisis', 'M'],
    ['¿Los refrigerantes se acondicionan según lo calificado (sin congelar el producto)?', '6.6.2', 'Observar armado de una caja', 'C']
  ],
  preg: [['¿Cuántas horas aguanta esta caja en verano?', '6.6.2'], ['¿Cuándo ponen registrador y cuándo no? ¿Por qué?', '6.6.3']],
  err: [['Refrigerantes congelados en contacto directo con vacunas.', '6.6.2'], ['Cajas armadas mucho antes de la salida del vehículo.', '6.6.1']],
  ej: 'Los pedidos de frío se arman en los últimos 30 minutos antes de la salida, con refrigerantes acondicionados y separador; las rutas de más de 2 horas llevan registrador.',
  dt: 'La instrucción de armado de cajas debe tener foto y estar en el puesto: es el paso con más variabilidad entre operarios.',
  con: [['5.5', 'Materiales de frío: 5.5.6.'], ['5.7', 'Calificación.'], ['10.2', 'Control durante el transporte.']],
  iso: '8.5.1 · 8.5.4'
};

GUIA.secs['6.7'] = {
  idea: 'Se entrega solo a destinatarios habilitados, con factura o remito que indique fecha, producto, cantidad, lote, razón social y domicilio de entrega; si el producto está en el SNT, además GLN/CUFE y lote o GTIN seriado.',
  porque: 'El remito es la prueba de destino que hace posible un retiro de mercado.',
  pide: [['Entregar solo a destinatarios habilitados o formalmente autorizados, con documentación.', '6.7.1'], ['Factura/remito con fecha, identificación inequívoca, cantidad, lote, razón social y domicilio de entrega.', '6.7.2'], ['Para productos del SNT: GLN/CUFE de origen y destino y lote o GTIN seriado.', '6.7.3']],
  evid: [['Remitos/facturas con los 6 datos mínimos.', '6.7.2'], ['Datos SNT en las transacciones.', '6.7.3']],
  check: [
    ['¿Se despacha solo a destinatarios habilitados?', '6.7.1', 'Muestreo de remitos contra legajos', 'C'],
    ['¿Los remitos o facturas tienen fecha, producto, cantidad, lote, razón social y domicilio de entrega?', '6.7.2', 'Revisar 10 remitos', 'M'],
    ['¿En productos trazables figuran GLN/CUFE y lote o GTIN seriado?', '6.7.3', 'Remitos de productos trazables', 'M']
  ],
  preg: [['Muéstreme un remito de ayer: ¿dónde está el lote?', '6.7.2'], ['¿Cómo saben que este destinatario está habilitado?', '6.7.1']],
  err: [['Remitos sin lote.', '6.7.2'], ['Domicilio de entrega distinto del habilitado.', '6.7.2 · 10.2.3']],
  ej: 'El remito sale del sistema con lote y vencimiento por renglón; los productos trazables imprimen GTIN y serie; el domicilio se toma del legajo del cliente y no puede modificarse en el pedido.',
  dt: 'Revisar que el domicilio de entrega sea siempre el habilitado: es un hallazgo frecuente en clientes con varias sedes.',
  con: [['2.3', 'Destinatarios habilitados.'], ['6.8', 'SNT.'], ['10.2', 'Entrega en domicilio habilitado.'], ['8.3', 'Retiro de mercado.']],
  iso: '8.2 · 8.5.2'
};

GUIA.secs['6.8'] = {
  idea: 'Informar al SNT en tiempo real todos los movimientos de productos alcanzados, también series inutilizadas, robadas o deterioradas. Lo dispensado no vuelve al stock y no se tocan los códigos unívocos.',
  porque: 'El SNT permite a la autoridad seguir cada unidad: un informe tardío rompe la trazabilidad.',
  pide: [
    ['Implementar mecanismos de trazabilidad según la normativa vigente.', '6.8.1'],
    ['Informar en tiempo real todos los movimientos y las series inutilizadas, robadas o deterioradas.', '6.8.2'],
    ['Verificar que la interfase envíe en tiempo real.', '6.8.3'],
    ['No reingresar al stock productos informados como dispensados.', '6.8.4'],
    ['No alterar, remover ni anular etiquetas o códigos unívocos.', '6.8.5']
  ],
  evid: [['Transacciones del SNT con hora coherente con el movimiento físico.', '6.8.2'], ['Verificaciones periódicas de la interfase.', '6.8.3'], ['Informes de series robadas o deterioradas.', '6.8.2']],
  check: [
    ['¿Los movimientos se informan al SNT en tiempo real?', '6.8.2', 'Comparar hora del movimiento con la transacción', 'C'],
    ['¿Se informan series inutilizadas, robadas o deterioradas?', '6.8.2', 'Transacciones de baja', 'M'],
    ['¿Se verifica periódicamente que la interfase funcione en tiempo real?', '6.8.3', 'Registro de verificación', 'M'],
    ['¿Se impide reingresar unidades informadas como dispensadas?', '6.8.4', 'Control en devoluciones', 'C'],
    ['¿Los códigos unívocos están intactos en todo el stock?', '6.8.5', 'Recorrida', 'C']
  ],
  preg: [['Muéstreme en el SNT los movimientos de este GTIN de ayer.', '6.8.2'], ['¿Qué pasa si la interfase se cae?', '6.8.3 · 5.6.5']],
  err: [['Informes al SNT acumulados y enviados al final del día o la semana.', '6.8.2'], ['Etiquetas de trazabilidad tapadas con etiquetas de precio.', '6.8.5']],
  ej: 'Un tablero muestra las transacciones pendientes de informar; si hay pendientes de más de 1 hora, se genera una alerta a sistemas y a la DT.',
  dt: 'La trazabilidad de las unidades es responsabilidad de la DT (4.3.3.f).',
  con: [['6.7', 'Datos SNT en el remito.'], ['8.2', 'Devoluciones de trazables: 8.2.4.b.'], ['5.6', 'Fallas del sistema.']],
  iso: '8.5.2'
};

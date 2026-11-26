/* Contenido transversal */
const EXTRA = {};

/* Términos de uso diario que la norma usa pero no define (se suman a las 25 definiciones oficiales) */
EXTRA.glosario = [
  ['Autoinspección', '1.2.8.j · 9', 'Inspección interna que hace la propia droguería, con personal competente e imparcial, para comprobar el cumplimiento de las BPD. Al menos una por año. Las auditorías externas no la reemplazan.'],
  ['CAPA', '1.2.8.f', 'Acciones correctivas y preventivas. La correctiva elimina la causa de un desvío ocurrido; la preventiva evita que ocurra uno potencial. Se definen con principios de gestión de riesgo.'],
  ['Control de cambios', '1.2.7 · 1.2.8.h', 'Sistema para evaluar, aprobar y registrar antes de implementarlos los cambios en el sistema de calidad y los cambios críticos en los procesos; cuando corresponde, se validan.'],
  ['Desvío', '1.2.8.e', 'Apartamiento de lo establecido por procedimiento. Se documenta e investiga.'],
  ['Director Técnico (DT)', '4.3', 'Profesional farmacéutico a cargo de la dirección técnica. Cumple sus responsabilidades en persona: puede delegar funciones, no responsabilidades.'],
  ['Mapeo térmico', '5.4.1', 'Registro inicial de temperatura de una zona, en condiciones representativas, para demostrar qué áreas son aptas y dónde están los puntos críticos. Se repite tras cambios importantes.'],
  ['POE', '3.3', 'Procedimiento Operativo Estándar: describe en detalle cómo hacer una tarea. En BPD lo aprueba, firma y fecha la DT.'],
  ['Registro en tiempo real', '1.2.8.d · 3.4.1', 'Registro hecho en el momento en que se realiza la actividad, firmado por quien la hace.'],
  ['RNC', '1.2.8.e y f', 'Registro de No Conformidad: documento interno donde se describe un desvío, su causa raíz, la CAPA y la verificación de eficacia. Término interno, no de la norma.'],
  ['SNT', '6.8', 'Sistema Nacional de Trazabilidad. Los movimientos de los productos alcanzados se informan en tiempo real.'],
  ['GLN / CUFE', '6.7.3', 'Códigos de identificación de establecimientos usados en el SNT para el origen y el destino de cada transacción.'],
  ['GTIN seriado', '6.7.3', 'Código global del producto más número de serie: identifica cada unidad trazable.'],
  ['Termolábil', '4.4.2', 'Producto que se altera con la temperatura y requiere cadena de frío o condiciones controladas.'],
  ['Cadena de frío', '5.5 · 6.6', 'Conjunto de equipos, materiales y procedimientos que mantienen un producto refrigerado dentro de su rango en todo momento.'],
  ['Registrador (data logger)', '5.4.2 · 6.6.3', 'Equipo que mide y guarda la temperatura en forma continua. Debe estar calibrado por laboratorio acreditado, al menos una vez al año.'],
  ['Laboratorio acreditado', '5.4.2', 'Laboratorio de calibración con acreditación vigente (en Argentina, por el OAA) que asegura trazabilidad a patrones nacionales o internacionales.'],
  ['Plan de contingencia', '1.2.8.i · 10.3.3', 'Procedimiento para actuar ante cortes de energía, fallas de frío, fallas informáticas, derrames o robos.'],
  ['Producto no conforme', '6.4', 'Producto que no es apto para distribución (dañado, vencido, fuera de condición, retirado). Se segrega e identifica.'],
  ['Simulacro de retiro', '8.3.1', 'Ejercicio que evalúa la eficacia del mecanismo de retiro de mercado. Al menos una vez al año.'],
  ['Habilitación sanitaria', '2.3.2', 'Autorización de la autoridad sanitaria (nacional o jurisdiccional) para que un establecimiento opere con medicamentos.'],
  ['Revisión por la dirección', '1.4', 'Proceso formal y periódico en el que la dirección revisa objetivos, indicadores, normativa y cambios del entorno, y documenta sus decisiones.'],
  ['Acuerdo de calidad', '7.1', 'Acuerdo escrito con un contratado que fija las obligaciones de cada parte respecto de las BPD.'],
  ['Calificación del embalaje', '10.4.2', 'Ensayo que demuestra cuánto tiempo y en qué condiciones extremas una caja con su esquema de refrigerantes mantiene el rango.'],
  ['FEFO', '6.3.2', 'Primero en vencer, primero en salir. La norma pide expedir preferentemente por fecha de vencimiento.']
];

/* Los números de la norma */
EXTRA.numeros = [
  ['6 meses', 'Plazo de adecuación al Anexo I contado desde la vigencia de la disposición.', 'Art. 3°'],
  ['1 vez por año', 'Mínimo de autoinspecciones.', '1.2.8.j'],
  ['1 vez por año', 'Frecuencia mínima de calibración de registradores; extenderla exige análisis de riesgo.', '5.4.2.a'],
  ['1 vez por año', 'Evaluación mínima de la eficacia del retiro de mercado (simulacro).', '8.3.1'],
  ['2 años', 'Conservación mínima de los registros, salvo plazos mayores sanitarios o fiscales.', '3.4.3'],
  ['Diaria', 'Verificación de máximas y mínimas cuando falla la alarma, hasta repararla.', '5.4.4.a'],
  ['Continuo', 'Monitoreo de temperatura de áreas y equipos frigoríficos.', '5.4.2'],
  ['Tiempo real', 'Registros de las actividades e informes al SNT.', '1.2.8.d · 6.8.2'],
  ['Inmediato', 'Notificación de la DT a la autoridad ante ilegítimos; notificación al titular de reclamos de calidad; implementación del retiro.', '8.4.2 · 8.1.3 · 8.3.1'],
  ['7 datos', 'Mínimo del registro de recepción: fecha, cantidad, nombre, presentación, proveedor, lote y documentación.', '6.2.6'],
  ['6 datos', 'Mínimo de la factura/remito: fecha, identificación, cantidad, lote, razón social y domicilio de entrega.', '6.7.2'],
  ['5 condiciones', 'Para reingresar una devolución a stock (embalaje y vigencia, lote enviado, aprobación DT, cadena autorizada, motivo).', '8.2.4'],
  ['12 responsabilidades', 'De la DT y la dirección, de a) a l).', '4.3.3'],
  ['10 resultados', 'Que el sistema de calidad debe asegurar, de a) a j).', '1.2.8'],
  ['25 definiciones', 'Términos definidos por la norma al final del Anexo I.', 'Definiciones']
];

/* Recorridos */
EXTRA.rutas = [
  { id: 'cero', t: 'Empezar de cero', d: 'Si nunca leíste la 2069: lo básico y los diez capítulos en orden, del sistema al transporte.', pasos: ['basico', 'cap-1', 'cap-2', 'cap-3', 'cap-4', 'cap-5', 'cap-6', 'cap-7', 'cap-8', 'cap-9', 'cap-10'] },
  { id: 'inspeccion', t: 'Prepararme para una inspección', d: 'Qué evidencia pide el inspector, qué pregunta y dónde se suelen encontrar hallazgos.', pasos: ['numeros', 'sec-1.2', 'sec-2.3', 'sec-4.3', 'sec-5.4', 'sec-6.2', 'sec-8.2', 'sec-8.3', 'simulacro'] },
  { id: 'autoinspeccion', t: 'Hacer una autoinspección', d: 'El capítulo 9, el checklist completo con registro de hallazgos y el informe listo para copiar.', pasos: ['cap-9', 'sec-9.2', 'checklist', 'mapa'] },
  { id: 'clase', t: 'Dar una capacitación', d: 'Plan de módulos por público, modo clase con diapositivas y examen para evaluar.', pasos: ['capacitacion', 'examen'] },
  { id: 'buscar', t: 'Buscar algo puntual', d: 'Escribí un número (6.2.6) o una palabra (devolución, alarma, remito).', pasos: ['buscar'] }
];

/* Lo básico */
EXTRA.basico = [
  ['Qué es la 2069/2018', 'Disposición ANMAT que aprueba las Buenas Prácticas de Distribución de Medicamentos (Anexo I, IF-2018-09014689-APN-DVPS#ANMAT). Deroga el Anexo I de la Disp. 7439/99 y la Disp. 105/2002 (Art. 2°).'],
  ['A quién alcanza', 'A las empresas habilitadas por las Disp. 7439/99 (distribuidoras y operadores logísticos) y 7038/15 (droguerías con tránsito interjurisdiccional), en todas las actividades de almacenamiento, distribución y transporte, excluida la dispensa al público (Art. 3° y Alcances).'],
  ['Cómo está armada', 'Una disposición de 5 artículos y un Anexo I con introducción, propósito, alcances, 10 capítulos y 25 definiciones. Los capítulos 1 a 5 son la base (sistema, cadena legal, documentación, personal, instalaciones); el 6 y el 10, la operación física; el 7, lo tercerizado; el 8 y el 9, lo que corrige y mejora.'],
  ['«Debe» y «deberá»', 'Marcan obligación. «Puede» y «podrá» marcan una opción (por ejemplo, registros manuales solo como complemento en 5.4.3.a). «Cuando corresponda» y «según análisis de riesgo» exigen una decisión documentada.'],
  ['«Según análisis de riesgo»', 'Aparece en calibraciones extendidas (5.4.2.a), calificaciones (5.7.1), revalidaciones (5.7.3), registradores en envíos de frío (6.6.3), transporte inadecuado (6.2.3), controles en ruta (10.2.6) y auditorías a contratados (7.2.3). En cada caso, el inspector pide ver el análisis.'],
  ['El rol de la DT', 'La norma nombra a la DT en el sistema de calidad (1.2.2, 1.2.5.a), en los POE (3.3.3), en sus 12 responsabilidades (4.3.3), en devoluciones (8.2.4.c), en ilegítimos (8.4.2) y en autoinspecciones (9.2.4). Delega funciones, nunca responsabilidades (4.3.1).'],
  ['Cómo leer esta guía', 'Cada apartado trae el texto oficial completo, una explicación en palabras simples, qué evidencia mostrar, el checklist, lo que pregunta el inspector y los errores típicos. Los puentes a ISO 9001:2015 son orientativos.'],
  ['Lo que esta guía no hace', 'No reemplaza el texto publicado en el Boletín Oficial ni la interpretación de la autoridad. La criticidad de cada ítem del checklist es un criterio orientativo del auditor, no una clasificación oficial.']
];

EXTRA.direccion = [
  ['Qué exige a la dirección', ['Sistema de calidad bajo su responsabilidad y la de la DT, con liderazgo (1.2.2).', 'Recursos suficientes: personal, locales, equipos (1.2.6).', 'Designar al responsable del sistema (1.2.5).', 'Revisión periódica formal, documentada y comunicada (1.4).']],
  ['Qué le van a preguntar', ['Cómo garantiza recursos para la cadena de frío y el monitoreo.', 'Qué decidió en la última revisión del sistema.', 'Cómo se aprueban los cambios críticos.']],
  ['Lo que más se observa', ['Mapeo térmico, calibración y alarmas (5.4).', 'Devoluciones reingresadas sin evidencia (8.2).', 'Registros que no son en tiempo real (1.2.8.d, 3.4.1).', 'Simulacro de retiro no realizado (8.3.1).']]
];

/* Examen: [pregunta, [opciones], índice correcto, explicación, ref, capítulo] */
EXTRA.examen = [
  ['¿Qué normas deroga la Disposición 2069/2018?', ['La Disp. 7038/15 completa', 'El Anexo I de la Disp. 7439/99 y la Disp. 105/2002', 'La Disp. 3475/05', 'La Resolución 538/98'], 1, 'El Art. 2° deroga el Anexo I de la Disp. 7439/99 y la Disp. 105/2002.', 'Art. 2°', 0],
  ['¿Qué plazo dio la norma a las empresas habilitadas para cumplir el Anexo I?', ['30 días', '3 meses', '6 meses desde su vigencia', '1 año'], 2, 'Art. 3°: seis meses contados a partir de su entrada en vigencia.', 'Art. 3°', 0],
  ['¿Qué actividad queda excluida del alcance?', ['El transporte', 'El almacenamiento', 'La dispensa al público', 'La distribución gratuita'], 2, 'Se aplica a almacenamiento, distribución y transporte, excluida la dispensa al público.', 'Alcances', 0],
  ['¿Bajo la responsabilidad de quién debe estar el sistema de calidad?', ['Solo del responsable de calidad', 'De la dirección técnica y de la dirección de la organización', 'De la autoridad sanitaria', 'Del área de compras'], 1, '1.2.2: bajo la responsabilidad de la DT y de la dirección, con liderazgo y compromiso de todo el personal.', '1.2.2', 1],
  ['¿Con qué frecuencia mínima deben hacerse autoinspecciones?', ['Cada 2 años', 'Al menos una vez al año', 'Solo antes de una inspección', 'Cada 6 meses'], 1, '1.2.8.j: al menos una vez al año.', '1.2.8.j', 1],
  ['Según la norma, los registros deben hacerse…', ['al final de la jornada', 'en tiempo real, al momento de realizar la actividad', 'cuando lo pida el supervisor', 'una vez por semana'], 1, '1.2.8.d y 3.4.1: en el momento en que se realiza la tarea.', '1.2.8.d · 3.4.1', 1],
  ['¿Qué debe incluir la revisión del sistema por la dirección?', ['Solo los objetivos comerciales', 'Objetivos, indicadores, normativa nueva y cambios del entorno', 'Solo los reclamos', 'Solo las auditorías externas'], 1, '1.4.1 a) a d).', '1.4.1', 1],
  ['El esfuerzo y la documentación del análisis de riesgo deben ser…', ['iguales para todos los procesos', 'proporcionales al riesgo', 'mínimos siempre', 'aprobados por la autoridad'], 1, '1.5.3.', '1.5.3', 1],
  ['Toda modificación del sistema de calidad debe…', ['comunicarse a ANMAT antes', 'asentarse en el control de cambios y validarse cuando corresponda', 'aprobarse por el personal', 'esperar a la revisión anual'], 1, '1.2.7.', '1.2.7', 1],
  ['¿Se puede entregar sin cargo un medicamento a un establecimiento no autorizado?', ['Sí, si es una muestra', 'Sí, con autorización del DT', 'No, está prohibido a título gratuito u oneroso', 'Sí, si es menos de 10 unidades'], 2, '2.2.1: queda expresamente prohibida la adquisición o entrega, gratuita u onerosa, a no autorizados.', '2.2.1', 2],
  ['¿Cuándo debe evaluarse a proveedores y destinatarios?', ['Después de la primera venta', 'Previo a cualquier transacción', 'Una vez al año', 'Solo si hay reclamo'], 1, '2.3.1.', '2.3.1', 2],
  ['La verificación de habilitaciones debe…', ['hacerse una sola vez', 'registrarse y reevaluarse periódicamente', 'hacerse solo para proveedores', 'delegarse al cliente'], 1, '2.3.2.', '2.3.2', 2],
  ['¿Qué debe tener el establecimiento in situ en todo momento?', ['Copia de la norma', 'Documentación comercial que justifique la procedencia del stock', 'Las habilitaciones de todos los clientes en papel', 'El manual del software'], 1, '2.3.5.', '2.3.5', 2],
  ['Una oferta de un producto a precio desproporcionado debe…', ['aprovecharse', 'recibir especial atención en la evaluación del proveedor', 'informarse al cliente', 'ignorarse'], 1, '2.3.3.b.', '2.3.3.b', 2],
  ['¿Quién aprueba, firma y fecha los procedimientos de BPD?', ['El responsable de depósito', 'El director técnico', 'Recursos humanos', 'El auditor externo'], 1, '3.3.3.', '3.3.3', 3],
  ['Una corrección en un registro debe…', ['taparse con corrector', 'estar fechada, firmada y permitir leer el dato original', 'rehacer la planilla entera', 'hacerse en lápiz'], 1, '3.2.4.', '3.2.4', 3],
  ['¿Por cuánto tiempo mínimo se conservan los registros?', ['1 año', '2 años, salvo requisitos mayores', '5 años', '6 meses'], 1, '3.4.3.', '3.4.3', 3],
  ['¿Qué se hace con los POE reemplazados u obsoletos?', ['Se dejan como referencia en el sector', 'Se quitan de las áreas de trabajo y se archivan', 'Se destruyen sin registro', 'Se envían a ANMAT'], 1, '3.3.4.', '3.3.4', 3],
  ['¿Qué debe describir un POE además de los pasos?', ['El sueldo del operario', 'Propósito, alcance, frecuencia, registros, definiciones y materiales', 'Solo el responsable', 'El costo de la tarea'], 1, '3.3.2.', '3.3.2', 3],
  ['El director técnico puede delegar…', ['responsabilidades y funciones', 'funciones, pero no responsabilidades', 'nada', 'responsabilidades, pero no funciones'], 1, '4.3.1.', '4.3.1', 4],
  ['¿Qué deben tener los puestos clave además de su descripción escrita?', ['Un bono', 'Planes de suplencia', 'Un auditor asignado', 'Firma de ANMAT'], 1, '4.2.2.a.', '4.2.2.a', 4],
  ['¿Quién aprueba el plan de entrenamiento inicial y continuo?', ['Recursos humanos', 'La dirección técnica y la dirección (responsabilidad 4.3.3.k)', 'Cada operario', 'El proveedor'], 1, '4.3.3.k.', '4.3.3.k', 4],
  ['¿Quiénes requieren entrenamiento específico?', ['Solo administrativos', 'Quienes manipulan productos de manejo diferencial (citostáticos, radiactivos, psicotrópicos, termolábiles)', 'Solo la DT', 'Solo choferes'], 1, '4.4.2.', '4.4.2', 4],
  ['¿Qué profesión debe tener quien asume la dirección técnica?', ['Bioquímico', 'Farmacéutico', 'Ingeniero', 'Cualquier profesional'], 1, '4.3.1.', '4.3.1', 4],
  ['¿Qué está prohibido respecto de la luz en el depósito?', ['Luz artificial', 'Incidencia directa de luz solar sobre los medicamentos', 'Luz LED', 'Ventanas'], 1, '5.2.4.', '5.2.4', 5],
  ['Antes de usar una zona de almacenamiento se debe…', ['pintarla', 'registrar la temperatura inicial en condiciones representativas (mapeo)', 'pedir permiso al proveedor', 'nada'], 1, '5.4.1.', '5.4.1', 5],
  ['¿Con qué frecuencia mínima se calibran los registradores de temperatura?', ['Cada 2 años', 'Al menos una vez al año', 'Solo cuando fallan', 'Cada 5 años'], 1, '5.4.2.a: al menos anual; toda extensión justificada por análisis de riesgo.', '5.4.2.a', 5],
  ['¿Quién debe calibrar los registradores?', ['El propio depósito', 'Laboratorios acreditados, con trazabilidad a patrones', 'El proveedor del equipo sin acreditación', 'La DT'], 1, '5.4.2.', '5.4.2', 5],
  ['Si falla el sistema de alarma de temperatura…', ['se espera a la reparación', 'se verifican diariamente las máximas y mínimas hasta restablecerlo', 'se cierra el depósito', 'se avisa a ANMAT'], 1, '5.4.4.a.', '5.4.4.a', 5],
  ['Los registros manuales de temperatura…', ['reemplazan a los registradores', 'solo complementan los datos de los registradores', 'están prohibidos', 'son obligatorios cada hora'], 1, '5.4.3.a.', '5.4.3.a', 5],
  ['Los equipos frigoríficos deben tener…', ['conexión compartida', 'respaldo por generador y conexión eléctrica exclusiva', 'solo batería', 'puerta de vidrio'], 1, '5.5.2 y 5.5.3.', '5.5.2 · 5.5.3', 5],
  ['¿Cuándo se debe repetir el mapeo térmico?', ['Nunca', 'Tras una evaluación de riesgos o modificaciones importantes de la instalación o climatización', 'Cada mes', 'Solo si lo pide ANMAT'], 1, '5.4.1.b.', '5.4.1.b', 5],
  ['La separación electrónica de áreas (por sistema) es válida si…', ['lo decide depósito', 'da seguridad equivalente y está validada', 'nunca', 'tiene contraseña'], 1, '5.2.7.', '5.2.7', 5],
  ['Antes de usar un sistema informatizado se debe…', ['comprarlo', 'demostrar con validación o verificación que da resultados precisos, coherentes y reproducibles', 'capacitar solo a sistemas', 'pedir autorización a ANMAT'], 1, '5.6.1.', '5.6.1', 5],
  ['¿Cómo se define el alcance de las calificaciones y validaciones?', ['Por sorteo', 'Por análisis de riesgo documentado', 'Por el proveedor', 'Todas iguales'], 1, '5.7.1.', '5.7.1', 5],
  ['¿Dónde deben almacenarse psicotrópicos y estupefacientes?', ['Con el resto', 'En áreas de acceso restringido', 'En la oficina de la DT', 'En la heladera'], 1, '5.2.8.c.', '5.2.8.c', 5],
  ['¿Qué datos mínimos lleva el registro de recepción?', ['Solo fecha y proveedor', 'Fecha, cantidad, nombre, presentación, proveedor, lote y documentación', 'Precio y descuento', 'Solo el lote'], 1, '6.2.6.', '6.2.6', 6],
  ['El registro de recepción debe hacerse…', ['en papel', 'mediante sistemas informatizados', 'oralmente', 'al mes'], 1, '6.2.6.', '6.2.6', 6],
  ['Si el transporte de una entrega recibida no fue adecuado…', ['se rechaza sin registro', 'se contacta al proveedor y se registra la medida adoptada en base a un análisis de riesgo', 'se acepta igual', 'se devuelve al chofer'], 1, '6.2.3.', '6.2.3', 6],
  ['Si se detecta daño en el embalaje después de recibir…', ['se vende con descuento', 'se identifica y aísla la carga y se comunica por escrito al remitente', 'se reembala', 'se destruye sin aviso'], 1, '6.2.5.', '6.2.5', 6],
  ['¿Cómo deben expedirse preferentemente los lotes?', ['Por orden de llegada', 'En orden cronológico según su fecha de vencimiento', 'Al azar', 'Por precio'], 1, '6.3.2.', '6.3.2', 6],
  ['Las discrepancias de inventario deben…', ['ajustarse', 'investigarse, justificarse y registrarse', 'ignorarse si son chicas', 'informarse al cliente'], 1, '6.3.4.', '6.3.4', 6],
  ['¿Qué datos debe tener la factura o remito?', ['Fecha, producto, cantidad, lote, razón social y domicilio de entrega', 'Solo el total', 'Solo el producto', 'Precio y vendedor'], 0, '6.7.2.', '6.7.2', 6],
  ['Para productos alcanzados por el SNT, el remito además lleva…', ['el precio', 'GLN/CUFE de origen y destino y lote o GTIN seriado', 'la firma de ANMAT', 'el nombre del chofer'], 1, '6.7.3.', '6.7.3', 6],
  ['¿Cuándo se informan los movimientos al SNT?', ['A fin de mes', 'En tiempo real', 'Semanalmente', 'Cuando hay inspección'], 1, '6.8.2.', '6.8.2', 6],
  ['Un producto informado como dispensado a paciente…', ['puede volver a stock', 'no puede reingresar al stock de productos distribuibles', 'se reetiqueta', 'se devuelve al laboratorio'], 1, '6.8.4.', '6.8.4', 6],
  ['¿Cómo se decide si un envío de frío lleva registrador de temperatura?', ['Siempre lleva', 'Sobre la base de un análisis de riesgo', 'Lo decide el chofer', 'Nunca lleva'], 1, '6.6.3.', '6.6.3', 6],
  ['¿Qué debe existir entre contratante y contratado?', ['Un acuerdo verbal', 'Un acuerdo escrito con las obligaciones de cada parte', 'Nada', 'Una factura'], 1, '7.1.', '7.1', 7],
  ['¿Puede el contratado ceder parte del trabajo a un tercero?', ['Sí, libremente', 'Solo con evaluación y aprobación previa del contratante', 'Sí, si avisa después', 'Nunca, en ningún caso'], 1, '7.2.6.', '7.2.6', 7],
  ['¿Cuándo debe auditarse al contratado?', ['Nunca', 'Al comienzo o ante cambios, según riesgo; y debe poder auditarse en cualquier momento', 'Solo si hay reclamo', 'Cada 5 años'], 1, '7.2.3.', '7.2.3', 7],
  ['Un reclamo relacionado con la calidad del producto debe…', ['archivarse', 'notificarse de inmediato al titular y a la autoridad si se considera pertinente', 'esperar la revisión anual', 'responderse al cliente solamente'], 1, '8.1.3.', '8.1.3', 8],
  ['¿Quién aprueba finalmente el reingreso a stock de una devolución?', ['El vendedor', 'El director técnico', 'El chofer', 'El cliente'], 1, '8.2.4.c.', '8.2.4.c', 8],
  ['Para reingresar una devolución trazable, solo pueden recibirse…', ['cualquier unidad del mismo producto', 'unidades efectivamente enviadas a ese destinatario', 'unidades con precio', 'unidades de otro cliente'], 1, '8.2.4.b.', '8.2.4.b', 8],
  ['Una devolución de un producto de frío puede reingresar si…', ['está cerrada', 'hay documentación fehaciente y registros de que se conservó en límites en todo momento', 'el cliente lo jura', 'vence en más de un año'], 1, '8.2.5.', '8.2.5', 8],
  ['¿Con qué frecuencia mínima se evalúa la eficacia del retiro de mercado?', ['Nunca', 'Al menos una vez al año', 'Cada 3 años', 'Solo cuando hay un retiro real'], 1, '8.3.1.', '8.3.1', 8],
  ['Al finalizar un retiro de mercado se debe…', ['nada', 'consolidar los productos recuperados y emitir un informe final', 'vender lo recuperado', 'llamar al cliente'], 1, '8.3.3.', '8.3.3', 8],
  ['Ante un medicamento sospechoso de falsificación, ¿quién notifica a la autoridad?', ['El vendedor', 'El director técnico, de inmediato', 'El proveedor', 'Nadie'], 1, '8.4.2.', '8.4.2', 8],
  ['¿Las auditorías externas pueden reemplazar a las autoinspecciones?', ['Sí', 'No, pueden ser útiles pero no las reemplazan', 'Sí, si son de una certificadora', 'Solo un año de cada dos'], 1, '9.2.2.', '9.2.2', 9],
  ['¿Quién debe recibir copia del informe de autoinspección?', ['ANMAT', 'La dirección técnica y a quien corresponda', 'Los clientes', 'Nadie'], 1, '9.2.4.', '9.2.4', 9],
  ['¿Qué debe abarcar el programa de autoinspecciones?', ['Solo el depósito', 'Todos los aspectos de las BPD y el cumplimiento de normas, directrices y procedimientos', 'Solo la documentación', 'Solo el transporte'], 1, '9.2.1.', '9.2.1', 9],
  ['¿Dónde deben efectuarse las entregas?', ['Donde pida el cliente', 'En el domicilio habilitado, coincidente con la documentación comercial y de transporte', 'En la sucursal más cercana', 'En el depósito del transportista'], 1, '10.2.3.', '10.2.3', 10],
  ['Si un medicamento se dañó durante el transporte…', ['se entrega con aviso', 'no se entrega y retorna para registro y disposición final', 'se entrega con descuento', 'lo decide el cliente'], 1, '10.2.2.', '10.2.2', 10],
  ['¿Qué se exige en un depósito de trasbordo?', ['Nada', 'Tiempo mínimo, acceso restringido, ambiente controlado con monitoreo calibrado y auditorías documentadas', 'Solo un cartel', 'Solo seguro contra robo'], 1, '10.3.1 a 10.3.4.', '10.3', 10],
  ['¿En qué se basa la selección de un contenedor de transporte?', ['En el precio', 'En cantidad, temperaturas extremas previstas, tiempo máximo de transporte y calificación', 'En el color', 'En lo que haya disponible'], 1, '10.4.2.', '10.4.2', 10],
  ['Cuando se usan vehículos no exclusivos para medicamentos…', ['está prohibido', 'deben establecerse procedimientos que garanticen la calidad', 'no hace falta nada', 'se avisa al cliente'], 1, '10.2.7.', '10.2.7', 10],
  ['¿Cómo define la norma «cuarentena»?', ['Período de 40 días', 'Situación en que los productos son aislados a la espera de decisión de aprobación, rechazo o reprocesamiento', 'Depósito de vencidos', 'Área de frío'], 1, 'Definiciones.', 'Definiciones', 0],
  ['Según la norma, «distribución» es…', ['solo el transporte', 'cualquier actividad de tenencia, venta, abastecimiento y expedición de medicamentos, excluida la dispensa', 'la venta al público', 'la fabricación'], 1, 'Definiciones.', 'Definiciones', 0],
  ['Según la norma, «riesgo» es…', ['un peligro', 'la combinación de la probabilidad de que un daño suceda y la gravedad de dicho daño', 'una no conformidad', 'un desvío'], 1, 'Definiciones.', 'Definiciones', 0]
];

/* Simulacro de inspección: lo que pide el inspector */
EXTRA.escenarios = [
  ['Muéstreme el manual de calidad y quién lo aprobó.', '1.2.4', 'Manual vigente con versión, fecha, firma de la dirección y la DT, y mapa de procesos real.', 'Manual genérico o desactualizado.'],
  ['¿Cuál fue el último desvío? Muéstreme la investigación y la CAPA.', '1.2.8.e · 1.2.8.f', 'RNC con descripción, causa raíz, acción, responsable, fecha y verificación de eficacia.', 'Acción sin causa raíz o sin verificación.'],
  ['Muéstreme el último cambio importante y cómo lo aprobaron.', '1.2.7 · 1.2.8.h', 'Registro de control de cambios con evaluación de riesgo, aprobación y validación si correspondía.', 'Cambios hechos sin registro.'],
  ['Deme el acta de la última revisión por la dirección.', '1.4.2', 'Acta con objetivos, indicadores, normativa, cambios del entorno, decisiones y difusión.', 'Acta sin decisiones o de hace más de un año.'],
  ['Elijo este cliente: muéstreme su habilitación y cuándo la verificaron.', '2.3.2', 'Legajo con habilitación vigente, verificación registrada y fecha de reevaluación.', 'Habilitación vencida con ventas posteriores.'],
  ['Este lote del estante: ¿dónde está la factura de compra?', '2.3.5', 'Factura disponible in situ en minutos.', 'Documentación en otra sede.'],
  ['¿Cómo detectan una venta inusual de psicotrópicos?', '2.3.4', 'Criterio escrito, reporte periódico y revisión de la DT.', 'No hay criterio.'],
  ['Muéstreme el POE de recepción en el puesto de recepción.', '3.2.3 · 3.3.3', 'POE vigente, firmado por la DT, accesible en el sector.', 'Versión vieja o ausente.'],
  ['Deme un registro de temperatura de hace 20 meses.', '3.4.3', 'Registro recuperado y legible.', 'Registros eliminados o no recuperables.'],
  ['¿Quién reemplaza al responsable de recepción?', '4.2.2.a', 'Suplente designado por escrito y capacitado en los mismos POE.', 'Suplente no capacitado.'],
  ['Muéstreme el plan de capacitación y su cumplimiento.', '4.4.1 · 4.3.3.k', 'Plan anual firmado por la DT con registros y evaluaciones.', 'Registros solo de asistencia.'],
  ['(Al operario) ¿Qué hace si la heladera marca 9 °C?', '4.4.2', 'El operario describe el POE de desvíos: avisar, trasladar, segregar, registrar.', 'El operario no sabe.'],
  ['Muéstreme el mapeo térmico y dónde está el punto más caliente.', '5.4.1 · 5.4.1.a', 'Informe de verano e invierno y sensores ubicados en los puntos críticos.', 'Sin mapeo o sensores mal ubicados.'],
  ['¿Este registrador está calibrado? ¿Por quién?', '5.4.2 · 5.4.2.a', 'Certificado vigente de laboratorio acreditado, menor a un año.', 'Laboratorio no acreditado o vencido.'],
  ['Hagamos sonar la alarma.', '5.4.4', 'La alarma suena y avisa a quien corresponde; hay registros de pruebas.', 'Alarma que nadie recibe.'],
  ['Este pico de temperatura del mes pasado, ¿cómo se trató?', '5.4.5', 'Desvío investigado, corregido y registrado, con evaluación del producto.', 'Sin investigación.'],
  ['¿Cuánto aguanta la cámara sin luz? ¿Arranca el generador?', '5.5.2', 'Generador con pruebas registradas y procedimiento de contingencia.', 'Sin generador o sin pruebas.'],
  ['Si se cae el sistema, ¿cómo siguen operando?', '5.6.5', 'POE de contingencia informática y prueba de restauración de backup.', 'No hay procedimiento.'],
  ['Hagamos juntos una recepción.', '6.2', 'Verificación de proveedor, documentación, embalaje, prioridad de frío y registro con los 7 datos.', 'Frío esperando en el muelle.'],
  ['Muéstreme el último inventario y cómo justificaron las diferencias.', '6.3.4', 'Inventario con análisis de diferencias firmado.', 'Ajustes sin investigación.'],
  ['¿Dónde están los vencidos y qué destino tienen?', '6.3.6 · 6.4', 'Sector segregado e identificado y registro con destino.', 'Vencidos en estantería.'],
  ['¿Cuántas horas aguanta esta caja térmica en verano?', '6.6.2 · 5.7', 'Calificación de verano con la ruta más larga.', 'Sin calificación.'],
  ['Muéstreme un remito de ayer.', '6.7.2 · 6.7.3', 'Fecha, producto, cantidad, lote, razón social, domicilio y datos SNT.', 'Remito sin lote.'],
  ['Muéstreme en el SNT los movimientos de este GTIN.', '6.8.2', 'Transacciones en tiempo real coherentes con el movimiento físico.', 'Informes acumulados.'],
  ['Muéstreme el contrato y la última auditoría del transportista.', '7.1 · 7.2.3 · 10.2.8', 'Acuerdo de calidad, evaluación y auditoría vigente.', 'Nunca auditado.'],
  ['Muéstreme el último reclamo de calidad.', '8.1.3', 'Registro con investigación y notificación inmediata al titular.', 'Notificación demorada.'],
  ['Tomemos esta devolución reingresada.', '8.2.4 · 8.2.5', 'Las 5 condiciones verificadas, firma de la DT y evidencia de temperatura si es de frío.', 'Reingreso automático.'],
  ['Hagamos un simulacro: se retira el lote que yo elija.', '8.3.1 · 8.3.2', 'El sistema lista los destinatarios en minutos; hay informe del simulacro anual.', 'No hay simulacro o tarda horas.'],
  ['¿Qué hace si aparece un medicamento sospechoso?', '8.4', 'Separar, identificar y notificación inmediata de la DT.', 'Devolverlo al proveedor.'],
  ['Muéstreme el programa y el último informe de autoinspección.', '9.2', 'Programa completo, informe con todas las observaciones, copia a la DT y CAPA.', 'Programa parcial.'],
  ['¿Dónde entregan si el cliente está cerrado?', '10.2.3', 'Retorno y reprogramación: solo domicilio habilitado.', 'Entrega en domicilio alternativo.'],
  ['¿Cuándo se limpió este vehículo?', '10.2.5', 'Registro de limpieza y mantenimiento.', 'Sin registros.']
];

/* Simulacros operativos (ejercicios) */
EXTRA.simulacros = [
  { id: 'retiro', t: 'Simulacro de retiro de mercado', ref: '8.3.1 · 8.3.2 · 8.3.3', freq: 'Al menos una vez al año (8.3.1)', meta: 'Destinatarios identificados en menos de 1 hora; 100 % contactados en el día; balance del lote con ubicación de al menos el 95 %. Metas orientativas: fijalas en tu POE.',
    pasos: ['La DT recibe la orden (simulada) de retirar un lote elegido al azar por Calidad. Anotá la hora.', 'Bloqueá el lote en el sistema y en el depósito; segregalo en el área de retiros (8.3.3).', 'Listá todos los destinatarios del lote con cantidades (8.3.2). Anotá la hora.', 'Comunicá a cada destinatario por el mecanismo definido (en un simulacro, avisando que es un ejercicio).', 'Registrá cada contacto en el momento (8.3.2).', 'Consolidá: recibido = stock + vendido + devuelto + en tránsito.', 'Emití el informe final con tiempos, % ubicado, problemas y CAPA (8.3.3).', 'Llevá el resultado a la revisión por la dirección (1.4.1.b).'] },
  { id: 'frio', t: 'Simulacro de falla de cadena de frío', ref: '1.2.8.i · 5.4.4 · 5.4.5 · 5.5.2', freq: 'Recomendado una vez al año y tras cambios en equipos', meta: 'Respuesta a la alarma en menos de 15 minutos; productos trasladados antes de salir de rango. Metas orientativas.',
    pasos: ['Simulá la alarma de una cámara o heladera (o la caída de un sensor). Anotá la hora.', 'Verificá quién recibe el aviso y cuánto tarda en responder (5.4.4).', 'Ejecutá el POE de contingencia: traslado a equipo alternativo, generador (5.5.2).', 'Identificá los productos que habrían quedado expuestos (5.2.8).', 'Registrá el desvío y su investigación como si fuera real (5.4.5).', 'Evaluá el resultado y abrí CAPA si algo falló.'] },
  { id: 'ilegitimo', t: 'Simulacro de sospecha de medicamento ilegítimo', ref: '2.3.3 · 8.4.1 · 8.4.2', freq: 'Recomendado en la capacitación anual de recepción', meta: 'Producto separado e identificado en el momento; borrador de notificación de la DT en menos de 2 horas. Metas orientativas.',
    pasos: ['Calidad introduce en recepción un estuche marcado como "SIMULACRO" con una diferencia visible (lote inexistente, estuche distinto).', 'Observá si recepción lo detecta (6.2.1 · 6.2.4).', 'Verificá que se separe e identifique de inmediato (8.4.1).', 'La DT prepara la notificación a la autoridad (sin enviarla) (8.4.2).', 'Registrá tiempos y oportunidades de mejora.'] },
  { id: 'energia', t: 'Simulacro de corte de energía / falla informática', ref: '1.2.8.i · 5.5.2 · 5.6.5', freq: 'Recomendado una vez al año', meta: 'Generador en carga en menos de 1 minuto; operación de recepción y despacho en modo contingencia con registro. Metas orientativas.',
    pasos: ['Coordiná con mantenimiento una prueba del generador en carga (5.5.2).', 'Simulá la caída del sistema informático: aplicá el POE de contingencia (5.6.5).', 'Registrá en papel según el POE y luego cargalo en el sistema.', 'Probá restaurar un backup en un entorno de prueba (5.6.4).', 'Documentá resultados y CAPA.'] }
];

/* Plantillas para copiar */
EXTRA.plantillas = [
  { t: 'Informe de autoinspección', ref: '9.2.4', txt: 'INFORME DE AUTOINSPECCIÓN — BPD Disp. ANMAT 2069/2018\nSucursal: [CBA / RIO4 / VME]        Fecha: [__/__/____]\nAuditor/es: [Nombre — sector de origen]\nAlcance: [capítulos / procesos auditados]\nCriterio: Anexo I Disp. 2069/2018 y POE vigentes\n\n1. RESUMEN\nÍtems evaluados: [n]   Conformes: [n]   No conformes: [n]   N/A: [n]   Cumplimiento: [%]\n\n2. HALLAZGOS\nN° | Requisito | Hallazgo (hecho y evidencia) | Criticidad | RNC asociada\n1  | [x.x.x]   | [descripción objetiva]        | [C/M/m]    | RNC-AAAA-MM-SUC-NNN\n\n3. OBSERVACIONES Y OPORTUNIDADES DE MEJORA\n[...]\n\n4. CONCLUSIÓN\n[...]\n\nDistribución: Dirección Técnica, [responsables de área] (9.2.4)\nFirma auditor: ____________   Recibido DT: ____________' },
  { t: 'Registro de No Conformidad (RNC) / CAPA', ref: '1.2.8.e · 1.2.8.f', txt: 'RNC N°: RNC-AAAA-MM-[SUC]-NNN\nProceso: [...]   Sucursal: [CBA/RIO4/VME]   Fecha de detección: [__/__/____]\nDetectado por: [...]   Origen: [autoinspección / desvío / reclamo / inspección]\n\n1. DESCRIPCIÓN (hecho objetivo y evidencia)\n[...]\nRequisito incumplido: Disp. 2069/2018 [x.x.x] / POE [código]\n\n2. CLASIFICACIÓN\nImpacto: [LEVE / MODERADO / GRAVE]   Crítico (afecta producto/paciente): [SÍ/NO]\n\n3. CORRECCIÓN INMEDIATA\n[...]\n\n4. ANÁLISIS DE CAUSA RAÍZ (método: 5 porqués / Ishikawa)\n[...]\nCausa raíz: [...]\n\n5. PLAN DE ACCIÓN\nAcción | Responsable | Fecha\n\n6. VERIFICACIÓN DE EFICACIA\nCriterio: [...]   Fecha: [...]   Resultado: [...]\n\n7. CIERRE\nEstado: [Abierta/Cerrada]   Fecha: [...]   Aprobó (DT): ____________' },
  { t: 'Acta de simulacro de retiro de mercado', ref: '8.3.1 · 8.3.3', txt: 'ACTA DE SIMULACRO DE RETIRO DE MERCADO\nFecha: [__/__/____]   Sucursal: [...]   Coordinó (DT): [...]\nProducto / presentación: [...]   Lote: [...]   Vencimiento: [...]\n\nTIEMPOS\nHora de inicio: [hh:mm]\nLote bloqueado en sistema: [hh:mm]\nDestinatarios identificados: [hh:mm]   Cantidad de destinatarios: [n]\nÚltimo destinatario contactado: [hh:mm]\n\nBALANCE\nCantidad recibida: [n] = en stock [n] + vendida [n] + devuelta [n] + en tránsito [n]\nPorcentaje ubicado: [%]\n\nDIFICULTADES\n[...]\n\nCONCLUSIÓN Y CAPA\n[...]\n\nFirma DT: ____________   Firma Calidad: ____________' },
  { t: 'Evaluación de transportista / contratado', ref: '1.3.1 · 7.2 · 10.2.8', txt: 'EVALUACIÓN DE CONTRATADO\nRazón social: [...]   Actividad: [transporte / depósito / calibración / plagas / otro]\nTipo: [inicial / reevaluación]   Fecha: [...]\n\nCRITERIOS (Cumple / No cumple / N/A)\n[ ] Habilitaciones vigentes\n[ ] Locales y equipos adecuados (7.2.5)\n[ ] Procedimientos escritos (7.2.5 · 10.2.5)\n[ ] Personal competente y entrenado (7.2.5)\n[ ] Vehículos aptos, limpios y mantenidos (10.2.4 · 10.2.5)\n[ ] Control y registro de temperatura calibrado (10.2.6)\n[ ] Acepta auditorías en cualquier momento (7.2.3)\n[ ] No subcontrata sin aprobación (7.2.6)\n[ ] Canal de comunicación de incidentes (7.2.7)\n\nRESULTADO: [Aprobado / Aprobado con condiciones / No aprobado]\nPróxima reevaluación: [...]\nAprobación DT (4.3.3.i): ____________' },
  { t: 'Registro de capacitación', ref: '4.4.1', txt: 'REGISTRO DE CAPACITACIÓN\nTema: [...]   Referencia: Disp. 2069/2018 cap. [n] / POE [código]\nFecha: [...]   Duración: [...]   Modalidad: [presencial / virtual]\nCapacitador: [...]   Sucursal: [...]\nTipo: [inicial / continua / específica (4.4.2)]\n\nN° | Apellido y nombre | Puesto | Firma | Nota evaluación\n1  |\n\nEvaluación: [n preguntas]   Aprobación: [nota mínima]\nObservaciones: [...]\nFirma capacitador: ____________   Visto DT: ____________' },
  { t: 'Análisis de riesgo (decisión puntual)', ref: '1.5 · 5.4.2.a · 5.7.1 · 6.6.3 · 10.2.6', txt: 'ANÁLISIS DE RIESGO\nDecisión a sustentar: [ej.: uso de registrador en envíos de frío urbanos]\nRequisito que lo exige: Disp. 2069/2018 [x.x.x]\nFecha: [...]   Responsable: [...]\n\n1. PELIGROS IDENTIFICADOS\n[...]\n2. EVALUACIÓN\nPeligro | Probabilidad (1-5) | Gravedad (1-5) | Riesgo (P×G) | Controles existentes\n3. DATOS CIENTÍFICOS / EVIDENCIA (1.5.2)\n[calificaciones, históricos de desvíos, estabilidad del titular]\n4. DECISIÓN Y JUSTIFICACIÓN\n[...]\n5. REVISIÓN\nPróxima revisión: [...]   Disparadores: [cambio de ruta, desvío, estación]\nAprobó DT: ____________' }
];

/* Plan de capacitación sugerido */
EXTRA.modulos = [
  { t: 'BPD para todos', caps: [0, 1, 2, 3], pub: 'Todo el personal (inducción)', dur: '90 min', obj: 'Qué es la 2069, por qué existe, cadena legal, registros en tiempo real y desvíos.' },
  { t: 'Rol de la DT y responsables', caps: [1, 4], pub: 'DT, responsables de área, dirección', dur: '60 min', obj: 'Las 12 responsabilidades de 4.3.3, delegación, revisión por la dirección y control de cambios.' },
  { t: 'Depósito e instalaciones', caps: [5], pub: 'Depósito, mantenimiento', dur: '90 min', obj: 'Segregación, limpieza, plagas, derrames, temperatura, alarmas.' },
  { t: 'Cadena de frío', caps: [5, 6], pub: 'Depósito, preparación, choferes (específico 4.4.2)', dur: '60 min', obj: 'Equipos, desvíos, armado de cajas calificadas, registradores.' },
  { t: 'Recepción, almacenamiento y despacho', caps: [6], pub: 'Recepción, depósito, expedición', dur: '90 min', obj: 'Los 7 datos de recepción, FEFO, inventarios, los 6 datos del remito, SNT.' },
  { t: 'Devoluciones, reclamos, retiros e ilegítimos', caps: [8], pub: 'Atención al cliente, depósito, DT', dur: '60 min', obj: 'Las 5 condiciones de reingreso, frío devuelto, simulacro de retiro, sospecha de falsificado.' },
  { t: 'Transporte y contratados', caps: [7, 10], pub: 'Choferes, logística, compras', dur: '60 min', obj: 'Domicilio habilitado, daños en ruta, vehículos, trasbordo, terceros.' },
  { t: 'Auditor interno BPD', caps: [9], pub: 'Auditores internos', dur: '120 min', obj: 'Programa, imparcialidad, evidencia objetiva, redacción de hallazgos, CAPA.' }
];

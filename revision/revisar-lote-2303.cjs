const m='https://www.hacienda.gob.es/sgt/catalogo_sefp/046_magerit_v3_libro1_metodo.pdf';
const n='https://csrc.nist.gov/glossary/term/';
const a=[47], b=['IV-12'];
const fuente=(url,referencia)=>[{url,referencia}];
require('./aplicar-lote.cjs')({numero:'2303',fecha:'2026-12-05',records:[
 [11816,a,b,[],fuente(m+'#page=35','MAGERIT v3, libro I, riesgo residual'),{},'Es el riesgo que queda al considerar el efecto de las salvaguardas. Su aceptación se decide después de evaluarlo.', 'vigente'],
 [11817,a,b,[],fuente('https://www.coso.org/enterprise-risk-management','COSO, Enterprise Risk Management'),{texto:'¿Qué ámbito aborda el marco Enterprise Risk Management (ERM) de COSO?'},'COSO ERM integra la gestión de riesgos de toda la organización en la definición de la estrategia y en la gestión del desempeño.', 'corregida'],
 [11818,a,b,[],fuente(n+'Recovery_Time_Objective','NIST SP 800-34 Rev. 1, Recovery Time Objective'),{texto:'¿Qué objetivo fija el tiempo límite para recuperar un sistema tras una interrupción?'},'El RTO fija el objetivo temporal de recuperación del sistema. El MTD mide cuánto tiempo puede estar interrumpido el proceso de negocio antes de causar un perjuicio significativo.', 'corregida'],
 [11819,a,b,[],fuente(m+'#page=69','MAGERIT v3, libro I, tareas PAR.12 y PAR.13'),{},'PAR.13 establece los participantes, el plan de entrevistas y los recursos. Los objetivos del proyecto se concretan en PAR.12, al determinar el alcance.', 'vigente'],
 [11820,a,b,[],fuente(n+'recovery_point_objective','NIST SP 800-34 Rev. 1, Recovery Point Objective'),{texto:'¿Qué objetivo fija el momento anterior a la interrupción al que deben poder recuperarse los datos?',opcion:[2,'DRP (Disaster Recovery Plan)']},'El RPO fija el punto temporal al que hay que recuperar los datos. La distancia entre ese punto y la interrupción expresa la pérdida tolerada en unidades de tiempo.', 'corregida']
]});

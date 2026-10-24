/* Asistencia TPC · buscador CIE-9-MC por sospecha clínica (local, sin conexión, sin IA externa).
   Motor v2: frases coloquiales → palabras clave, abreviaturas, raíces de palabra (plurales/género),
   tolerancia a erratas, pesos por rareza, cobertura de la descripción, frases, negaciones («sin…»),
   antecedentes («ant. IAM» pesa poco), varios diagnósticos en un mismo texto y aprendizaje de TUS avisos.
   Para añadir un diagnóstico: una línea en DATA →  CIE-9 | descripción | sinónimos (sin tildes; grupos separados por «/») | cód. traslado | prealerta
   Una línea con descripción «-» solo añade sinónimos a un código que ya existe.
   SIEMPRE orientativo: lo confirma el médico o codificación (4.º/5.º dígito, lateralidad, episodio). */
const CIE9=(()=>{
"use strict";
const DATA=`786.50|Dolor torácico NE|dolor toracico precordial pecho opresivo punzante
786.05|Disnea / falta de aire|disnea ahogo falta aire dificultad respiratoria
786.2|Tos|tos
786.30|Hemoptisis|hemoptisis esputo sangre
799.02|Hipoxemia|hipoxemia saturacion baja desaturacion
780.2|Síncope y colapso|sincope desmayo perdida conocimiento lipotimia colapso
780.4|Mareo / vértigo|mareo vertigo inestabilidad
780.60|Fiebre NE|fiebre febricula
784.0|Cefalea|cefalea dolor cabeza
789.00|Dolor abdominal NE|dolor abdominal abdomen
787.01|Náuseas con vómitos|nauseas vomitos
787.91|Diarrea|diarrea
780.97|Alteración del nivel de conciencia|alteracion nivel conciencia obnubilacion estupor somnolencia desorientacion confusion
293.0|Delirium|delirium delirio confusional agitacion
785.1|Palpitaciones|palpitaciones
785.0|Taquicardia NE|taquicardia sinusal
796.2|Presión arterial elevada sin HTA|presion arterial elevada cifras tensionales altas
458.9|Hipotensión|hipotension tension baja
458.0|Hipotensión ortostática|hipotension ortostatica postural
782.5|Cianosis|cianosis
784.3|Afasia|afasia
781.94|Parálisis facial / asimetría facial|asimetria facial paralisis facial desviacion comisura
781.3|Ataxia / falta de coordinación|ataxia incoordinacion
781.0|Movimientos anormales involuntarios|temblor movimientos involuntarios
724.2|Lumbalgia|lumbalgia dolor lumbar espalda
723.1|Cervicalgia|cervicalgia dolor cervical cuello
788.0|Cólico renal|colico renal nefritico
592.0|Litiasis renal|litiasis renal calculo rinon piedra
599.0|Infección urinaria|infeccion urinaria itu cistitis
590.80|Pielonefritis|pielonefritis
599.70|Hematuria|hematuria sangre orina
788.20|Retención urinaria|retencion urinaria globo vesical
466.0|Bronquitis aguda|bronquitis aguda
466.11|Bronquiolitis por VRS|bronquiolitis vrs lactante sibilancias
464.4|Crup|crup laringitis estridor
464.30|Epiglotitis|epiglotitis
487.1|Gripe|gripe influenza sindrome gripal
480.9|Neumonía vírica|neumonia virica viral
507.0|Neumonía por aspiración|neumonia aspirativa aspiracion broncoaspiracion
511.9|Derrame pleural|derrame pleural
518.0|Atelectasia|atelectasia
496|EPOC no especificado|epoc enfermedad pulmonar obstructiva cronica
493.90|Asma NE|asma bronquial
162.9|Neoplasia maligna de pulmón|cancer pulmon neoplasia pulmonar
191.9|Neoplasia maligna cerebral|tumor cerebral neoplasia cerebro glioma
401.9|Hipertensión arterial|hipertension arterial hta
401.0|Hipertensión maligna / emergencia hipertensiva|emergencia hipertensiva crisis hipertensiva maligna
421.0|Endocarditis aguda|endocarditis
425.4|Miocardiopatía|miocardiopatia cardiomiopatia dilatada
427.32|Flúter auricular|flutter aleteo auricular
427.2|Taquicardia paroxística NE|taquicardia paroxistica
427.81|Disfunción sinusal|enfermedad seno disfuncion sinusal pausas
453.40|Trombosis venosa profunda|tvp trombosis venosa profunda miembro inferior
444.22|Embolia arterial de miembro inferior|embolia arterial isquemia aguda pierna miembro
451.9|Tromboflebitis|tromboflebitis flebitis
357.0|Síndrome de Guillain-Barré|guillain barre polineuropatia aguda
358.00|Miastenia gravis|miastenia
332.0|Enfermedad de Parkinson|parkinson
331.0|Enfermedad de Alzheimer|alzheimer demencia
348.4|Compresión / herniación cerebral|herniacion cerebral compresion cerebral enclavamiento
348.5|Edema cerebral|edema cerebral hipertension intracraneal
331.4|Hidrocefalia obstructiva|hidrocefalia derivacion valvula
324.0|Absceso intracraneal|absceso cerebral
320.9|Meningitis bacteriana|meningitis bacteriana meningococo
346.90|Migraña|migrana jaqueca
344.60|Síndrome de cauda equina|cauda equina
336.9|Enfermedad de la médula espinal|mielopatia compresion medular
780.31|Convulsión febril|convulsion febril
535.50|Gastritis|gastritis
558.9|Gastroenteritis NE|gastroenteritis
562.11|Diverticulitis|diverticulitis
569.3|Hemorragia rectal|rectorragia hemorragia rectal sangrado anal
578.0|Hematemesis|hematemesis vomito sangre
578.1|Melenas|melenas heces negras
575.0|Colecistitis aguda|colecistitis aguda
540.9|Apendicitis aguda|apendicitis aguda apendicular
550.90|Hernia inguinal|hernia inguinal
787.20|Disfagia|disfagia
571.5|Cirrosis hepática|cirrosis hepatica
572.4|Síndrome hepatorrenal|hepatorrenal
789.59|Ascitis|ascitis
276.1|Hiponatremia|hiponatremia sodio bajo
276.0|Hipernatremia|hipernatremia sodio alto
276.7|Hiperpotasemia|hiperpotasemia potasio alto
276.8|Hipopotasemia|hipopotasemia potasio bajo
276.2|Acidosis|acidosis metabolica
276.51|Deshidratación|deshidratacion hipovolemia
250.20|Descompensación hiperosmolar diabética|hiperosmolar hiperglucemia diabetes coma
250.00|Diabetes mellitus|diabetes hiperglucemia
244.9|Hipotiroidismo|hipotiroidismo mixedema
242.90|Tirotoxicosis|tirotoxicosis hipertiroidismo tormenta tiroidea
285.1|Anemia aguda posthemorrágica|anemia aguda hemorragica sangrado
285.9|Anemia NE|anemia
287.5|Trombocitopenia|trombocitopenia plaquetas bajas
286.6|Coagulación intravascular diseminada|cid coagulacion intravascular diseminada
682.9|Celulitis|celulitis erisipela
728.86|Fascitis necrotizante|fascitis necrotizante gangrena
053.9|Herpes zóster|herpes zoster
042|Infección por VIH|vih sida
011.90|Tuberculosis pulmonar|tuberculosis pulmonar tbc
084.6|Paludismo|paludismo malaria
633.90|Embarazo ectópico|embarazo ectopico
634.90|Aborto espontáneo|aborto espontaneo
640.03|Amenaza de aborto|amenaza aborto sangrado primer trimestre
644.21|Parto prematuro|parto prematuro pretermino
650|Parto normal|parto normal expulsivo parto domicilio
614.9|Enfermedad inflamatoria pélvica|enfermedad inflamatoria pelvica
779.0|Convulsiones neonatales|convulsiones neonatales
774.6|Ictericia neonatal|ictericia neonatal
771.81|Sepsis neonatal|sepsis neonatal
775.6|Hipoglucemia neonatal|hipoglucemia neonatal
756.6|Hernia diafragmática congénita|hernia diafragmatica congenita
560.0|Invaginación intestinal|invaginacion intestinal
933.1|Cuerpo extraño en laringe|cuerpo extrano laringe atragantamiento obstruccion via aerea
934.8|Cuerpo extraño en bronquio|cuerpo extrano bronquio aspiracion
938|Cuerpo extraño digestivo|cuerpo extrano digestivo ingestion cuerpo extrano
810.00|Fractura de clavícula|fractura clavicula
812.20|Fractura de húmero|fractura humero
813.80|Fractura de antebrazo|fractura antebrazo radio cubito
814.00|Fractura de carpo|fractura carpo muneca escafoides
821.00|Fractura de diáfisis femoral|fractura diafisis femur femoral
823.80|Fractura de tibia y peroné|fractura tibia peroné pierna
824.8|Fractura de tobillo|fractura tobillo maleolo
825.20|Fractura de pie|fractura pie metatarsiano calcaneo
831.00|Luxación de hombro|luxacion hombro
835.00|Luxación de cadera|luxacion cadera
845.00|Esguince de tobillo|esguince tobillo
879.8|Herida abierta NE|herida abierta laceracion corte
925.1|Aplastamiento de cara/cuello|aplastamiento cara cuello
929.9|Aplastamiento NE|aplastamiento atrapamiento
990|Efectos de radiación|radiacion irradiacion
995.1|Angioedema|angioedema edema glotis lengua
708.0|Urticaria alérgica|urticaria alergica
989.5|Efecto tóxico de veneno animal|picadura mordedura veneno serpiente abeja avispa medusa
970.81|Intoxicación por cocaína|cocaina intoxicacion
291.81|Abstinencia alcohólica|abstinencia alcoholica delirium tremens
292.0|Síndrome de abstinencia de drogas|abstinencia drogas sindrome abstinencia
298.9|Psicosis NE|psicosis brote psicotico alucinaciones
300.01|Crisis de pánico|crisis panico ansiedad hiperventilacion
300.00|Ansiedad|ansiedad nerviosismo
311|Depresión|depresion
V62.84|Ideación suicida|ideacion suicida autolisis intento suicidio autolitico
798.1|Muerte instantánea|muerte instantanea fallecimiento fallecido exitus
798.2|Muerte en menos de 24 h de síntomas|muerte menos 24 horas fallecimiento exitus
798.9|Muerte sin testigos|muerte sin testigos hallazgo cadaver exitus
V66.7|Cuidados paliativos|paliativo paliativos terminal final vida
#CARDIOLOGÍA
410.01|IAM anterolateral|infarto agudo miocardio iam infarto anterolateral lateral anterior elevacion st stemi|CV03|3
410.11|IAM de otra pared anterior|infarto agudo miocardio iam infarto anterior descendente anterior da septal apical extenso anteroseptal stemi|CV03|3
410.21|IAM inferolateral|infarto agudo miocardio iam infarto inferolateral inferior lateral stemi|CV03|3
410.31|IAM inferoposterior|infarto agudo miocardio iam infarto inferoposterior inferior posterior stemi|CV03|3
410.41|IAM de otra pared inferior|infarto agudo miocardio iam infarto inferior coronaria derecha circunfleja stemi|CV03|3
410.51|IAM de otra pared lateral|infarto agudo miocardio iam infarto lateral alto circunfleja stemi|CV03|3
410.61|IAM posterior verdadero|infarto agudo miocardio iam infarto posterior stemi|CV03|3
410.71|IAM subendocárdico (sin elevación ST)|infarto agudo miocardio iam infarto subendocardico sin elevacion nstemi scasest no q troponina positiva|CV04
410.81|IAM de otra localización especificada|infarto agudo miocardio iam infarto ventriculo derecho auricular otra localizacion|CV03|3
410.91|-|ataque corazon / ataque cardiaco / infarto cardiaco / infarto agudo miocardio / iamcest
411.0|Síndrome post-infarto (Dressler)|sindrome postinfarto dressler pericarditis postinfarto
411.81|Oclusión coronaria aguda sin infarto|oclusion coronaria aguda trombosis coronaria sin infarto|CV03
411.89|Otra cardiopatía isquémica aguda|isquemia miocardica aguda cardiopatia isquemica aguda
413.1|Angina de Prinzmetal|angina variante prinzmetal vasoespastica
414.00|Enfermedad coronaria / ateroesclerosis coronaria|enfermedad coronaria coronariopatia ateroesclerosis coronaria cardiopatia isquemica cronica
414.10|Aneurisma ventricular|aneurisma ventricular aneurisma cardiaco
394.0|Estenosis mitral|estenosis mitral valvulopatia reumatica
395.0|Estenosis aórtica reumática|estenosis aortica reumatica
424.0|Insuficiencia mitral|insuficiencia mitral regurgitacion mitral valvulopatia
424.1|Valvulopatía aórtica (estenosis / insuficiencia)|estenosis aortica insuficiencia aortica regurgitacion aortica valvulopatia aortica
424.2|Valvulopatía tricuspídea|insuficiencia tricuspidea estenosis tricuspidea
996.02|Disfunción mecánica de válvula protésica|disfuncion protesis valvular valvula protesica trombosis protesis|CV01
996.61|Infección de dispositivo cardiaco|infeccion marcapasos infeccion desfibrilador infeccion dispositivo cardiaco
996.01|Complicación de marcapasos|fallo marcapasos disfuncion marcapasos complicacion marcapasos captura|CV05
V45.01|Portador de marcapasos|portador marcapasos marcapasos
V45.02|Portador de desfibrilador automático implantado|portador dai desfibrilador implantado
425.9|Miocardiopatía NE|miocardiopatia cardiomiopatia
425.11|Miocardiopatía hipertrófica obstructiva|miocardiopatia hipertrofica obstructiva
429.83|Miocardiopatía de Takotsubo|takotsubo miocardiopatia estres sindrome corazon roto
426.10|Bloqueo auriculoventricular NE|bloqueo av bloqueo auriculoventricular
426.11|Bloqueo AV de primer grado|bloqueo av primer grado pr largo
426.12|Bloqueo AV Mobitz II|bloqueo av mobitz 2 segundo grado
426.13|Bloqueo AV Mobitz I (Wenckebach)|bloqueo av wenckebach mobitz 1
426.3|Bloqueo de rama izquierda|bloqueo rama izquierda brihh bcri
426.4|Bloqueo de rama derecha|bloqueo rama derecha brdhh
426.7|Preexcitación (WPW)|wolff parkinson white wpw preexcitacion
427.42|Flúter ventricular|flutter ventricular
427.60|Extrasístoles NE|extrasistoles extrasistolia latidos ectopicos
427.69|Extrasístoles ventriculares|extrasistoles ventriculares ectopia ventricular
427.9|Arritmia cardiaca NE|arritmia ritmo irregular
427.1|-|taquicardia qrs ancho taquicardia ventricular sostenida tv monomorfa tv polimorfa torsades
427.0|-|taquicardia qrs estrecho taquicardia supraventricular reentrada nodal taquicardia paroxistica
427.31|-|fa rapida fa paroxistica fa persistente fa permanente fibrilacion auricular
428.1|Insuficiencia ventricular izquierda|insuficiencia ventricular izquierda ic izquierda disfuncion ventricular izquierda
428.20|Insuficiencia cardiaca sistólica|insuficiencia cardiaca sistolica fevi reducida
428.30|Insuficiencia cardiaca diastólica|insuficiencia cardiaca diastolica fevi conservada
428.9|Insuficiencia cardiaca NE|insuficiencia cardiaca congestiva descompensacion cardiaca ic
429.3|Cardiomegalia|cardiomegalia agrandamiento cardiaco
415.0|Cor pulmonale agudo|cor pulmonale agudo sobrecarga ventricular derecha
415.19|Embolia pulmonar|embolia pulmonar tep tromboembolismo pulmonar embolia pulmonar masiva infarto pulmonar|UC01
416.0|Hipertensión pulmonar primaria|hipertension pulmonar primaria
416.8|Hipertensión pulmonar secundaria|hipertension pulmonar secundaria
401.1|Hipertensión arterial benigna|hipertension arterial benigna
403.90|Hipertensión con enfermedad renal|hipertension nefropatia hipertensiva
404.90|Hipertensión con cardiopatía y nefropatía|cardiopatia hipertensiva nefropatia
402.90|Cardiopatía hipertensiva|cardiopatia hipertensiva hipertrofia ventricular izquierda
997.1|Complicación cardiaca postoperatoria|complicacion cardiaca postoperatoria arritmia postoperatoria
998.11|Hemorragia postoperatoria|hemorragia postoperatoria sangrado postquirurgico
998.59|Infección postoperatoria|infeccion postoperatoria herida quirurgica infectada
998.32|Dehiscencia de herida quirúrgica externa|dehiscencia herida quirurgica
441.01|Disección aórtica torácica|diseccion aortica tipo a aorta ascendente toracica stanford a|CV01
441.02|Disección aórtica abdominal|diseccion aortica abdominal tipo b descendente stanford b|CV01
441.03|Disección aórtica toracoabdominal|diseccion aortica toracoabdominal|CV01
441.1|Aneurisma de aorta torácica roto|aneurisma aorta toracica roto rotura aneurisma toracico|CV01
441.2|Aneurisma de aorta torácica|aneurisma aorta toracica
441.4|Aneurisma de aorta abdominal|aneurisma aorta abdominal aaa
441.6|Aneurisma toracoabdominal roto|aneurisma toracoabdominal roto|CV01
443.9|Enfermedad vascular periférica|enfermedad arterial periferica claudicacion arteriopatia
444.01|Embolia de bifurcación aórtica (silla de montar)|embolia aortica silla montar bifurcacion|CV01
444.21|Embolia arterial de miembro superior|embolia arterial brazo isquemia aguda miembro superior|CV01
444.81|Embolia ilíaca|embolia iliaca|CV01
447.2|Rotura de arteria|rotura arterial
453.2|Trombosis de vena cava|trombosis vena cava
453.41|Trombosis venosa profunda proximal de miembro inferior|tvp proximal femoral iliaca poplitea
453.42|Trombosis venosa profunda distal de miembro inferior|tvp distal gemelar
453.9|Trombosis venosa NE|trombosis venosa
451.0|Tromboflebitis superficial|tromboflebitis superficial flebitis superficial
454.0|Varices con úlcera|varices ulcera varicosa
459.81|Insuficiencia venosa|insuficiencia venosa cronica edema piernas
901.0|Lesión traumática de aorta torácica|rotura traumatica aorta lesion aorta traumatica desgarro aortico|CV01|4
861.01|Contusión cardiaca|contusion cardiaca contusion miocardica traumatismo cardiaco|TR06|4
861.21|Contusión pulmonar|contusion pulmonar traumatismo pulmonar|TR06|4
785.2|Soplo cardiaco|soplo cardiaco
#NEUROLOGÍA / NEUROCIRUGÍA
434.01|Trombosis cerebral con infarto|trombosis cerebral infarto cerebral trombotico aterotrombotico|NE03|1
434.11|Embolia cerebral con infarto|embolia cerebral infarto cardioembolico|NE03|1
434.91|-|derrame cerebral / infarto cerebral / ictus isquemico / acv isquemico / oclusion gran vaso / oclusion arteria cerebral media / trombectomia / codigo ictus / hemiplejia aguda
433.10|Estenosis de arteria carótida|estenosis carotidea carotida
435.0|Insuficiencia vertebrobasilar|insuficiencia vertebrobasilar basilar
437.3|Aneurisma cerebral sin rotura|aneurisma cerebral no roto
437.6|Trombosis venosa cerebral|trombosis venosa cerebral trombosis seno venoso
432.0|Hemorragia extradural no traumática|hemorragia extradural epidural no traumatica|NE02
432.9|Hemorragia intracraneal NE|hemorragia intracraneal|NE02
431|-|hemorragia cerebral / ictus hemorragico / hematoma intraparenquimatoso / hematoma cerebral / sangrado cerebral / acv hemorragico
430|-|hsa / hemorragia subaracnoidea / rotura aneurisma / cefalea trueno / aneurisma roto
348.1|Daño cerebral anóxico|encefalopatia anoxica dano cerebral anoxico encefalopatia hipoxico isquemica postparada|UC01
348.30|Encefalopatía NE|encefalopatia
349.82|Encefalopatía tóxica|encefalopatia toxica
349.89|Otro trastorno del sistema nervioso|trastorno sistema nervioso
348.89|Otra alteración cerebral|alteracion cerebral
345.90|Epilepsia NE|epilepsia crisis epilepsia conocida
345.10|Epilepsia generalizada convulsiva|epilepsia generalizada tonico clonica gran mal crisis tonico clonica
345.40|Epilepsia parcial compleja|epilepsia focal crisis focal parcial compleja
780.39|-|crisis convulsiva / crisis epileptica / ataque epileptico / convulsiones / crisis tonico clonica / crisis comicial / primera crisis
345.3|-|status epilepticus / estatus epileptico / crisis prolongada mas 5 minutos / crisis repetidas sin recuperacion
780.02|Alteración transitoria del estado de conciencia|alteracion transitoria conciencia episodio breve alteracion conciencia
780.09|Alteración de la conciencia (otra)|alteracion conciencia
780.03|Estado vegetativo persistente|estado vegetativo
780.1|Alucinaciones|alucinaciones
780.93|Amnesia|amnesia
781.2|Anormalidad de la marcha|alteracion marcha inestabilidad marcha
781.4|Parálisis transitoria de miembro|paralisis transitoria miembro
781.7|Tetania|tetania espasmo carpopedal
781.99|Signos neurológicos (otros)|signos neurologicos focalidad neurologica
782.0|Alteración de la sensibilidad|parestesias hormigueo hipoestesia perdida sensibilidad
784.41|Afonía|afonia perdida voz
784.51|Disartria|disartria habla arrastrada alteracion habla
784.59|Trastorno del habla (otro)|trastorno habla trastorno lenguaje
781.8|Negligencia / heminegligencia|heminegligencia
340|Esclerosis múltiple|esclerosis multiple brote
341.20|Mielitis aguda|mielitis aguda mielitis transversa
344.00|Tetraplejia|tetraplejia tetraparesia cuadriplejia
344.1|Paraplejia|paraplejia paraparesia
343.9|Parálisis cerebral infantil|paralisis cerebral infantil pci
351.0|Parálisis de Bell|paralisis facial periferica parlisis bell
350.1|Neuralgia del trigémino|neuralgia trigemino
354.0|Síndrome del túnel carpiano|tunel carpiano
355.9|Mononeuritis NE|mononeuropatia neuropatia
356.9|Polineuropatía NE|polineuropatia neuropatia periferica
359.9|Miopatía NE|miopatia
333.90|Trastorno del movimiento NE|trastorno movimiento distonia
333.4|Corea de Huntington|huntington corea
333.1|Temblor esencial|temblor esencial
332.1|Parkinsonismo secundario|parkinsonismo secundario
294.8|Trastorno mental orgánico|trastorno mental organico
290.0|Demencia senil|demencia senil
290.40|Demencia vascular|demencia vascular
294.10|Demencia NE|demencia deterioro cognitivo
323.9|Encefalitis NE|encefalitis meningoencefalitis
054.3|Encefalitis herpética|encefalitis herpetica herpes simple encefalitis|UC01
036.0|Meningitis meningocócica|meningitis meningococica meningococo purpura fulminans|UC01
036.2|Meningococemia|meningococemia sepsis meningococica|UC01
321.0|Meningitis criptocócica|meningitis criptococica
322.0|Meningitis no bacteriana|meningitis viral meningitis aseptica linfocitaria
322.9|-|meningitis bacteriana / meningitis / rigidez nuca fiebre cefalea / meningismo
324.1|Absceso intraespinal|absceso epidural espinal absceso espinal
331.3|Hidrocefalia comunicante|hidrocefalia comunicante
331.5|Hidrocefalia normotensiva|hidrocefalia normotensiva
348.2|Hipertensión intracraneal benigna|hipertension intracraneal benigna pseudotumor cerebral
191.9|-|tumor cerebral / masa cerebral / glioblastoma / lesion ocupante espacio cerebral / metastasis cerebral
198.3|Metástasis cerebrales|metastasis cerebrales metastasis cerebral
198.5|Metástasis óseas|metastasis oseas metastasis hueso
198.89|Metástasis de otras localizaciones|metastasis
239.6|Neoplasia cerebral de comportamiento incierto|neoplasia cerebral incierta masa cerebral
722.0|Hernia discal cervical|hernia discal cervical hernia cervical
722.10|Hernia discal lumbar|hernia discal lumbar hernia lumbar
724.02|Estenosis de canal lumbar|estenosis canal lumbar estenosis lumbar claudicacion neurogena
724.3|Ciática|ciatica lumbociatica dolor ciatico
724.1|Dorsalgia|dorsalgia dolor dorsal dolor espalda alta
724.5|Dolor de espalda NE|dolor espalda
344.60|-|cauda equina / sindrome cauda equina / retencion urinaria anestesia silla montar
336.1|Enfermedad vascular de la médula espinal|infarto medular isquemia medular
336.9|-|compresion medular / mielopatia / compresion medular tumoral metastasica
#TRAUMATISMO CRANEAL Y COLUMNA
850.0|Conmoción cerebral sin pérdida de conciencia|conmocion cerebral sin perdida conciencia traumatismo craneal leve|NE02
850.11|Conmoción cerebral con pérdida de conciencia breve|conmocion cerebral perdida conciencia breve menos 30 minutos|NE02
850.9|Conmoción cerebral NE|conmocion cerebral tce leve|NE02
851.8|-|contusion cerebral / contusiones hemorragicas / contusion frontal temporal
852.2|-|hematoma subdural agudo / hsd agudo / hematoma subdural traumatico / hemorragia subdural traumatica
852.0|Hemorragia subaracnoidea traumática|hemorragia subaracnoidea traumatica hsa traumatica|NE02|4
852.4|Hemorragia extradural traumática|hematoma epidural hematoma extradural traumatico he epidural agudo|NE02|4
853.0|Hemorragia intracraneal traumática NE|hemorragia intracraneal traumatica|NE02|4
854.0|Lesión intracraneal NE|lesion intracraneal traumatica|NE02|4
800.0|Fractura de bóveda craneal cerrada|fractura craneal fractura boveda craneal fractura craneo|NE02|4
801.0|Fractura de base de cráneo|fractura base craneo fractura basal otorragia rinorrea licuorrea signo mapache|NE02|4
803.0|Fractura craneal múltiple|fractura craneal multiple|NE02|4
959.01|-|tce / traumatismo craneal / golpe cabeza / traumatismo craneoencefalico / caida con golpe en cabeza
803.2|Fractura craneal con otra hemorragia intracraneal|fractura craneal hemorragia intracraneal|NE02|4
805.00|Fractura cervical cerrada NE|fractura cervical fractura vertebra cervical fractura cuello|TR05|4
805.01|Fractura de C1 (atlas)|fractura atlas c1 jefferson|TR05|4
805.02|Fractura de C2 (axis)|fractura axis c2 odontoides|TR05|4
805.2|Fractura dorsal cerrada|fractura dorsal fractura vertebra dorsal aplastamiento dorsal|TR05|4
805.4|Fractura lumbar cerrada|fractura lumbar fractura vertebra lumbar estallido lumbar aplastamiento lumbar|TR05|4
805.6|Fractura de sacro y coxis cerrada|fractura sacro fractura coxis|TR05|4
806.00|Fractura cervical con lesión medular|fractura cervical lesion medular tetraplejia traumatica|TR05|4
806.20|Fractura dorsal con lesión medular|fractura dorsal lesion medular paraplejia traumatica|TR05|4
806.4|Fractura lumbar con lesión medular|fractura lumbar lesion medular|TR05|4
952.00|Lesión medular cervical sin lesión ósea|lesion medular cervical sin fractura sciwora|TR05|4
952.9|-|lesion medular / lesion medular traumatica / tetraplejia traumatica / paraplejia traumatica / seccion medular
847.0|Esguince cervical|esguince cervical latigazo cervical
847.2|Esguince lumbar|esguince lumbar lumbalgia traumatica contractura
#RESPIRATORIO
460|Rinofaringitis aguda (catarro)|catarro resfriado rinofaringitis aguda
461.9|Sinusitis aguda|sinusitis aguda
462|Faringitis aguda|faringitis aguda dolor garganta
463|Amigdalitis aguda|amigdalitis aguda anginas absceso amigdalino
464.00|Laringitis aguda|laringitis aguda
464.4|-|crup / laringotraqueitis / tos perruna estridor ninos
464.30|-|epiglotitis aguda / estridor fiebre babeo
465.9|Infección respiratoria alta aguda NE|infeccion respiratoria alta iva
466.0|-|bronquitis aguda / traqueobronquitis
466.11|-|bronquiolitis / bronquiolitis vrs / sibilancias lactante
466.19|Bronquiolitis aguda por otros agentes|bronquiolitis otros virus
480.1|Neumonía por VRS|neumonia vrs virus respiratorio sincitial
481|Neumonía neumocócica|neumonia neumococica streptococcus pneumoniae
482.9|Neumonía bacteriana NE|neumonia bacteriana
482.42|Neumonía por SARM|neumonia sarm staphylococcus meticilin resistente
482.1|Neumonía por Pseudomonas|neumonia pseudomonas
483.0|Neumonía por Mycoplasma|neumonia mycoplasma atipica
485|Bronconeumonía|bronconeumonia
486|-|neumonia / neumonia comunitaria / neumonia bilateral / neumonia lobar / infiltrado pulmonar / condensacion pulmonar / neumonia grave
487.0|Gripe con neumonía|gripe neumonia gripal neumonia viral influenza
487.8|Gripe con otras manifestaciones|gripe complicada influenza encefalopatia
488.1|Gripe por virus influenza A H1N1|gripe a h1n1 gripe pandemica
079.89|Otra infección vírica especificada (COVID-19)|covid coronavirus sars cov 2 infeccion viral
079.99|Infección vírica NE|infeccion viral virica
480.3|Neumonía por coronavirus (SARS)|neumonia covid neumonia coronavirus
490|Bronquitis NE|bronquitis
491.20|EPOC con enfisema/bronquitis sin exacerbación|epoc estable bronquitis cronica obstructiva
491.21|-|epoc agudizado / agudizacion epoc / reagudizacion epoc / exacerbacion epoc / epoc descompensada / epoc hipercapnico
491.22|EPOC con bronquitis aguda|epoc bronquitis aguda
492.8|Enfisema|enfisema pulmonar
493.00|Asma extrínseca|asma alergica asma extrinseca
493.02|Asma extrínseca con exacerbación|asma alergica exacerbacion crisis asma alergica
493.12|Asma intrínseca con exacerbación|asma intrinseca exacerbacion
493.22|Asma obstructiva crónica con exacerbación|asma epoc exacerbacion asma obstructiva cronica
493.92|-|crisis asmatica / agudizacion asma / exacerbacion asma / broncoespasmo / asma grave / asma casi fatal
493.91|-|estatus asmatico / asma refractaria / asma silente / asma casi fatal / asma sin respuesta
494.1|Bronquiectasias con exacerbación|bronquiectasias exacerbadas
495.9|Alveolitis alérgica|alveolitis alergica neumonitis hipersensibilidad
507.0|-|aspiracion / neumonia aspirativa / broncoaspiracion / neumonitis por aspiracion
507.1|Neumonitis por aspiración de otros líquidos|neumonitis aspiracion liquido aspiracion contenido gastrico
510.9|Empiema|empiema pleural
511.0|Pleuritis|pleuritis pleuresia dolor pleuritico
511.81|Derrame pleural maligno|derrame pleural maligno derrame neoplasico
511.9|-|derrame pleural / liquido pleural / pleural
512.0|Neumotórax espontáneo a tensión|neumotorax a tension neumotorax hipertensivo neumotorax tensionado|UC01
512.1|Neumotórax iatrogénico|neumotorax iatrogenico neumotorax tras puncion neumotorax postcateter
512.81|Neumotórax espontáneo primario|neumotorax espontaneo primario neumotorax espontaneo joven|UC01
512.82|Neumotórax espontáneo secundario|neumotorax espontaneo secundario neumotorax epoc|UC01
513.0|Absceso de pulmón|absceso pulmonar
514|Congestión pulmonar|congestion pulmonar edema pulmonar congestion
516.31|Fibrosis pulmonar idiopática|fibrosis pulmonar idiopatica fibrosis pulmonar
518.3|Eosinofilia pulmonar|eosinofilia pulmonar
518.5|Insuficiencia pulmonar postraumática|insuficiencia pulmonar postraumatica
518.4|-|edema agudo pulmon / eap / edema pulmonar agudo / edema pulmon cardiogenico / edema pulmonar
518.83|Insuficiencia respiratoria crónica|insuficiencia respiratoria cronica oxigeno domiciliario
518.84|Insuficiencia respiratoria aguda sobre crónica|insuficiencia respiratoria aguda sobre cronica insuficiencia respiratoria agudizada
518.89|Otra enfermedad pulmonar|enfermedad pulmonar
519.2|Mediastinitis|mediastinitis
786.07|Sibilancias|sibilancias pitos
786.09|Dificultad respiratoria (otra)|dificultad respiratoria distres respiratorio taquipnea trabajo respiratorio
786.1|Estridor|estridor
786.4|Esputo anormal|esputo purulento expectoracion
786.04|Respiración de Cheyne-Stokes|cheyne stokes respiracion periodica
799.01|Asfixia|asfixia
994.7|Asfixia y estrangulación|asfixia estrangulacion ahorcamiento colgamiento sofocacion|UC01
932|Cuerpo extraño en nariz|cuerpo extrano nariz
935.1|Cuerpo extraño en esófago|cuerpo extrano esofago impactacion alimentaria impactacion esofagica
935.2|Cuerpo extraño en estómago|cuerpo extrano estomago ingestion pila ingestion moneda
#DIGESTIVO
530.10|Esofagitis|esofagitis
530.4|Perforación esofágica|perforacion esofagica sindrome boerhaave
530.7|Síndrome de Mallory-Weiss|mallory weiss desgarro esofagico
530.81|Reflujo gastroesofágico|reflujo gastroesofagico pirosis erge
531.00|Úlcera gástrica aguda con hemorragia|ulcera gastrica sangrante ulcera gastrica hemorragia aguda
531.40|Úlcera gástrica crónica con hemorragia|ulcera gastrica crónica sangrante
531.10|Úlcera gástrica aguda perforada|ulcera gastrica perforada perforacion gastrica
532.00|Úlcera duodenal aguda con hemorragia|ulcera duodenal sangrante ulcera duodenal hemorragia
532.10|Úlcera duodenal aguda perforada|ulcera duodenal perforada perforacion duodenal
533.90|Úlcera péptica NE|ulcera peptica
535.00|Gastritis aguda|gastritis aguda gastritis erosiva
535.40|Gastritis por alcohol|gastritis alcoholica
536.8|Dispepsia|dispepsia
540.0|Apendicitis aguda con peritonitis generalizada|apendicitis aguda perforada peritonitis apendicular
540.1|Apendicitis con absceso peritoneal|apendicitis absceso plastron apendicular
541|Apendicitis NE|apendicitis
550.10|Hernia inguinal con obstrucción|hernia inguinal incarcerada hernia inguinal estrangulada hernia inguinal atascada
550.00|Hernia inguinal con gangrena|hernia inguinal gangrenada
552.00|Hernia crural con obstrucción|hernia crural femoral incarcerada
553.1|Hernia umbilical|hernia umbilical
553.20|Hernia ventral|hernia ventral eventracion hernia incisional
553.3|Hernia diafragmática|hernia diafragmatica hernia hiato
555.9|Enfermedad de Crohn|crohn enfermedad inflamatoria intestinal
556.9|Colitis ulcerosa|colitis ulcerosa brote colitis
557.0|-|isquemia mesenterica / isquemia intestinal aguda / infarto mesenterico / embolia mesenterica / dolor abdominal desproporcionado
560.1|Íleo paralítico|ileo paralitico ileo adinamico pseudoobstruccion
560.2|Vólvulo|volvulo sigma volvulo ciego
560.39|Impactación fecal|impactacion fecal fecaloma
560.81|Oclusión por adherencias|oclusion adherencias bridas obstruccion intestinal postquirurgica
560.9|-|obstruccion intestinal / oclusion intestinal / ileo mecanico / vomitos fecaloideos distension abdominal
562.10|Diverticulosis de colon|diverticulosis colon
562.11|-|diverticulitis / diverticulitis aguda / diverticulitis complicada
562.13|Diverticulitis con hemorragia|diverticulitis sangrado
562.12|Diverticulosis con hemorragia|diverticulosis sangrado hemorragia diverticular
564.00|Estreñimiento|estrenimiento
564.1|Colon irritable|colon irritable sii
565.0|Fisura anal|fisura anal
566|Absceso anal y rectal|absceso perianal absceso anal
567.0|Peritonitis en infección|peritonitis infecciosa
567.22|Absceso peritoneal|absceso peritoneal absceso abdominal
567.29|Peritonitis supurativa|peritonitis supurativa peritonitis purulenta
567.9|-|peritonitis / abdomen agudo / perforacion intestinal / perforacion visceral / neumoperitoneo
568.81|Hemoperitoneo|hemoperitoneo sangre peritoneo
569.5|Absceso intestinal|absceso intestinal
569.83|Perforación intestinal|perforacion intestinal perforacion colon perforacion yeyuno
569.85|Angiodisplasia con hemorragia|angiodisplasia sangrado
569.3|-|rectorragia / sangrado rectal / sangrado anal / hematoquecia / sangre roja heces
455.6|Hemorroides|hemorroides
455.2|Hemorroides internas con complicación|hemorroides sangrantes hemorroides trombosadas
570|-|fallo hepatico agudo / insuficiencia hepatica fulminante / hepatitis fulminante
571.1|Hepatitis alcohólica aguda|hepatitis alcoholica aguda
571.2|Cirrosis alcohólica|cirrosis alcoholica
571.8|Enfermedad hepática crónica no alcohólica|hepatopatia cronica esteatosis hepatica
070.1|Hepatitis A|hepatitis a
070.30|Hepatitis B|hepatitis b
070.51|Hepatitis C aguda|hepatitis c aguda
070.70|Hepatitis C NE|hepatitis c
572.0|Absceso hepático|absceso hepatico
572.3|Hipertensión portal|hipertension portal
573.3|Hepatitis NE|hepatitis toxica hepatitis
572.2|-|encefalopatia hepatica / coma hepatico / hepatica / asterixis
574.00|Colelitiasis con colecistitis aguda|colelitiasis colecistitis aguda litiasis biliar colecistitis
574.20|Colelitiasis NE|colelitiasis litiasis biliar colico biliar calculos vesicula
574.50|Coledocolitiasis|coledocolitiasis calculo coledoco litiasis coledociana cpre|OM01
574.30|Coledocolitiasis con colecistitis aguda|coledocolitiasis colecistitis|OM01
575.0|-|colecistitis aguda / colecistitis / murphy positivo / dolor hipocondrio derecho fiebre
575.12|Colecistitis aguda y crónica|colecistitis aguda cronica
576.1|-|colangitis / colangitis aguda / triada charcot / ictericia fiebre dolor hipocondrio derecho
576.2|Obstrucción de vía biliar|obstruccion via biliar ictericia obstructiva|OM01
577.0|-|pancreatitis aguda / pancreatitis aguda biliar / pancreatitis aguda grave / pancreatitis necrohemorragica / lipasa elevada
577.1|Pancreatitis crónica|pancreatitis cronica
577.2|Quiste de páncreas|pseudoquiste pancreatico quiste pancreas
578.9|-|hemorragia digestiva alta / hda / hemorragia digestiva / sangrado digestivo / hemorragia digestiva baja / hdb
578.0|-|hematemesis / vomitos sangre / vomitos hematicos / vomitos en posos cafe
578.1|-|melenas / heces negras / deposiciones negras / melena
456.0|-|varices esofagicas sangrantes / hemorragia variceal / hemorragia varices / varices gastricas sangrantes
456.20|Varices esofágicas en enfermedad con sangrado|varices esofagicas sangrantes cirrosis hipertension portal
789.59|-|ascitis / ascitis a tension / ascitis refractaria
789.00|-|dolor abdominal / abdominalgia / dolor tripa / dolor barriga
789.03|Dolor en fosa ilíaca derecha|dolor fosa iliaca derecha fid dolor cuadrante inferior derecho
789.01|Dolor en hipocondrio derecho|dolor hipocondrio derecho dolor cuadrante superior derecho
789.06|Dolor epigástrico|dolor epigastrico epigastralgia
789.07|Dolor abdominal generalizado|dolor abdominal generalizado abdomen agudo
787.03|Vómitos|vomitos emesis
787.02|Náuseas|nauseas
787.1|Pirosis|pirosis acidez ardor estomago
787.3|Distensión abdominal / flatulencia|distension abdominal meteorismo flatulencia
787.91|-|diarrea / gastroenteritis diarrea / deposiciones liquidas
558.9|-|gastroenteritis aguda / gea / gastroenteritis / vomitos y diarrea
008.45|Colitis por Clostridium difficile|clostridium difficile colitis pseudomembranosa diarrea antibiotico
008.8|Infección intestinal vírica|gastroenteritis virica rotavirus norovirus
009.1|Colitis/gastroenteritis infecciosa|gastroenteritis infecciosa colitis infecciosa
005.9|Intoxicación alimentaria|intoxicacion alimentaria toxiinfeccion alimentaria
988.0|Efecto tóxico de pescado y marisco|intoxicacion pescado marisco escombroide ciguatera
988.1|Efecto tóxico de setas|intoxicacion setas hongos amanita
988.2|Efecto tóxico de plantas|intoxicacion plantas
#RENAL / UROLOGÍA
584.5|Fracaso renal agudo con necrosis tubular|necrosis tubular aguda nta fracaso renal agudo nta
584.9|-|fracaso renal agudo / fra / insuficiencia renal aguda / lesion renal aguda / oliguria / anuria / creatinina elevada
585.9|Enfermedad renal crónica NE|enfermedad renal cronica erc insuficiencia renal cronica
585.6|-|enfermedad renal terminal / erc terminal / hemodialisis / dialisis / erc estadio 5
586|Insuficiencia renal NE|insuficiencia renal
580.9|Glomerulonefritis aguda|glomerulonefritis aguda sindrome nefritico
581.9|Síndrome nefrótico|sindrome nefrotico
590.10|Pielonefritis aguda|pielonefritis aguda pielonefritis fiebre dolor lumbar
590.80|-|pielonefritis / infeccion urinaria alta
591|Hidronefrosis|hidronefrosis uropatia obstructiva obstruccion urinaria
592.0|-|litiasis renal / calculo renal / piedra rinon / litiasis urinaria / colico renal
592.1|Cálculo de uréter|calculo ureter litiasis ureteral colico renal ureteral
592.9|Urolitiasis NE|urolitiasis colico nefritico
593.9|Trastorno renal NE|nefropatia
595.0|Cistitis aguda|cistitis aguda cistitis disuria polaquiuria
599.0|-|infeccion urinaria / itu / infeccion tracto urinario / infeccion orina / urosepsis / cistitis
599.60|Uropatía obstructiva NE|uropatia obstructiva obstruccion urinaria
599.70|-|hematuria / sangre orina / orina roja
600.00|Hiperplasia prostática benigna|hiperplasia prostatica benigna hpb prostata
601.0|Prostatitis aguda|prostatitis aguda prostatitis
604.90|Orquitis / epididimitis|orquitis epididimitis dolor testicular
608.20|Torsión testicular|torsion testicular torsion testiculo testiculo agudo|TR07
607.3|Priapismo|priapismo
608.83|Hematoma testicular / escrotal|hematoma escrotal hematoma testicular
788.0|-|colico renal / colico nefritico / dolor renal
788.1|Disuria|disuria escozor miccional
788.20|-|retencion urinaria / globo vesical / retencion aguda orina / imposibilidad orinar
788.5|Oliguria y anuria|oliguria anuria
788.30|Incontinencia urinaria|incontinencia urinaria
996.30|Complicación de dispositivo genitourinario|complicacion sonda vesical sonda obstruida nefrostomia
996.62|Infección de dispositivo vascular|infeccion cateter infeccion vascular bacteriemia cateter infeccion reservorio
996.74|Complicación de dispositivo vascular|complicacion cateter trombosis cateter
#ENDOCRINO / METABÓLICO
250.00|-|diabetes / diabetes mellitus / hiperglucemia / diabetes tipo 2 / dm2 / descompensacion diabetica
250.01|Diabetes tipo 1 sin complicación|diabetes tipo 1 dm1
250.10|-|cetoacidosis diabetica / cad / cetoacidosis / acidosis diabetica / cetonuria glucemia alta
250.20|-|hiperosmolar / coma hiperosmolar / descompensacion hiperosmolar / estado hiperglucemico hiperosmolar / glucemia muy elevada deshidratacion
250.30|Diabetes con otro coma|coma diabetico
251.0|-|hipoglucemia grave coma / coma hipoglucemico / hipoglucemia con perdida conciencia
251.2|Hipoglucemia NE|hipoglucemia glucemia baja azucar baja
250.80|Diabetes con hipoglucemia|hipoglucemia diabetico hipoglucemia insulina hipoglucemia sulfonilurea
242.90|-|tirotoxicosis / tormenta tiroidea / crisis tirotoxica / hipertiroidismo grave
244.9|-|hipotiroidismo / coma mixedematoso / mixedema
255.41|Insuficiencia suprarrenal|insuficiencia suprarrenal crisis addisoniana addison crisis suprarrenal
255.0|Síndrome de Cushing|cushing hipercortisolismo
253.5|Diabetes insípida|diabetes insipida
276.0|-|hipernatremia / sodio alto / sodio elevado
276.1|-|hiponatremia / sodio bajo / sodio disminuido / siadh
276.2|-|acidosis / acidosis metabolica / acidosis lactica / ph bajo
276.3|Alcalosis|alcalosis alcalosis metabolica
276.4|Trastorno mixto ácido-base|trastorno mixto acido base
276.51|-|deshidratacion / hipovolemia / depleccion volumen
276.6|Sobrecarga de líquidos|sobrecarga hidrica sobrecarga liquidos
276.7|-|hiperpotasemia / hiperkalemia / potasio alto / potasio elevado
276.8|-|hipopotasemia / hipokalemia / potasio bajo
275.2|Trastorno del metabolismo del magnesio|hipomagnesemia hipermagnesemia magnesio
275.42|Hipercalcemia|hipercalcemia calcio alto
275.41|Hipocalcemia|hipocalcemia calcio bajo
272.4|Hiperlipidemia NE|hiperlipidemia hipercolesterolemia dislipemia
278.00|Obesidad|obesidad
263.9|Desnutrición|desnutricion malnutricion
728.88|Rabdomiólisis|rabdomiolisis cpk elevada aplastamiento mioglobinuria
790.4|Elevación de transaminasas|transaminasas elevadas hipertransaminasemia
790.6|Otros hallazgos hematológicos anormales|analitica alterada
#HEMATOLOGÍA / ONCOLOGÍA
280.9|Anemia ferropénica|anemia ferropenica anemia hierro
285.1|-|anemia aguda / anemia aguda hemorragica / anemia posthemorragica / hemoglobina baja sangrado
285.9|-|anemia / anemia NE / hemoglobina baja
282.62|Drepanocitosis con crisis|drepanocitosis crisis falciforme crisis anemia falciforme
282.60|Drepanocitosis NE|drepanocitosis anemia falciforme
283.9|Anemia hemolítica adquirida|anemia hemolitica
287.5|-|trombocitopenia / plaquetas bajas / plaquetopenia
287.4|Púrpura trombocitopénica secundaria|purpura trombocitopenica secundaria
287.31|Púrpura trombocitopénica inmune|pti purpura trombocitopenica idiopatica
287.0|Púrpura alérgica|purpura alergica henoch schonlein
286.6|-|cid / coagulacion intravascular diseminada / coagulopatia consumo
286.9|Trastorno de la coagulación NE|coagulopatia trastorno coagulacion
286.0|Hemofilia A|hemofilia a hemofilia
288.00|Neutropenia NE|neutropenia
288.03|Neutropenia por fármacos|neutropenia farmacos quimioterapia neutropenia febril fiebre neutropenica
V58.61|Uso crónico de anticoagulantes|anticoagulado anticoagulantes sintrom acenocumarol warfarina
790.92|Alteración del tiempo de coagulación|inr elevado inr alto coagulacion alterada sobreanticoagulacion
964.2|Intoxicación por anticoagulantes|intoxicacion anticoagulantes sobredosis sintrom
162.9|-|cancer pulmon / neoplasia pulmon / tumor pulmonar / carcinoma pulmon
153.9|Neoplasia maligna de colon|cancer colon neoplasia colon tumor colon
154.1|Neoplasia maligna de recto|cancer recto neoplasia rectal
150.9|Neoplasia maligna de esófago|cancer esofago neoplasia esofago
151.9|Neoplasia maligna de estómago|cancer gastrico neoplasia estomago
155.0|Neoplasia maligna de hígado|hepatocarcinoma cancer higado
157.9|Neoplasia maligna de páncreas|cancer pancreas neoplasia pancreas
174.9|Neoplasia maligna de mama|cancer mama neoplasia mama
185|Neoplasia maligna de próstata|cancer prostata neoplasia prostata
188.9|Neoplasia maligna de vejiga|cancer vejiga neoplasia vesical
189.0|Neoplasia maligna de riñón|cancer rinon neoplasia renal
183.0|Neoplasia maligna de ovario|cancer ovario neoplasia ovarica
180.9|Neoplasia maligna de cérvix|cancer cervix cancer cuello uterino
199.1|Neoplasia maligna (otra localización)|cancer neoplasia tumor maligno carcinoma
202.80|Linfoma NE|linfoma
204.00|Leucemia linfoblástica aguda|leucemia linfoblastica aguda lla
205.00|Leucemia mieloide aguda|leucemia mieloide aguda lma
208.00|Leucemia aguda NE|leucemia aguda
203.00|Mieloma múltiple|mieloma multiple mieloma
198.82|Metástasis genitales|metastasis genitales
338.3|Dolor oncológico|dolor oncologico dolor neoplasico
V66.7|-|paliativo / paliativos / cuidados paliativos / terminal / final de vida / sedacion paliativa / enfermedad terminal
V49.86|No reanimar (DNR)|no reanimar orden no reanimacion dnr
#INFECCIOSAS
038.9|-|sepsis / septicemia / bacteriemia / infeccion grave / sepsis origen urinario / sepsis abdominal / sepsis respiratoria
038.0|Septicemia estreptocócica|sepsis estreptococica estreptococo
038.10|Septicemia estafilocócica|sepsis estafilococica estafilococo
038.11|Septicemia por S. aureus meticilín sensible|sepsis staphylococcus aureus sams
038.12|Septicemia por SARM|sepsis sarm staphylococcus aureus resistente
038.40|Septicemia por gramnegativos|sepsis gram negativos gramnegativos
038.42|Septicemia por Escherichia coli|sepsis escherichia coli e coli
038.43|Septicemia por Pseudomonas|sepsis pseudomonas
995.90|SIRS NE|sirs respuesta inflamatoria sistemica
995.91|Sepsis|sepsis sin disfuncion organica
995.92|-|sepsis grave / sepsis con disfuncion organica / sepsis hipotension / sepsis grave hipoperfusion
995.93|SIRS no infeccioso sin disfunción orgánica|sirs no infeccioso
995.94|SIRS no infeccioso con disfunción orgánica|sirs no infeccioso disfuncion organica
785.52|-|shock septico / sepsis shock / shock refractario noradrenalina / hipotension refractaria sepsis
790.7|Bacteriemia|bacteriemia hemocultivos positivos
682.9|-|celulitis / erisipela / infeccion piel partes blandas / celulitis pierna
682.1|Celulitis de cuello|celulitis cuello angina ludwig
682.3|Celulitis de miembro superior|celulitis brazo
682.6|Celulitis de pierna|celulitis pierna celulitis miembro inferior
681.00|Celulitis de dedo|celulitis dedo panadizo
682.0|Celulitis de cara|celulitis facial celulitis cara
686.9|Infección cutánea local NE|infeccion cutanea absceso piel
728.86|-|fascitis necrotizante / gangrena / gangrena fournier / infeccion necrotizante
608.83|Trastorno vascular genital masculino (hematoma / Fournier)|fournier gangrena perineal gangrena genital
040.0|Gangrena gaseosa|gangrena gaseosa clostridium
730.00|Osteomielitis aguda|osteomielitis aguda osteomielitis
711.00|Artritis séptica|artritis septica artritis purulenta articulacion caliente
421.0|-|endocarditis / endocarditis infecciosa / endocarditis aguda / endocarditis bacteriana
420.90|Pericarditis aguda|pericarditis aguda pericarditis dolor pericardico
422.90|Miocarditis aguda NE|miocarditis aguda miocarditis
053.9|-|herpes zoster / zoster / culebrilla
052.9|Varicela|varicela
055.9|Sarampión|sarampion
075|Mononucleosis infecciosa|mononucleosis
042|-|vih / sida / infeccion vih
136.3|Neumocistosis|neumocistosis pneumocystis jiroveci neumonia pneumocystis
011.90|-|tuberculosis / tbc / tuberculosis pulmonar
084.6|-|malaria / paludismo
061|Dengue|dengue
082.9|Rickettsiosis|rickettsiosis fiebre botonosa
088.81|Enfermedad de Lyme|lyme borreliosis
037|Tétanos|tetanos
071|Rabia|rabia
017.90|Tuberculosis extrapulmonar|tuberculosis extrapulmonar
027.0|Listeriosis|listeriosis
780.60|-|fiebre / febricula / fiebre sin foco / sindrome febril
780.61|Fiebre asociada a otras afecciones|fiebre asociada
780.62|Fiebre postprocedimiento|fiebre postoperatoria fiebre postprocedimiento
780.64|Escalofríos|escalofrios tiritona
780.65|Hipotermia no ambiental|hipotermia no ambiental
780.60|-|fod fiebre origen desconocido
#TRAUMA: TÓRAX, ABDOMEN, VASCULAR
807.01|Fractura de una costilla|fractura costilla fractura costal una costilla|TR07|4
807.02|Fractura de dos costillas|fractura dos costillas fracturas costales|TR07|4
807.03|Fractura de tres costillas|fractura tres costillas fracturas costales|TR07|4
807.04|Fractura de cuatro costillas|fractura cuatro costillas fracturas costales|TR07|4
807.09|Fractura de nueve o más costillas|fractura multiples costillas fracturas costales multiples|TR06|4
807.4|Tórax inestable (volet costal)|torax inestable volet costal volet flail chest|TR06|4
807.2|Fractura de esternón cerrada|fractura esternon|TR07|4
860.2|Hemotórax traumático|hemotorax traumatico hemotorax sangre pleural drenaje|TR06|4
860.4|Neumohemotórax traumático|neumohemotorax traumatico|TR06|4
862.0|Lesión de diafragma|rotura diafragmatica lesion diafragma traumatica|TR06|4
863.80|Lesión de órgano digestivo NE|lesion intestinal traumatica lesion visceral hueca perforacion traumatica|TR06|4
866.00|Lesión renal traumática|lesion renal traumatica contusion renal rotura renal|TR06|4
867.0|Lesión de vejiga y uretra|lesion vesical traumatica rotura vejiga lesion uretral|TR06|4
868.00|Lesión intraabdominal NE|lesion intraabdominal traumatismo abdominal herida penetrante abdominal traumatismo abdominal cerrado|TR06|4
864.00|-|lesion hepatica / laceracion hepatica / traumatismo hepatico
865.00|-|lesion esplenica / rotura bazo / laceracion esplenica
808.0|Fractura de acetábulo|fractura acetabulo fractura acetabular|TR06|4
808.2|Fractura de pubis|fractura pubis rama iliopubiana|TR06|4
808.8|Fractura de pelvis NE cerrada|fractura pelvis inestable fractura pelvica libro abierto|TR06|4
820.8|Fractura de cuello de fémur NE cerrada|fractura cuello femur fractura cadera fractura subcapital|TR07
820.21|Fractura intertrocantérea de fémur|fractura intertrocanterea fractura pertrocanterea fractura cadera|TR07
820.22|Fractura subtrocantérea de fémur|fractura subtrocanterea|TR07
821.01|Fractura de diáfisis femoral|fractura diafisis femur fractura femur|TR07|4
821.20|Fractura de extremo distal de fémur|fractura femur distal fractura supracondilea femur|TR07
822.0|Fractura de rótula cerrada|fractura rotula|TR07
823.00|Fractura de extremo proximal de tibia/peroné|fractura tibia proximal fractura platillo tibial|TR07
823.20|Fractura de diáfisis de tibia|fractura diafisis tibia fractura tibia|TR07
824.0|Fractura de maléolo medial|fractura maleolo medial|TR07
824.2|Fractura de maléolo lateral|fractura maleolo lateral fractura peroné distal|TR07
824.4|Fractura bimaleolar|fractura bimaleolar|TR07
824.6|Fractura trimaleolar|fractura trimaleolar|TR07
825.0|Fractura de calcáneo|fractura calcaneo|TR07
827.0|Fractura de miembro inferior (otra)|fractura miembro inferior|TR07
828.0|Fracturas múltiples de miembros inferiores|fracturas multiples miembros inferiores|TR06|4
811.00|Fractura de escápula|fractura escapula omoplato|TR07
812.00|Fractura de extremo proximal de húmero|fractura humero proximal fractura cuello quirurgico humero|TR07
812.21|Fractura de diáfisis de húmero|fractura diafisis humero fractura humero|TR07
812.40|Fractura de extremo distal de húmero|fractura humero distal supracondilea humero|TR07
813.00|Fractura de extremo proximal de antebrazo|fractura olecranon fractura cabeza radio|TR07
813.41|Fractura de Colles|fractura colles fractura radio distal muneca|TR07
815.00|Fractura de metacarpiano|fractura metacarpiano fractura mano|TR07
816.00|Fractura de falange de mano|fractura falange dedo mano|TR07
818.0|Fracturas múltiples de miembro superior|fracturas multiples miembro superior|TR07
829.0|Fractura de hueso NE|fractura hueso fractura NE hueso roto|TR07
832.00|Luxación de codo|luxacion codo|TR07
833.00|Luxación de muñeca|luxacion muneca|TR07
836.50|Luxación de rodilla|luxacion rodilla|TR07
836.3|Luxación de rótula|luxacion rotula|TR07
837.0|Luxación de tobillo|luxacion tobillo|TR07
839.00|Luxación vertebral cervical|luxacion cervical luxacion vertebral|TR05|4
840.9|Esguince de hombro|esguince hombro
842.00|Esguince de muñeca|esguince muneca
844.9|Esguince de rodilla|esguince rodilla lesion ligamento cruzado
922.1|Contusión de pared torácica|contusion toracica contusion costal golpe torax
922.2|Contusión de pared abdominal|contusion abdominal golpe abdomen
920|Contusión de cara/cuero cabelludo|contusion facial hematoma cara contusion cuero cabelludo
924.9|Contusión de miembro inferior|contusion pierna hematoma pierna
923.9|Contusión de miembro superior|contusion brazo hematoma brazo
910.0|Abrasión|abrasion erosion
873.0|Herida abierta de cuero cabelludo|herida cuero cabelludo herida craneal laceracion cuero cabelludo
873.4|Herida abierta de cara|herida facial laceracion facial herida cara
874.8|Herida abierta de cuello|herida cuello herida cervical penetrante
875.0|Herida abierta de pared torácica|herida torax herida toracica penetrante
879.2|Herida abierta de pared abdominal|herida abdominal herida abdominal penetrante
879.8|-|herida arma blanca / herida cuchillo / herida punzante / herida por arma de fuego / herida bala / herida disparo / herida penetrante
882.0|Herida abierta de mano|herida mano laceracion mano
891.0|Herida abierta de pierna|herida pierna laceracion pierna
900.00|Lesión de vasos del cuello|lesion carotida traumatica lesion yugular herida vascular cuello|TR06|4
902.0|Lesión de aorta abdominal|lesion aorta abdominal traumatica|CV01|4
903.00|Lesión de vasos de miembro superior|lesion vascular brazo lesion arteria humeral|CV01|4
904.0|Lesión de vasos femorales|lesion arteria femoral herida femoral hemorragia femoral|CV01|4
958.0|Embolia gaseosa traumática|embolia gaseosa traumatica embolia aire
958.1|Embolia grasa traumática|embolia grasa
958.5|Anuria traumática|anuria traumatica sindrome aplastamiento
958.7|Enfisema subcutáneo traumático|enfisema subcutaneo traumatico
958.90|Síndrome compartimental|sindrome compartimental compartimental
958.91|Síndrome compartimental de miembro superior|sindrome compartimental brazo antebrazo
958.92|Síndrome compartimental de miembro inferior|sindrome compartimental pierna
959.8|-|politraumatizado / politraumatismo / accidente trafico / atropello / precipitado / caida de altura / accidente moto / accidente coche / traumatismo grave / trauma multiple
959.7|Lesión de rodilla/pierna/tobillo/pie|traumatismo pierna traumatismo rodilla
959.6|Lesión de cadera y muslo|traumatismo cadera traumatismo muslo
959.19|Lesión de tronco (otra)|traumatismo tronco traumatismo espalda
959.12|Lesión de espalda (otra)|traumatismo espalda contusion espalda
959.09|Lesión de cara y cuello|traumatismo facial traumatismo cuello
959.4|Lesión de mano|traumatismo mano
959.3|Lesión de antebrazo|traumatismo antebrazo
959.2|Lesión de hombro y brazo|traumatismo hombro traumatismo brazo
959.9|Lesión NE|traumatismo traumatismo NE lesion NE
941.30|Quemadura de cara y cuello (espesor total)|quemadura facial quemadura cara cuello
942.30|Quemadura de tronco (espesor total)|quemadura tronco quemadura torax abdomen espalda
943.30|Quemadura de miembro superior|quemadura brazo antebrazo
944.30|Quemadura de mano|quemadura mano
945.30|Quemadura de miembro inferior|quemadura pierna pie
946.0|Quemaduras múltiples|quemaduras multiples quemadura extensa gran quemado
947.1|Quemadura de laringe, tráquea y pulmón|quemadura via aerea quemadura inhalacion lesion inhalatoria|UC01|4
948.00|Quemadura según superficie corporal|quemadura porcentaje superficie corporal scq gran quemado|TR02|4
949.1|Quemadura de primer grado|quemadura primer grado eritema solar quemadura solar
949.2|Quemadura de segundo grado|quemadura segundo grado ampollas quemadura dermica
949.3|Quemadura de tercer grado|quemadura tercer grado quemadura espesor total
987.9|Efecto tóxico de humo / gases (inhalación)|inhalacion humo inhalacion gases inhalacion humos incendio intoxicacion humo|UC01
506.0|Neumonitis por humos y vapores|neumonitis humos neumonitis quimica inhalacion vapores
991.3|Congelación NE|congelacion frostbite pie congelado mano congelada
992.1|Síncope por calor|sincope calor
992.2|Calambres por calor|calambres calor
992.5|Agotamiento por calor|agotamiento calor golpe calor leve
993.2|Barotrauma|barotrauma
993.3|Enfermedad por descompresión|enfermedad descompresion buceo accidente buceo embolia gaseosa buceo|OM06
994.0|Efectos del rayo|rayo fulguracion
994.9|Efecto ambiental NE|efecto ambiental
#INTOXICACIONES
962.3|Intoxicación por insulina / antidiabéticos|intoxicacion insulina sobredosis insulina antidiabeticos metformina|UC01
965.00|Intoxicación por opiáceos NE|intoxicacion opiaceos sobredosis opioides depresion respiratoria miosis|UC01
965.01|Intoxicación por heroína|intoxicacion heroina sobredosis heroina|UC01
965.02|Intoxicación por metadona|intoxicacion metadona|UC01
965.09|Intoxicación por otros opiáceos|intoxicacion morfina fentanilo tramadol codeina|UC01
965.1|Intoxicación por salicilatos|intoxicacion aspirina intoxicacion salicilatos|UC01
965.4|Intoxicación por paracetamol|intoxicacion paracetamol sobredosis paracetamol acetaminofen|UC01
967.0|Intoxicación por barbitúricos|intoxicacion barbituricos fenobarbital|UC01
968.0|Intoxicación por anestésicos|intoxicacion anestesicos
969.00|Intoxicación por antidepresivos NE|intoxicacion antidepresivos|UC01
969.05|Intoxicación por antidepresivos tricíclicos|intoxicacion triciclicos amitriptilina|UC01
969.2|Intoxicación por antipsicóticos|intoxicacion antipsicoticos haloperidol|UC01
969.4|-|intoxicacion benzodiacepinas / sobredosis benzodiacepinas / intoxicacion diazepam / intoxicacion alprazolam / intoxicacion lorazepam
969.6|Intoxicación por psicodislépticos|intoxicacion lsd intoxicacion cannabis intoxicacion alucinogenos|UC01
969.7|Intoxicación por psicoestimulantes|intoxicacion anfetaminas intoxicacion extasis mdma intoxicacion metanfetamina|UC01
970.81|-|intoxicacion cocaina / sobredosis cocaina / intoxicacion crack
971.1|Intoxicación por atropina / anticolinérgicos|intoxicacion atropina anticolinergicos|UC01
972.0|Intoxicación por digitálicos|intoxicacion digoxina intoxicacion digital|UC01
972.1|Intoxicación por antiarrítmicos / betabloqueantes|intoxicacion antiarritmicos intoxicacion betabloqueantes sobredosis betabloqueantes|UC01
977.9|-|intoxicacion medicamentosa / sobredosis farmacos / intoxicacion pastillas / ingesta medicamentos / intoxicacion polimedicamentosa / intoxicacion voluntaria
980.0|-|intoxicacion etilica / intoxicacion alcohol / borracho / coma etilico / etilismo agudo
980.1|Intoxicación por metanol|intoxicacion metanol alcohol metilico|UC01
983.2|Intoxicación por cáusticos|intoxicacion caustico ingesta caustico lejia ingesta lejia amoniaco|UC01
984.9|Intoxicación por plomo|intoxicacion plomo saturnismo
987.0|Intoxicación por gas natural / butano|intoxicacion gas butano intoxicacion gas natural|UC01
989.0|Intoxicación por cianuro|intoxicacion cianuro|UC01
989.3|-|organofosforados / intoxicacion insecticida / intoxicacion pesticida / carbamatos / intoxicacion plaguicidas
989.4|Intoxicación por otros pesticidas|intoxicacion herbicida paraquat plaguicida|UC01
989.89|Intoxicación por otras sustancias|intoxicacion otras sustancias intoxicacion producto domestico|UC01
986|-|monoxido carbono / intoxicacion co / intoxicacion monoxido / intoxicacion humo calefaccion carboxihemoglobina
303.00|Intoxicación alcohólica aguda (alcoholismo)|intoxicacion alcoholica aguda alcoholico borrachera
305.00|Abuso de alcohol|abuso alcohol consumo excesivo alcohol
291.0|Delirium tremens|delirium tremens abstinencia alcohol alucinaciones
291.81|-|abstinencia alcoholica / sindrome abstinencia alcohol / temblor alcohol
292.0|-|abstinencia drogas / sindrome abstinencia / mono abstinencia opiaceos
292.12|Alucinaciones inducidas por drogas|alucinaciones drogas psicosis toxica
304.00|Dependencia de opiáceos|dependencia opiaceos adiccion heroina
304.20|Dependencia de cocaína|dependencia cocaina adiccion cocaina
304.30|Dependencia de cannabis|dependencia cannabis
995.20|Reacción adversa a fármaco NE|reaccion adversa farmaco efecto adverso medicacion
995.27|Alergia a fármaco (otra)|alergia medicamentosa reaccion alergica farmaco
995.3|Alergia NE|alergia reaccion alergica
995.60|Anafilaxia por alimento NE|anafilaxia alimento alergia alimentaria grave|UC01
995.0|-|anafilaxia / shock anafilactico / reaccion alergica grave / alergia grave
995.1|-|angioedema / edema glotis / edema lengua / edema labios
999.4|Anafilaxia por suero|anafilaxia suero anafilaxia contraste|UC01
695.13|Síndrome de Stevens-Johnson|stevens johnson sindrome stevens johnson
695.15|Necrólisis epidérmica tóxica|necrolisis epidermica toxica nET lyell
695.10|Eritema multiforme|eritema multiforme
692.9|Dermatitis de contacto NE|dermatitis contacto
693.0|Dermatitis por fármacos|dermatitis farmaco exantema farmaco
708.0|-|urticaria alergica / urticaria / ronchas
708.9|Urticaria NE|urticaria aguda
782.1|Exantema|exantema rash erupcion cutanea
989.5|-|picadura / mordedura animal venenoso / veneno serpiente / picadura medusa / picadura abeja avispa / mordedura vibora / picadura aranya / picadura escorpion
879.8|-|mordedura / mordedura de perro / mordedura humana / mordedura animal
#OBSTETRICIA / GINECOLOGÍA
630|Mola hidatiforme|mola hidatiforme embarazo molar
631|Otro huevo anormal|huevo anormal
632|Aborto retenido|aborto retenido aborto diferido
633.10|Embarazo tubárico|embarazo tubarico embarazo ectopico tubarico
633.90|-|embarazo ectopico / ectopico / embarazo extrauterino / ectopico roto
634.00|Aborto espontáneo complicado por infección|aborto septico aborto infectado
634.91|Aborto espontáneo incompleto|aborto incompleto restos ovulares aborto en curso incompleto
634.90|-|aborto espontaneo / aborto / aborto en curso / aborto incompleto / perdida embarazo / legrado
640.03|-|amenaza aborto / sangrado primer trimestre / hemorragia gestacion temprana / metrorragia embarazo
641.13|Hemorragia por placenta previa (anteparto)|placenta previa sangrado placenta previa hemorragia anteparto|OM10
641.23|Desprendimiento prematuro de placenta (anteparto)|desprendimiento placenta abruptio placentae dppni abruptio|OM10
642.43|Preeclampsia leve (anteparto)|preeclampsia leve hipertension gestacional|OM10
642.53|Preeclampsia grave (anteparto)|preeclampsia grave hellp sindrome hellp|OM10
642.63|Eclampsia (anteparto)|eclampsia convulsion embarazada|OM10
642.73|Preeclampsia sobreañadida a hipertensión|preeclampsia superpuesta preeclampsia sobreanadida|OM10
643.03|Hiperemesis gravídica leve|hiperemesis gravidica vomitos embarazo|OM10
644.03|-|amenaza parto prematuro / contracciones prematuras / amenaza parto pretermino / parto prematuro / contracciones embarazada
644.13|Falso trabajo de parto|falso trabajo parto contracciones irregulares embarazada
645.13|Embarazo prolongado|embarazo prolongado postermino postmaduro
646.63|Infección genitourinaria en el embarazo|infeccion urinaria embarazo pielonefritis embarazada
648.03|Diabetes en el embarazo|diabetes embarazo diabetes pregestacional
648.83|Diabetes gestacional|diabetes gestacional intolerancia glucosa embarazo
651.03|Gestación gemelar (anteparto)|embarazo gemelar gemelos gestacion gemelar|OM10
656.33|Sufrimiento fetal (anteparto)|sufrimiento fetal riesgo perdida bienestar fetal bradicardia fetal|OM10
656.43|Muerte fetal intrauterina|muerte fetal intrauterina mfi feto muerto|OM10
658.13|Rotura prematura de membranas|rotura prematura membranas bolsa rota rpm rotura bolsa liquido amniotico|OM10
658.43|Infección amniótica|corioamnionitis infeccion amniotica fiebre intraparto|OM10
660.00|Obstrucción del parto|parto obstruido distocia distocia hombros
663.03|Prolapso de cordón umbilical|prolapso cordon cordon umbilical prolapso|OM10
665.01|Rotura uterina|rotura uterina dehiscencia cesarea previa
666.02|Hemorragia del tercer estadio del parto|hemorragia alumbramiento hemorragia tercer estadio
666.12|Hemorragia posparto inmediata|hemorragia postparto hemorragia posparto atonia uterina hpp|OM10
667.02|Retención de placenta|placenta retenida retencion placentaria alumbramiento incompleto
669.12|Shock obstétrico|shock obstetrico shock hemorragico parto
670.02|Infección puerperal|infeccion puerperal sepsis puerperal fiebre puerperal endometritis
673.22|Embolia obstétrica por coágulo|embolia pulmonar puerperio embolia obstetrica trombosis puerperio
675.24|Mastitis no purulenta puerperal|mastitis puerperal mastitis lactancia
675.14|Absceso de mama puerperal|absceso mama puerperal absceso mamario
650|-|parto normal / expulsivo / parto en curso / parto en domicilio / parto extrahospitalario / parto en ambulancia / trabajo parto
644.21|-|parto prematuro / parto pretermino / parto prematuro extrahospitalario / expulsivo prematuro
614.9|-|enfermedad inflamatoria pelvica / eip / anexitis / salpingitis
620.2|Quiste de ovario|quiste ovario quiste ovarico
620.5|Torsión de ovario|torsion ovario torsion anexial
625.9|Dolor pélvico (síntoma)|dolor pelvico dolor hipogastrico mujer
626.2|Menorragia|menorragia regla abundante sangrado menstrual abundante
626.8|Sangrado uterino disfuncional|sangrado uterino disfuncional metrorragia
627.1|Sangrado posmenopáusico|sangrado postmenopausico metrorragia postmenopausia
616.3|Absceso de Bartholin|absceso bartholin
218.9|Leiomioma uterino|mioma miomas fibroma uterino
V22.2|Embarazo confirmado (incidental)|embarazada embarazo gestante gestacion
#NEONATAL Y PEDIATRÍA
764.90|Crecimiento fetal alterado NE|bajo peso gestacional cir recien nacido
765.18|Prematuridad: peso 2000-2499 g|prematuro peso 2000 2499 pretermino bajo peso|UC02
765.1|-|prematuro / prematuridad / pretermino / recien nacido prematuro / gran prematuro / prematuro extremo
765.00|Inmadurez extrema (peso extremadamente bajo)|recien nacido peso extremadamente bajo menos 1000 gramos gran prematuro extremo|UC02
765.28|Gestación 35-36 semanas|prematuro tardio 35 36 semanas|UC02
765.27|Gestación 33-34 semanas|prematuro 33 34 semanas|UC02
765.26|Gestación 31-32 semanas|prematuro 31 32 semanas|UC02
767.0|Hemorragia subdural y cerebral por traumatismo del parto|hemorragia subdural trauma parto hemorragia cerebral parto|UC02
767.2|Fractura de clavícula del recién nacido|fractura clavicula parto fractura clavicula recien nacido
768.5|-|asfixia perinatal / asfixia grave nacimiento / hipoxia perinatal / apgar bajo / reanimacion neonatal / hipotermia terapeutica
768.6|Asfixia perinatal leve-moderada|asfixia leve moderada apgar bajo
768.73|Encefalopatía hipóxico-isquémica grave|encefalopatia hipoxico isquemica grave eih grave|UC03
768.72|Encefalopatía hipóxico-isquémica moderada|encefalopatia hipoxico isquemica moderada eih|UC03
769|-|distres respiratorio neonatal / sindrome distres respiratorio recien nacido / membrana hialina / enfermedad membrana hialina / sdr neonatal
770.0|Neumonía congénita|neumonia congenita neumonia neonatal
770.12|Síndrome de aspiración meconial con síntomas|aspiracion meconio sam liquido meconial|UC02
770.6|Taquipnea transitoria del recién nacido|taquipnea transitoria pulmon humedo ttrn
770.7|Displasia broncopulmonar|displasia broncopulmonar dbp enfermedad pulmonar cronica neonatal
770.81|Apnea primaria del recién nacido|apnea recien nacido apnea neonatal apnea prematuro
770.84|Fallo respiratorio del recién nacido|fallo respiratorio neonatal insuficiencia respiratoria recien nacido|UC02
771.1|Infección congénita por CMV|citomegalovirus congenito cmv
772.14|Hemorragia intraventricular grado IV|hemorragia intraventricular grado iv hiv grado 4|UC02
772.10|Hemorragia intraventricular NE|hemorragia intraventricular hiv prematuro|UC02
773.0|Enfermedad hemolítica por Rh|enfermedad hemolitica rh isoinmunizacion rh
773.1|Enfermedad hemolítica por ABO|enfermedad hemolitica abo incompatibilidad abo
774.2|Ictericia neonatal del prematuro|ictericia prematuro hiperbilirrubinemia prematuro
774.7|Kernicterus|kernicterus encefalopatia bilirrubinica
775.0|Síndrome del hijo de madre diabética|hijo madre diabetica macrosomia
776.0|Enfermedad hemorrágica del recién nacido|enfermedad hemorragica recien nacido deficit vitamina k
776.4|Policitemia neonatal|policitemia neonatal
777.50|Enterocolitis necrotizante|enterocolitis necrotizante nec neumatosis intestinal|UC02
778.0|Hidrops fetal no inmune|hidrops fetal hidrops
778.3|Hipotermia del recién nacido|hipotermia recien nacido hipotermia neonatal
779.0|-|convulsiones neonatales / crisis neonatales / convulsion recien nacido
779.2|Depresión del SNC del recién nacido|depresion sistema nervioso recien nacido hipotonia neonatal letargia neonatal
779.31|Problemas de alimentación del recién nacido|dificultad alimentacion recien nacido rechazo toma
779.9|Afección neonatal NE|recien nacido neonato patologia neonatal
741.90|Espina bífida|espina bifida mielomeningocele
742.3|Hidrocefalia congénita|hidrocefalia congenita
745.10|Transposición de grandes vasos|transposicion grandes vasos tgv|CV02
745.2|Tetralogía de Fallot|tetralogia fallot fallot crisis hipoxica|CV02
745.4|Comunicación interventricular|comunicacion interventricular civ
745.5|Comunicación interauricular|comunicacion interauricular cia
746.7|Síndrome de corazón izquierdo hipoplásico|corazon izquierdo hipoplasico hipoplasia ventriculo izquierdo|CV02
746.9|-|cardiopatia congenita / ductus dependiente / cardiopatia cianotica / cardiopatia critica neonatal
747.0|Ductus arterioso persistente|ductus arterioso persistente dap
747.10|Coartación de aorta|coartacion aorta|CV02
750.3|Atresia esofágica / fístula traqueoesofágica|atresia esofago fistula traqueoesofagica|UC02
751.1|Atresia/estenosis intestinal|atresia intestinal atresia duodenal estenosis intestinal congenita|UC02
751.3|Enfermedad de Hirschsprung|hirschsprung megacolon congenito
756.6|-|hernia diafragmatica congenita / hernia diafragmatica neonatal
756.72|Onfalocele|onfalocele|UC02
756.73|Gastrosquisis|gastrosquisis|UC02
550.90|-|hernia inguinal / hernia inguinal ninos / hernia inguinal incarcerada nino
995.54|Maltrato físico infantil|maltrato fisico infantil maltrato nino lesiones sospechosas maltrato
995.55|Traumatismo craneal por maltrato (zarandeo)|zarandeo sindrome nino zarandeado traumatismo craneal abusivo|NE02
995.59|Maltrato infantil (otro)|negligencia infantil abandono nino maltrato
995.80|Maltrato de adulto NE|maltrato adulto violencia genero agresion
995.81|Maltrato físico de adulto|violencia genero agresion fisica pareja maltrato fisico
995.83|Abuso sexual de adulto|agresion sexual violacion abuso sexual
V71.5|Observación tras presunta violación|agresion sexual observacion
780.31|-|convulsion febril / convulsion fiebre nino / crisis febril
034.1|Escarlatina|escarlatina
057.9|Exantema vírico NE|exantema virico eritema infeccioso quinta enfermedad
#SÍNTOMAS Y SIGNOS
786.51|Dolor precordial|dolor precordial dolor retroesternal
786.59|Dolor torácico (otro)|dolor toracico atipico dolor pleuritico dolor pared toracica costocondritis
786.52|Dolor torácico respiratorio / odinofagia|dolor respiratorio
786.8|Hipo|hipo singulto
784.1|Dolor de garganta|dolor garganta odinofagia
784.7|Epistaxis|epistaxis hemorragia nasal sangrado nariz
784.8|Hemorragia de garganta|hemorragia garganta sangrado orofaringe
784.99|Síntoma de cabeza y cuello (otro)|sintoma cabeza cuello
782.3|Edema|edema hinchazon piernas
782.4|Ictericia|ictericia coloracion amarilla piel
782.61|Palidez|palidez
782.7|Equimosis / hematoma espontáneo|equimosis hematomas espontaneos petequias
783.0|Anorexia|anorexia perdida apetito
783.21|Pérdida de peso|perdida peso adelgazamiento
785.6|Adenopatías|adenopatias ganglios
789.30|Masa abdominal|masa abdominal tumoracion abdominal
780.79|Astenia / malestar general|astenia malestar general debilidad fatiga cansancio
780.8|Hiperhidrosis|sudoracion profusa sudoracion fria diaforesis
780.96|Dolor generalizado|dolor generalizado
799.3|Debilidad / fallo generalizado|debilidad generalizada fracaso medro
799.4|Caquexia|caquexia
799.89|Otros signos mal definidos|agitacion psicomotriz signos mal definidos
799.9|Otra causa desconocida|enfermedad desconocida causa desconocida
V15.88|Antecedente de caídas|antecedente caidas riesgo caida
#OFTALMO / ORL / OTROS
368.11|Pérdida visual súbita|perdida vision subita perdida visual brusca amaurosis
362.31|Oclusión de arteria central de la retina|oclusion arteria retina ojo ciego subito
365.22|Glaucoma agudo de ángulo cerrado|glaucoma agudo ojo rojo dolor ocular intenso
372.30|Conjuntivitis NE|conjuntivitis ojo rojo
379.91|Dolor ocular|dolor ocular dolor ojo
930.9|Cuerpo extraño en ojo|cuerpo extrano ojo
380.10|Otitis externa|otitis externa
382.9|Otitis media NE|otitis media otitis
386.11|Vértigo posicional paroxístico benigno|vertigo posicional vppb vertigo benigno
386.00|Enfermedad de Ménière|meniere vertigo meniere
386.30|Laberintitis|laberintitis
388.2|Hipoacusia súbita|hipoacusia subita sordera brusca
522.5|Absceso periapical|absceso dental absceso periapical flemon dental
528.3|Celulitis y absceso oral|absceso oral absceso periamigdalino flemon cara
#PSIQUIATRÍA
295.90|Esquizofrenia NE|esquizofrenia brote esquizofrenico
296.20|Episodio depresivo mayor|depresion mayor episodio depresivo mayor depresion grave
296.80|Trastorno bipolar NE|trastorno bipolar bipolar fase maniaca mania
296.00|Episodio maníaco|episodio maniaco mania
307.1|Anorexia nerviosa|anorexia nerviosa trastorno conducta alimentaria
307.51|Bulimia nerviosa|bulimia
308.3|Reacción aguda al estrés|reaccion aguda estres crisis situacional
309.81|Trastorno de estrés postraumático|estres postraumatico tept
300.11|Trastorno de conversión|trastorno conversion crisis psicogena pseudocrisis
300.9|Trastorno neurótico NE|trastorno neurotico
301.9|Trastorno de personalidad NE|trastorno personalidad
V62.84|-|ideacion suicida / intento suicidio / intento autolitico / autolisis / autolesion / riesgo suicida / sobreingesta voluntaria
820|-|fractura femur / fractura de femur / fractura femoral
413.9|-|dolor toracico opresivo irradiado brazo mandibula sudoracion / dolor opresivo pecho esfuerzo
640.03|-|embarazada sangrado / gestante sangrado / embarazada con sangrado vaginal / metrorragia embarazada
641.13|-|embarazada sangrado tercer trimestre / sangrado vaginal embarazada 3 trimestre
949.0|-|quemado / gran quemado / paciente quemado
491.21|-|enfermedad pulmonar obstructiva cronica agudizada / epoc exacerbado / epoc descompensado
642.63|-|embarazada convulsiones / gestante convulsiones / embarazada con convulsiones / convulsion tercer trimestre
`;
const NOTAS={"410.91":"5.º dígito: 1 = episodio inicial (lo habitual en un traslado). Si se conoce la pared: 410.1x anterior, 410.4x inferior, 410.7x subendocárdico (sin elevación ST).","434.91":"Si se conoce el mecanismo: 434.11 embolia, 434.01 trombosis. 5.º dígito 1 = con infarto.","948":"948.xy: x = % de superficie corporal quemada, y = % de 3.er grado.","949.0":"Si se conoce: 941–947 por zona y 948 por % de superficie.","250.10":"5.º dígito: 0 = DM2 / 1 = DM1 (250.11).","805":"4.º dígito = nivel (805.0 cervical, .2 dorsal, .4 lumbar, .6 sacro); 5.º 0 cerrada / 1 abierta.","807.0":"5.º dígito = nº de costillas (807.01 una … 807.09 nueve o más).","959.8":"No hay un código único de politraumatismo: codifica cada lesión y añade 959.8 si procede.","852.2":"5.º dígito (conciencia): 0 NE · 1 sin pérdida · 2 <1 h · 3 1-24 h · 4 >24 h con recuperación · 5 >24 h sin recuperación · 9 NE.","851.8":"5.º dígito según pérdida de conciencia (0 NE, 1 ninguna, 2 <1 h, 3 1-24 h, 4-5 >24 h).","038.9":"Con disfunción orgánica añade 995.92; con shock, 785.52.","995.92":"Con shock séptico añade 785.52.","785.52":"No es diagnóstico principal: va tras 038.x + 995.92.","345.3":"No confundir con 345.2 (petit mal) ni 780.39 (convulsión aislada).","436":"Preferible 434.91 (isquémico) o 431/430 (hemorrágico) si el TC lo confirma.","644.03":"Amenaza de parto prematuro (644.0x; 5.º dígito 3 = anteparto).","977.9":"Si conoces el fármaco, busca su código específico (960-979) y añade E-código de intención.","415.19":"Con cor pulmonale agudo añade 415.0.","427.5":"La causa de la parada (IAM, TEP, FV…) se codifica además.","780.39":"Si es epilepsia conocida: 345.x. Convulsión febril: 780.31.","765.1":"5.º dígito según peso: 765.11 <500 g … 765.18 2000-2499 g.","852.0":"5.º dígito según pérdida de conciencia (0 NE, 1 ninguna, 2 <1 h, 3 1-24 h, 4-5 >24 h).","852.4":"5.º dígito según pérdida de conciencia (0 NE, 1 ninguna, 2 <1 h, 3 1-24 h, 4-5 >24 h).","853.0":"5.º dígito según pérdida de conciencia.","854.0":"5.º dígito según pérdida de conciencia.","800.0":"5.º dígito según conciencia (0 NE … 5 >24 h sin recuperación).","801.0":"5.º dígito según conciencia (0 NE … 5 >24 h sin recuperación).","803.0":"5.º dígito según conciencia (0 NE … 5 >24 h sin recuperación).","803.2":"5.º dígito según conciencia (0 NE … 5 >24 h sin recuperación).","411.89":"Si hay infarto, usa 410.xx.","569.3":"Rectorragia = sangrado rojo por ano; si es melena/HDA usa 578.x.","786.50":"Síntoma: si hay diagnóstico (IAM, TEP, disección…), codifica ese y no el síntoma."};
/* abreviaturas habituales en avisos */
const ABR={iam:"infarto miocardio",iamcest:"infarto miocardio elevacion st stemi",sca:"sindrome coronario agudo",scacest:"infarto miocardio elevacion st stemi",scasest:"angina inestable infarto subendocardico nstemi",stemi:"infarto miocardio elevacion st",nstemi:"infarto subendocardico angina inestable",tce:"traumatismo craneoencefalico craneal",tc:"traumatismo craneal",hda:"hemorragia digestiva alta",hdb:"hemorragia digestiva baja",hd:"hemorragia digestiva",epoc:"enfermedad pulmonar obstructiva cronica",fa:"fibrilacion auricular",tep:"embolia pulmonar",ep:"embolia pulmonar",acv:"ictus accidente cerebrovascular",avc:"ictus accidente cerebrovascular",eap:"edema agudo pulmon",icc:"insuficiencia cardiaca",sdra:"distres respiratorio adulto",ira:"insuficiencia respiratoria aguda",bav:"bloqueo auriculoventricular",tv:"taquicardia ventricular",tsv:"taquicardia supraventricular",fv:"fibrilacion ventricular",tdp:"taquicardia ventricular torsades",ait:"isquemia cerebral transitoria",hsa:"hemorragia subaracnoidea",hic:"hemorragia intracerebral",hsd:"hematoma subdural",hed:"hematoma epidural extradural",itu:"infeccion urinaria",ivu:"infeccion urinaria",tvp:"trombosis venosa profunda",pcr:"parada cardiaca",rcp:"parada cardiaca reanimacion",pr:"parada respiratoria",hta:"hipertension arterial",dm:"diabetes",dm1:"diabetes tipo 1",dm2:"diabetes tipo 2",cad:"cetoacidosis diabetica",fra:"fracaso renal agudo",erc:"enfermedad renal cronica",irc:"insuficiencia renal cronica",ecg:"electrocardiograma",ptx:"neumotorax",vm:"ventilacion mecanica",gea:"gastroenteritis aguda",ovace:"obstruccion via aerea cuerpo extrano",mfi:"muerte fetal intrauterina",rpm:"rotura prematura membranas",dppni:"desprendimiento prematuro placenta",hpp:"hemorragia postparto",eip:"enfermedad inflamatoria pelvica",hpb:"hiperplasia prostatica benigna",mts:"metastasis",lla:"leucemia linfoblastica aguda",lma:"leucemia mieloide aguda",rn:"recien nacido",rnpt:"recien nacido prematuro pretermino",dbp:"displasia broncopulmonar",ttrn:"taquipnea transitoria recien nacido",sam:"aspiracion meconio",nec:"enterocolitis necrotizante",eih:"encefalopatia hipoxico isquemica",tept:"estres postraumatico",pti:"purpura trombocitopenica inmune",cid:"coagulacion intravascular diseminada",sirs:"respuesta inflamatoria sistemica",nac:"neumonia comunidad",wpw:"preexcitacion wolff parkinson white",scq:"superficie corporal quemada",ahr:"amenaza"};
/* frases coloquiales o de otra forma de decirlo → palabras que sí están en el diccionario */
const PHR=[
[/\b(ataque|infarto) (cardiaco|al corazon|del corazon|de corazon)\b|\bataque (al )?corazon\b/g,"infarto miocardio"],
[/\bparada (cardio ?respiratoria|cardiorespiratoria|cardiaca)\b|\bparo (cardio ?respiratorio|cardiorespiratorio|cardiaco)\b|\bsin pulso\b|\bsin constantes\b/g,"parada cardiaca"],
[/\bno respira\b|\bsin respiracion\b|\bapneic[oa]\b/g,"parada respiratoria"],
[/\bderrame cerebral\b|\binfarto cerebral\b|\bembolia cerebral\b|\btrombosis cerebral\b|\bictus isquemic[oa]\b/g,"infarto cerebral ictus isquemico"],
[/\b(falta|escasez) (de )?aire\b|\bsensacion (de )?ahogo\b|\bahogo\b|\bdificultad (para )?respirar\b/g,"disnea"],
[/\bperdida (de )?(la )?(conciencia|conocimiento)\b|\bdesmayo\b|\bse desmaya\b|\blipotimia\b/g,"sincope"],
[/\binconsciente\b|\bno responde\b|\bsin respuesta\b|\bsin conocimiento\b|\bobnubilad[oa]\b/g,"coma alteracion nivel conciencia"],
[/\bdolor (en )?(el )?(pecho|torax)\b|\bopresion (en el )?(pecho|toracica)\b|\bpunzada (en el )?pecho\b/g,"dolor toracico"],
[/\bdolor (de|en) (la )?(barriga|tripa|estomago|vientre|abdomen)\b/g,"dolor abdominal"],
[/\bdolor de cabeza\b/g,"cefalea"],
[/\bdolor de espalda\b/g,"dolor espalda lumbalgia"],
[/\bvomit(o|os) (de |con )?(sangre|hematic\w+)\b|\bvomit(o|os) en posos de cafe\b/g,"hematemesis hemorragia digestiva"],
[/\bsangre (en|por) (las )?(heces|deposiciones)\b|\bheces (negras|alquitranadas)\b/g,"melenas hemorragia digestiva"],
[/\b(tos|esputo) con sangre\b|\bescupe sangre\b|\bexpectora sangre\b/g,"hemoptisis"],
[/\bsangrado (digestivo|gastrointestinal)\b/g,"hemorragia digestiva"],
[/\bsangrado (rectal|por recto|anal)\b/g,"rectorragia"],
[/\bsangrado (por )?(la )?(nariz|nasal)\b/g,"epistaxis"],
[/\b(sin|no) (hay )?(elevacion|supradesnivelacion) (del )?st\b/g,"scasest"],
[/\b(con )?(elevacion|supradesnivelacion) (del )?st\b/g,"scacest"],
[/\bcrisis (convulsiva|epileptica|comicial|tonico clonica)\b|\bataque epileptico\b|\bconvulsiones\b/g,"convulsion crisis epilepsia"],
[/\bazucar (muy )?(baja|bajo)\b|\bbajada de azucar\b|\bglucemia (muy )?baja\b/g,"hipoglucemia"],
[/\bazucar (muy )?(alta|alto)\b|\bglucemia (muy )?(alta|elevada)\b/g,"hiperglucemia diabetes"],
[/\b(presion|tension) (arterial )?(muy )?alta\b/g,"hipertension arterial"],
[/\b(presion|tension) (arterial )?(muy )?baja\b/g,"hipotension"],
[/\bataque de panico\b/g,"crisis panico ansiedad"],
[/\b(pierna|brazo|hueso|cadera|muneca|tobillo|femur) (rota|roto|fracturada|fracturado)\b/g,"fractura $1"],
[/\bcaida (de |desde )?(altura|azotea|andamio|balcon|ventana|arbol|escalera)\b|\bprecipitad[oa]\b|\bdefenestrad[oa]\b/g,"politraumatismo caida altura"],
[/\baccidente (de )?(trafico|circulacion|coche|moto|motocicleta|automovil|carretera|vehiculo|bicicleta)\b|\batropell\w+\b|\bcolision\b|\bsiniestro vial\b/g,"politraumatismo accidente trafico"],
[/\bherida (por )?(arma blanca|cuchillo|punzante)\b|\bapunalad[oa]\b|\bpunalada\b|\bcuchillada\b/g,"herida arma blanca penetrante"],
[/\bherida (por )?(arma de fuego|bala|proyectil|disparo)\b|\bdisparo\b|\bbalazo\b|\btiro\b/g,"herida arma fuego bala penetrante"],
[/\bintento (de )?(suicidio|autolisis|autolitico)\b|\bautolesion\w*\b|\bquiere (morir|matarse)\b/g,"intento suicidio autolisis"],
[/\bdesprendimiento (de )?placenta\b|\babruptio\b/g,"desprendimiento prematuro placenta"],
[/\bbolsa rota\b|\brotura de (la )?bolsa\b|\bha roto aguas\b|\brotura de aguas\b/g,"rotura prematura membranas"],
[/\bhemorragia (cerebral|intracraneal|intraparenquimatosa)\b|\bsangrado cerebral\b/g,"hemorragia intracerebral"],
[/\b(sepsis|infeccion) (de |con )?(origen|foco) (urinari[oa]|respiratori[oa]|abdominal|cutane[oa]|biliar|pulmonar)\b/g,"sepsis $4"],
[/\bchoque\b/g,"shock"],
[/\bparo\b/g,"parada"]
];
/* equivalencias de raíz (sinónimos fuertes de una sola palabra) */
const CAN={iam:"infart",acv:"ictus",avc:"ictus",torax:"toracic",abdomen:"abdominal",corazon:"cardiac",rinon:"renal",higado:"hepatic",estomago:"gastric",pecho:"toracic",sangrado:"hemorragi",sangrante:"hemorragi",sangre:"hemorragi",febril:"fiebr",febricula:"fiebr",aorta:"aortic",epileptic:"epilepsi",cerebro:"cerebral",paro:"parad",pulmon:"pulmonar",cabeza:"cefalea",craneo:"craneal",craneoencefalic:"craneoencefalic"};
const SW=new Set("de la el en y o a al los las del un una uno unos unas con por para que se su sus tras como ante desde es son hay probable probablemente posible sospecha sospechoso sospechosa compatible cuadro clinico clinica paciente varon mujer hombre anos ano edad horas dias presenta presentando presento refiere referido signos signo secundario secundaria tipo nivel grado caso inicio brusco brusca intenso intensa severo severa importante marcado episodio origen etiologia debido contexto mas muy lo le les ha han fue esta estan ser sido a cabo grave graves uci urgencias hemodinamica traslado interhospitalario ingreso valoracion hospital".split(" "));
const NEG=new Set("sin no niega descarta descartado descartada negativo negativa ausencia excluido excluida".split(" "));
const HIS=new Set("antecedente antecedentes ant aps hx previo previa previamente portador portadora".split(" "));
const CODE=/^[ev]?\d{3}(\.\d{1,2})?$/;
function st(w){if(w.length<5||/\d/.test(w))return w;
  if(/(ion|or|al|ar|er|ud|ez|iz)es$/.test(w))w=w.slice(0,-2);else if(w.length>5&&/[^iu]s$/.test(w))w=w.slice(0,-1);
  if(w.length>5&&/[aoe]$/.test(w))w=w.slice(0,-1);return w}
const S=w=>{const s=st(w);return CAN[s]||CAN[w]||s};
const GEN=new Set("otro otra otros otras especificado especificada ne nos agudo aguda cronico cronica sin con por no mencion complicacion fase episodio inicial pared localizacion".split(" ").map(S));
const SYM=/^(78\d|79[0-7]|799\.0|799\.2|799\.3)/,KEEP=new Set(["780.01","780.39","785.50","785.51","785.52","785.59","780.31"]);
/* ---------- utilidades de texto ---------- */
const N=s=>String(s||"").replace(/\b(?:[a-zA-Z]\.){2,}/g,m=>m.replace(/\./g,"")).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/(\d)\.(\d)/g,"$1~$2").replace(/[^a-z0-9~]+/g," ").replace(/~/g,".").replace(/\s+/g," ").trim();
function dl(a,b){const la=a.length,lb=b.length;if(Math.abs(la-lb)>2)return 9;
  let p2=null,p1=Array.from({length:lb+1},(_,j)=>j);
  for(let i=1;i<=la;i++){const c=[i];for(let j=1;j<=lb;j++){const k=a[i-1]===b[j-1]?0:1;let v=Math.min(p1[j]+1,c[j-1]+1,p1[j-1]+k);
    if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])v=Math.min(v,p2[j-2]+1);c[j]=v}p2=p1;p1=c}
  return p1[lb]}
function sim(a,b){if(a===b)return 1;const la=a.length,lb=b.length,m=Math.min(la,lb);if(m<5)return 0;
  if(a.startsWith(b)||b.startsWith(a))return .88;
  let i=0;while(i<m&&a[i]===b[i])i++;if(i>=5&&i>=.78*m)return .72;
  if(Math.abs(la-lb)<=2){const d=dl(a,b);if(d===1&&m>=6)return .84;if(d===2&&m>=9&&i>=4)return .7}
  return 0}
/* ---------- base de datos ---------- */
const DB=[],byCode=new Map();
const add=(c,d,k,t,e)=>{c=c.trim();if(!c)return;let x=byCode.get(c);
  if(!x){if(d==="-")return;x={c,d,k:"",t:t||"",e:e||""};DB.push(x);byCode.set(c,x)}
  else{if(t&&!x.t)x.t=t;if(e&&!x.e)x.e=e}
  if(k)x.k+=(x.k?" / ":"")+k};
if(typeof COD!=="undefined")COD.DX.forEach(x=>add(x.c,x.d,x.k,x.t,x.e));
DATA.split("\n").forEach(l=>{l=l.trim();if(!l||l[0]==="#")return;const a=l.split("|");add(a[0],a[1]||"",a[2]||"",a[3]||"",a[4]||"")});
/* código de traslado por rango cuando la línea no lo trae */
const TRR=[[/^(800|801|803|804|850|851|852|853|854)/,"NE02"],[/^802/,"TR04"],[/^80[56]/,"TR05"],[/^808/,"TR06"],[/^(8[0-2]\d|83\d|84\d)/,"TR07"],[/^(86\d|958|959\.8)/,"TR06"],[/^94\d/,"TR02"],[/^(410\.[0-689])/,"CV03"],[/^(410|411|413|414)/,"CV04"],[/^(427|426)/,"CV05"],[/^43[0-2]/,"NE02"],[/^43[3-8]/,"NE01"],[/^(63[0-9]|64\d|65\d|66\d)/,"OM10"]];
DB.forEach(x=>{if(!x.t||x.t==="OM09"){const r=TRR.find(r=>r[0].test(x.c));if(r)x.t=r[1];else if(!x.t)x.t=""}});
const toks=s=>N(s).split(" ").filter(w=>w.length>=2&&!SW.has(w)).map(S);
const df=new Map(),INV=new Map();
DB.forEach((x,i)=>{
  const dtk=toks(x.d.replace(/\(.*?\)/g,m=>m)),groups=String(x.k).split("/").map(g=>toks(g)).filter(g=>g.length);
  x.dt=new Set(dtk);x.kt=new Set(groups.flat());x.all=new Set([...x.dt,...x.kt]);
  x.dc=[...x.dt].filter(w=>w.length>=3&&!GEN.has(w));
  x.str=" "+[dtk.join(" ")].concat(groups.map(g=>g.join(" "))).join(" | ")+" ";
  x.all.forEach(w=>{df.set(w,(df.get(w)||0)+1);(INV.get(w)||INV.set(w,[]).get(w)).push(i)});
  x.nota=NOTAS[x.c]||(/^(64\d|65\d|66\d|67\d)\.\d/.test(x.c)?"Gestación: 5.º dígito 3 = anteparto, 1-2 = parto, 4 = posparto.":"");
});
const M=DB.length,ID=w=>Math.log((M+1)/((df.get(w)||0)+1))+1,VOC=[...df.keys()];
const vmc=new Map();
function vm(w){let r=vmc.get(w);if(r)return r;const l=[];
  if(df.has(w))l.push([w,1]);for(const v of VOC)if(v!==w){const s=sim(w,v);if(s>0)l.push([v,s])}
  l.sort((a,b)=>b[1]-a[1]);r={l,i:l.length?ID(l[0][0]):0};vmc.set(w,r);return r}
/* ---------- aprendizaje: tus avisos anteriores (diagnóstico → CIE-9 que elegiste) ---------- */
let LM=[],LV=0;
function seed(list){LM=[];(list||[]).forEach(a=>{if(!a||!a.dx||!a.cie)return;
  const t=new Set(toks(a.dx).filter(w=>df.has(w)||w.length>=4)),c=String(a.cie).split(/[,;\s]+/).map(x=>x.trim()).filter(x=>byCode.has(x));
  if(t.size&&c.length)LM.push({t,c})});LV++;cache.clear()}
function boosts(q){const b=new Map();if(!LM.length||!q.length)return b;const qs=new Set(q.map(o=>o.w));
  for(const m of LM){let n=0;m.t.forEach(w=>{if(qs.has(w))n++});const j=n/(qs.size+m.t.size-n);
    if(j>=.6)m.c.forEach(c=>b.set(c,Math.min(.3,(b.get(c)||0)+.16*j)))}return b}
/* ---------- preparar la consulta ---------- */
function prep(seg){
  let s=N(seg);for(const[re,rep]of PHR)s=s.replace(re,rep);
  const raw=s.split(" ").filter(Boolean),out=[];let neg=0,his=false;
  const push=(w,t)=>out.push({w,t});
  for(const w of raw){
    if(NEG.has(w)){neg=2;continue}
    if(w==="ni"){neg=2;continue}
    if(HIS.has(w)){his=true;continue}
    if(SW.has(w)||/^(i|ii|iii|iv|v)$/.test(w)||CODE.test(w)||/^\d+[a-z]{0,3}$/.test(w))continue;
    if(neg>0){neg--;continue}
    const t=his?.2:1;
    if(ABR[w]){ABR[w].split(" ").forEach(e=>{if(!SW.has(e))push(S(e),t*.6)});push(S(w),t)}
    else if(w.length>=2)push(S(w),t)}
  if(out.length&&out.every(o=>o.t<1))out.forEach(o=>o.t=1);
  return out}
function rankQ(q,n,floor){
  const qu=new Map();q.forEach(o=>{const p=qu.get(o.w);if(!p||p.t<o.t)qu.set(o.w,o)});const Q=[...qu.values()];
  if(!Q.length)return[];
  const cand=new Set(),qm=new Map();
  Q.forEach(o=>{vm(o.w).l.forEach(([v,s])=>{(INV.get(v)||[]).forEach(i=>cand.add(i));if(s>(qm.get(v)||0))qm.set(v,s)})});
  const bs=boosts(Q),pairs=[];for(let i=0;i<q.length-1;i++)if(q[i].sg===q[i+1].sg)pairs.push(" "+q[i].w+" "+q[i+1].w+" ");
  const res=[];
  cand.forEach(i=>{const x=DB[i];let mw=0,tw=0,hit=0;
    for(const o of Q){const m=vm(o.w);if(!m.l.length)continue;const w=m.i*o.t;tw+=w;
      let bd=0,bk=0;for(const[v,s]of m.l){if(s>bd&&x.dt.has(v))bd=s;if(s>bk&&x.kt.has(v))bk=s}
      const b=Math.max(bd*1.25,bk);if(b>0){mw+=w*Math.min(b,1.25);hit+=o.t}}
    if(!mw||!tw)return;
    let rc=0,rt=0;for(const d of x.dc){const w=ID(d);rt+=w;rc+=w*(qm.get(d)||0)}
    let ph=0;pairs.forEach(p=>{if(x.str.includes(p))ph+=.12});
    let s=.55*Math.min(mw/tw,1)+.30*(rt?rc/rt:0)+Math.min(ph,.24)+(bs.get(x.c)||0);
    if(Q.length>=3&&hit<2)s*=.8;
    if(s>(floor||.3))res.push({x,s,hit})});
  res.sort((a,b)=>b.s-a.s||a.x.c.length-b.x.c.length);
  const t=res[0]?res[0].s:0;
  return res.slice(0,n||4).map((o,i)=>{const qmw=Q.filter(w=>{const m=vm(w.w);return m.l.some(([v,s])=>s>=.7&&o.x.all.has(v))}).map(w=>w.w);
    const cov=Q.length?qmw.length/Q.length:0;
    return{c:o.x.c,d:o.x.d,k:o.x.k,t:o.x.t,e:o.x.e,s:o.s,conf:o.s>=.72&&cov>=.6?"alta":o.s>=.5?"media":"baja",nota:o.x.nota,cerca:i>0&&t-o.s<.08,qm:qmw}})}
/* varias sospechas en un mismo texto: elige el mejor código, retira las palabras que explica y repite */
function cover(q){const out=[];let rest=q.slice();
  for(let i=0;i<3&&rest.length;i++){const r=rankQ(rest,1,i?.45:.3)[0];if(!r)break;out.push(r);const u=new Set(r.qm);const nr=rest.filter(o=>!u.has(o.w));if(nr.length===rest.length)break;rest=nr}
  return out}
function segs(txt){const out=[];String(txt||"").split(/[,;\n+]|\s\/\s|\s(?:secundari[oa]s? a|debido a|en contexto de|asociad[oa] a)\s/i).map(s=>s.trim()).filter(Boolean).forEach(s=>{
  const p=s.split(/\s+(?:y|e)\s+/i);
  if(p.length>1&&p.every(a=>{const r=rankQ(mk(a),1,.3);return r[0]&&r[0].s>=.5}))out.push(...p);else out.push(s)});return out}
function mk(seg,si){return prep(seg).map((o,p)=>({w:o.w,t:o.t,sg:si||0,p}))}
function query(txt){const q=[];segs(txt).forEach((s,i)=>mk(s,i).forEach(o=>q.push(o)));return q}
function byCodeQuery(txt){const r=[];const ws=N(txt).split(" ");ws.forEach(w=>{if(!CODE.test(w)||!(w.includes(".")||ws.length===1))return;
  DB.forEach(x=>{if(x.c.toLowerCase()===w||(w.length<=3&&x.c.toLowerCase().startsWith(w+".")))r.push(x)})});return r}
const cache=new Map();
function top(txt,n){n=n||4;const key=txt+"|"+n+"|"+LV;if(cache.has(key))return cache.get(key);
  const q=query(txt),cm=byCodeQuery(txt).slice(0,n).map(x=>({c:x.c,d:x.d,k:x.k,t:x.t,e:x.e,s:1,conf:"alta",nota:x.nota,cerca:false,qm:[]}));
  const c=cover(q),seen=new Set(cm.concat(c).map(x=>x.c));
  let all=cm.concat(c,rankQ(q,n+2).filter(x=>!seen.has(x.c)));
  const best=all.reduce((m,x)=>Math.max(m,x.s),0);
  all=all.filter(x=>x.s>=.3&&x.s>=best*.6).slice(0,n);
  if(cache.size>200)cache.clear();cache.set(key,all);return all}
function buscar(txt){const S2=segs(txt).map((q,i)=>{const p=mk(q,i);return{q,res:rankQ(p,4),cov:cover(p)}}).filter(s=>s.res.length);
  const dx=S2.flatMap(s=>s.cov),hayDx=dx.some(x=>!SYM.test(x.c)||KEEP.has(x.c)),res=[],omit=[];
  dx.forEach(x=>{if(res.some(y=>y.c===x.c)||omit.some(y=>y.c===x.c))return;if(hayDx&&SYM.test(x.c)&&!KEEP.has(x.c)){omit.push(x);return}res.push(x)});
  return{segs:S2,resumen:res,omitidos:omit}}
return{buscar,top,seed,DB,version:2}})();


const questions = [

{
id: 1,
category: "Anatomía",
difficulty: "easy",
q: "¿Cuál es el hueso más largo del cuerpo humano?",
options: ["Fémur","Radio","Peroné","Clavícula"],
correct: 0
},

{
id: 2,
category: "Cardiología",
difficulty: "easy",
q: "¿Qué órgano impulsa la sangre por el organismo?",
options: ["Pulmón","Corazón","Riñón","Colon"],
correct: 1
},

{
id: 3,
category: "PAE",
difficulty: "easy",
q: "¿Cuál es la primera fase del PAE?",
options: ["Valoración","Diagnóstico","Planificación","Evaluación"],
correct: 0
},

{
id: 4,
category: "Higiene",
difficulty: "easy",
q: "¿Qué medida previene infecciones nosocomiales?",
options: ["Ayuno","Lavado de manos","Reposo","Sedación"],
correct: 1
},

{
id: 5,
category: "Endocrino",
difficulty: "easy",
q: "¿Qué órgano produce insulina?",
options: ["Páncreas","Hígado","Pulmón","Bazo"],
correct: 0
},

{
id: 6,
category: "Respiratorio",
difficulty: "easy",
q: "¿Qué órgano realiza el intercambio gaseoso?",
options: ["Riñón","Pulmón","Estómago","Colon"],
correct: 1
},

{
id: 7,
category: "Urinario",
difficulty: "easy",
q: "¿Qué órgano almacena la orina?",
options: ["Riñón","Uréter","Vejiga","Uretra"],
correct: 2
},

{
id: 8,
category: "Constantes",
difficulty: "easy",
q: "¿Qué instrumento mide la temperatura corporal?",
options: ["Fonendo","Termómetro","Glucómetro","Otoscopio"],
correct: 1
},

{
id: 9,
category: "Hematología",
difficulty: "easy",
q: "¿Qué célula transporta oxígeno?",
options: ["Leucocito","Plaqueta","Hematíe","Neurona"],
correct: 2
},

{
id: 10,
category: "Digestivo",
difficulty: "easy",
q: "¿Qué órgano absorbe nutrientes principalmente?",
options: ["Colon","Intestino delgado","Páncreas","Recto"],
correct: 1
},

{
id: 11,
category: "Anatomía",
difficulty: "easy",
q: "¿Qué estructura protege el cerebro?",
options: ["Escápula","Pelvis","Cráneo","Costilla"],
correct: 2
},

{
id: 12,
category: "Posiciones",
difficulty: "easy",
q: "¿Qué posición favorece la respiración?",
options: ["Prono","Trendelenburg","Fowler","Litotomía"],
correct: 2
},

{
id: 13,
category: "Nutrición",
difficulty: "easy",
q: "¿Qué vitamina ayuda a absorber calcio?",
options: ["Vitamina A","Vitamina C","Vitamina D","Vitamina B"],
correct: 2
},

{
id: 14,
category: "Instrumental",
difficulty: "easy",
q: "¿Qué aparato mide la tensión arterial?",
options: ["Esfigmomanómetro","Otoscopio","Fonendo","Laringoscopio"],
correct: 0
},

{
id: 15,
category: "Inmunología",
difficulty: "easy",
q: "¿Qué sistema participa en la defensa inmunitaria?",
options: ["Digestivo","Respiratorio","Linfático","Locomotor"],
correct: 2
},

{
id: 16,
category: "Anatomía",
difficulty: "easy",
q: "¿Qué hueso forma el muslo?",
options: ["Radio","Peroné","Fémur","Clavícula"],
correct: 2
},

{
id: 17,
category: "Constantes",
difficulty: "easy",
q: "¿Qué valor suele indicar fiebre?",
options: ["35 ºC","36 ºC","38 ºC","34 ºC"],
correct: 2
},

{
id: 18,
category: "Movilización",
difficulty: "easy",
q: "¿Qué acción previene úlceras por presión?",
options: ["Ayuno","Cambios posturales","Hiperventilación","Sedación"],
correct: 1
},

{
id: 19,
category: "Respiratorio",
difficulty: "easy",
q: "¿Qué gas expulsan los pulmones?",
options: ["Helio","Oxígeno","CO2","Nitrógeno"],
correct: 2
},

{
id: 20,
category: "Digestivo",
difficulty: "easy",
q: "¿Qué órgano produce bilis?",
options: ["Pulmón","Riñón","Hígado","Colon"],
correct: 2
},

{
id: 21,
category: "Anatomía",
difficulty: "medium",
q: "¿Qué estructura une músculos y huesos?",
options: ["Ligamento","Cartílago","Tendón","Menisco"],
correct: 2
},

{
id: 22,
category: "Cardiología",
difficulty: "medium",
q: "¿Qué cavidad impulsa sangre oxigenada?",
options: ["Aurícula derecha","Aurícula izquierda","Ventrículo izquierdo","Ventrículo derecho"],
correct: 2
},

{
id: 23,
category: "Higiene",
difficulty: "medium",
q: "¿Qué contenedor recibe residuos biosanitarios?",
options: ["Azul","Verde","Amarillo","Negro"],
correct: 2
},

{
id: 24,
category: "Urinario",
difficulty: "medium",
q: "¿Qué estructura lleva orina a la vejiga?",
options: ["Uréter","Uretra","Nefrona","Vena renal"],
correct: 0
},

{
id: 25,
category: "Digestivo",
difficulty: "medium",
q: "¿Qué órgano almacena la bilis?",
options: ["Páncreas","Colon","Vesícula biliar","Recto"],
correct: 2
},

{
id: 26,
category: "Constantes",
difficulty: "medium",
q: "¿Qué frecuencia respiratoria es normal en adultos?",
options: ["5-8 rpm","12-20 rpm","30-40 rpm","40-50 rpm"],
correct: 1
},

{
id: 27,
category: "Ergonomía",
difficulty: "medium",
q: "¿Qué debe hacerse al levantar peso?",
options: ["Flexionar espalda","Flexionar rodillas","Girar cuello","Inclinar tronco"],
correct: 1
},

{
id: 28,
category: "Endocrino",
difficulty: "medium",
q: "¿Qué glándula regula el metabolismo?",
options: ["Hipófisis","Tiroides","Páncreas","Suprarrenal"],
correct: 1
},

{
id: 29,
category: "Cardiología",
difficulty: "medium",
q: "¿Qué estructura evita el reflujo sanguíneo?",
options: ["Capilar","Aurícula","Válvula","Miocardio"],
correct: 2
},

{
id: 30,
category: "Respiratorio",
difficulty: "medium",
q: "¿Qué dispositivo mide oxígeno sanguíneo?",
options: ["Pulsioxímetro","Glucómetro","Termómetro","Fonendo"],
correct: 0
},

{
id: 31,
category: "Anatomía",
difficulty: "medium",
q: "¿Qué hueso pertenece al antebrazo?",
options: ["Húmero","Fémur","Radio","Peroné"],
correct: 2
},

{
id: 32,
category: "Digestivo",
difficulty: "medium",
q: "¿Qué órgano mezcla alimentos con ácido gástrico?",
options: ["Colon","Hígado","Estómago","Recto"],
correct: 2
},

{
id: 33,
category: "Inmunología",
difficulty: "medium",
q: "¿Qué célula participa en defensa del organismo?",
options: ["Leucocito","Plaqueta","Condrocito","Miocito"],
correct: 0
},

{
id: 34,
category: "Posiciones",
difficulty: "medium",
q: "¿Qué posición se usa en exploración ginecológica?",
options: ["Prono","Sims","Trendelenburg","Litotomía"],
correct: 3
},

{
id: 35,
category: "Neurología",
difficulty: "medium",
q: "¿Qué parte coordina movimientos corporales?",
options: ["Bulbo","Médula","Cerebelo","Hipotálamo"],
correct: 2
},

{
id: 36,
category: "Constantes",
difficulty: "medium",
q: "¿Qué parámetro mide el termómetro?",
options: ["Pulso","Glucosa","Temperatura","Oxígeno"],
correct: 2
},

{
id: 37,
category: "Urinario",
difficulty: "medium",
q: "¿Qué unidad funcional filtra sangre en el riñón?",
options: ["Nefrona","Neurona","Alvéolo","Miocito"],
correct: 0
},

{
id: 38,
category: "Anatomía",
difficulty: "medium",
q: "¿Qué estructura une huesos entre sí?",
options: ["Tendón","Ligamento","Menisco","Cartílago"],
correct: 1
},

{
id: 39,
category: "Movilización",
difficulty: "medium",
q: "¿Qué técnica evita lesiones lumbares?",
options: ["Usar piernas","Rotar cintura","Doblar cuello","Inclinar espalda"],
correct: 0
},

{
id: 40,
category: "Digestivo",
difficulty: "medium",
q: "¿Qué órgano detoxifica sustancias?",
options: ["Pulmón","Colon","Hígado","Bazo"],
correct: 2
},

{
id: 41,
category: "Cardiología",
difficulty: "hard",
q: "¿Qué vaso lleva sangre desoxigenada al pulmón?",
options: ["Aorta","Arteria pulmonar","Carótida","Femoral"],
correct: 1
},

{
id: 42,
category: "Respiratorio",
difficulty: "hard",
q: "¿Dónde ocurre el intercambio gaseoso?",
options: ["Bronquios","Alvéolos","Pleura","Laringe"],
correct: 1
},

{
id: 43,
category: "Neurología",
difficulty: "hard",
q: "¿Qué célula transmite impulsos nerviosos?",
options: ["Fibroblasto","Neurona","Plaqueta","Hematíe"],
correct: 1
},

{
id: 44,
category: "Constantes",
difficulty: "hard",
q: "¿Qué saturación suele considerarse normal?",
options: ["70%","82%","95-100%","60%"],
correct: 2
},

{
id: 45,
category: "PAE",
difficulty: "hard",
q: "¿Qué fase del PAE establece objetivos?",
options: ["Valoración","Diagnóstico","Planificación","Evaluación"],
correct: 2
},

{
id: 46,
category: "Farmacología",
difficulty: "hard",
q: "¿Qué vía administra medicamentos bajo la piel?",
options: ["Intramuscular","Subcutánea","Intravenosa","Oral"],
correct: 1
},

{
id: 47,
category: "Higiene",
difficulty: "hard",
q: "¿Qué aislamiento requiere habitación individual?",
options: ["Contacto","Aéreo","Digestivo","Estándar"],
correct: 1
},

{
id: 48,
category: "Cardiología",
difficulty: "hard",
q: "¿Qué arterias irrigan el corazón?",
options: ["Femoral","Pulmonar","Coronarias","Renales"],
correct: 2
},

{
id: 49,
category: "Digestivo",
difficulty: "hard",
q: "¿Qué parte intestinal absorbe agua principalmente?",
options: ["Colon","Íleon","Yeyuno","Duodeno"],
correct: 0
},

{
id: 50,
category: "Anatomía",
difficulty: "hard",
q: "¿Qué músculo participa en la respiración?",
options: ["Trapecio","Bíceps","Diafragma","Glúteo"],
correct: 2
},

{
id: 51,
category: "Neurología",
difficulty: "hard",
q: "¿Qué estructura conecta ambos hemisferios cerebrales?",
options: ["Hipotálamo","Cuerpo calloso","Bulbo","Cerebelo"],
correct: 1
},

{
id: 52,
category: "Digestivo",
difficulty: "medium",
q: "¿Qué órgano produce enzimas digestivas?",
options: ["Pulmón","Páncreas","Bazo","Riñón"],
correct: 1
},

{
id: 53,
category: "Anatomía",
difficulty: "medium",
q: "¿Qué hueso forma la frente?",
options: ["Temporal","Occipital","Frontal","Parietal"],
correct: 2
},

{
id: 54,
category: "Respiratorio",
difficulty: "medium",
q: "¿Qué estructura impide que alimentos entren en la tráquea?",
options: ["Pleura","Epiglotis","Laringe","Diafragma"],
correct: 1
},

{
id: 55,
category: "Cardiología",
difficulty: "medium",
q: "¿Qué vaso devuelve sangre al corazón?",
options: ["Arteria","Vena","Capilar","Aorta"],
correct: 1
},

{
id: 56,
category: "Higiene",
difficulty: "easy",
q: "¿Qué equipo protege frente a fluidos biológicos?",
options: ["Guantes","Bufanda","Gorra","Bata textil"],
correct: 0
},

{
id: 57,
category: "Nutrición",
difficulty: "medium",
q: "¿Qué nutriente aporta energía inmediata?",
options: ["Proteína","Carbohidrato","Vitamina","Mineral"],
correct: 1
},

{
id: 58,
category: "Anatomía",
difficulty: "medium",
q: "¿Qué hueso pertenece a la pierna?",
options: ["Húmero","Cúbito","Peroné","Escápula"],
correct: 2
},

{
id: 59,
category: "Neurología",
difficulty: "hard",
q: "¿Qué parte del cerebro regula temperatura corporal?",
options: ["Hipotálamo","Cerebelo","Bulbo","Amígdala"],
correct: 0
},

{
id: 60,
category: "Digestivo",
difficulty: "medium",
q: "¿Qué parte del tubo digestivo conecta boca y estómago?",
options: ["Tráquea","Esófago","Laringe","Colon"],
correct: 1
},

{
id: 61,
category: "Urinario",
difficulty: "medium",
q: "¿Qué estructura expulsa la orina al exterior?",
options: ["Uréter","Uretra","Nefrona","Vena renal"],
correct: 1
},

{
id: 62,
category: "Respiratorio",
difficulty: "medium",
q: "¿Qué músculo separa tórax y abdomen?",
options: ["Trapecio","Diafragma","Deltoides","Pectoral"],
correct: 1
},

{
id: 63,
category: "Cardiología",
difficulty: "hard",
q: "¿Qué componente sanguíneo participa en coagulación?",
options: ["Hematíe","Plaqueta","Neurona","Linfocito"],
correct: 1
},

{
id: 64,
category: "Anatomía",
difficulty: "medium",
q: "¿Qué articulación une brazo y antebrazo?",
options: ["Rodilla","Cadera","Codo","Tobillo"],
correct: 2
},

{
id: 65,
category: "Constantes",
difficulty: "medium",
q: "¿Qué valor suele indicar hipotensión?",
options: ["80/50","140/90","160/100","180/110"],
correct: 0
},

{
id: 66,
category: "Digestivo",
difficulty: "medium",
q: "¿Qué órgano almacena heces antes de expulsión?",
options: ["Recto","Estómago","Íleon","Duodeno"],
correct: 0
},

{
id: 67,
category: "Endocrino",
difficulty: "hard",
q: "¿Qué hormona regula glucemia?",
options: ["Adrenalina","Insulina","Melatonina","Cortisona"],
correct: 1
},

{
id: 68,
category: "Anatomía",
difficulty: "medium",
q: "¿Qué hueso pertenece al tórax?",
options: ["Costilla","Peroné","Radio","Tibia"],
correct: 0
},

{
id: 69,
category: "Respiratorio",
difficulty: "hard",
q: "¿Qué estructura recubre pulmones?",
options: ["Peritoneo","Pleura","Miocardio","Pericardio"],
correct: 1
},

{
id: 70,
category: "Farmacología",
difficulty: "medium",
q: "¿Qué vía utiliza agujas en músculo?",
options: ["Oral","Subcutánea","Intramuscular","Tópica"],
correct: 2
},

{
id: 71,
category: "Higiene",
difficulty: "medium",
q: "¿Qué debe hacerse antes y después de usar guantes?",
options: ["Dormir","Lavarse manos","Comer","Desinfectar mesa"],
correct: 1
},

{
id: 72,
category: "Neurología",
difficulty: "hard",
q: "¿Qué estructura conecta cerebro y médula?",
options: ["Bulbo raquídeo","Hipotálamo","Cerebelo","Tálamo"],
correct: 0
},

{
id: 73,
category: "Cardiología",
difficulty: "hard",
q: "¿Qué arteria principal sale del ventrículo izquierdo?",
options: ["Pulmonar","Coronaria","Aorta","Femoral"],
correct: 2
},

{
id: 74,
category: "Digestivo",
difficulty: "medium",
q: "¿Qué órgano inicia digestión química?",
options: ["Boca","Colon","Esófago","Recto"],
correct: 0
},

{
id: 75,
category: "Anatomía",
difficulty: "medium",
q: "¿Qué hueso forma la mandíbula inferior?",
options: ["Maxilar","Mandíbula","Frontal","Occipital"],
correct: 1
},

{
id: 76,
category: "Constantes",
difficulty: "medium",
q: "¿Qué instrumento mide glucemia?",
options: ["Fonendo","Glucómetro","Termómetro","Otoscopio"],
correct: 1
},

{
id: 77,
category: "Respiratorio",
difficulty: "medium",
q: "¿Qué órgano permite fonación?",
options: ["Laringe","Bronquio","Pleura","Alvéolo"],
correct: 0
},

{
id: 78,
category: "Urinario",
difficulty: "hard",
q: "¿Qué órgano regula líquidos y electrolitos?",
options: ["Pulmón","Riñón","Bazo","Páncreas"],
correct: 1
},

{
id: 79,
category: "Movilización",
difficulty: "medium",
q: "¿Qué elemento reduce fricción al mover pacientes?",
options: ["Sábana deslizante","Fonendo","Batea","Empapador"],
correct: 0
},

{
id: 80,
category: "Nutrición",
difficulty: "medium",
q: "¿Qué nutriente construye tejidos?",
options: ["Proteína","Vitamina","Agua","Mineral"],
correct: 0
},

{
id: 81,
category: "Cardiología",
difficulty: "hard",
q: "¿Qué lado cardíaco maneja sangre oxigenada?",
options: ["Derecho","Izquierdo","Superior","Posterior"],
correct: 1
},

{
id: 82,
category: "Anatomía",
difficulty: "medium",
q: "¿Qué hueso forma parte de la pelvis?",
options: ["Ilion","Radio","Peroné","Cúbito"],
correct: 0
},

{
id: 83,
category: "Neurología",
difficulty: "hard",
q: "¿Qué célula protege neuronas formando mielina?",
options: ["Plaqueta","Oligodendrocito","Hematíe","Macrófago"],
correct: 1
},

{
id: 84,
category: "Digestivo",
difficulty: "medium",
q: "¿Qué órgano produce jugo gástrico?",
options: ["Estómago","Colon","Hígado","Páncreas"],
correct: 0
},

{
id: 85,
category: "Respiratorio",
difficulty: "hard",
q: "¿Qué estructura transporta aire a pulmones?",
options: ["Esófago","Tráquea","Diafragma","Pleura"],
correct: 1
},

{
id: 86,
category: "Higiene",
difficulty: "medium",
q: "¿Qué acción evita contaminación cruzada?",
options: ["Compartir guantes","Lavado de manos","Reutilizar agujas","No usar mascarilla"],
correct: 1
},

{
id: 87,
category: "Anatomía",
difficulty: "medium",
q: "¿Qué hueso forma el talón?",
options: ["Astrágalo","Calcáneo","Escafoides","Cúbito"],
correct: 1
},

{
id: 88,
category: "Farmacología",
difficulty: "hard",
q: "¿Qué vía ofrece efecto más rápido?",
options: ["Oral","Intravenosa","Tópica","Rectal"],
correct: 1
},

{
id: 89,
category: "Endocrino",
difficulty: "hard",
q: "¿Qué glándula produce adrenalina?",
options: ["Tiroides","Suprarrenal","Hipófisis","Páncreas"],
correct: 1
},

{
id: 90,
category: "Constantes",
difficulty: "hard",
q: "¿Qué parámetro evalúa el pulsioxímetro?",
options: ["Presión","Glucosa","Saturación","Temperatura"],
correct: 2
},

{
id: 91,
category: "Digestivo",
difficulty: "medium",
q: "¿Qué parte intestinal sigue al estómago?",
options: ["Recto","Duodeno","Colon","Íleon"],
correct: 1
},

{
id: 92,
category: "Neurología",
difficulty: "hard",
q: "¿Qué estructura controla equilibrio?",
options: ["Cerebelo","Hipotálamo","Bulbo","Tálamo"],
correct: 0
},

{
id: 93,
category: "Anatomía",
difficulty: "medium",
q: "¿Qué hueso protege órganos torácicos?",
options: ["Escápula","Costilla","Peroné","Tibia"],
correct: 1
},

{
id: 94,
category: "Respiratorio",
difficulty: "medium",
q: "¿Qué estructura lleva aire a alvéolos?",
options: ["Bronquio","Esófago","Peritoneo","Colon"],
correct: 0
},

{
id: 95,
category: "Cardiología",
difficulty: "hard",
q: "¿Qué componente cardíaco se contrae para bombear sangre?",
options: ["Miocardio","Pericardio","Endocardio","Pleura"],
correct: 0
},

{
id: 96,
category: "Movilización",
difficulty: "medium",
q: "¿Qué posición evita aspiración en inconsciente?",
options: ["Decúbito lateral","Trendelenburg","Prono","Litotomía"],
correct: 0
},

{
id: 97,
category: "Nutrición",
difficulty: "medium",
q: "¿Qué líquido evita deshidratación?",
options: ["Alcohol","Agua","Refresco","Aceite"],
correct: 1
},

{
id: 98,
category: "Anatomía",
difficulty: "hard",
q: "¿Qué estructura conecta costillas con esternón?",
options: ["Cartílago","Ligamento","Tendón","Menisco"],
correct: 0
},

{
id: 99,
category: "Urinario",
difficulty: "hard",
q: "¿Qué órgano mantiene equilibrio ácido-base?",
options: ["Riñón","Pulmón","Colon","Bazo"],
correct: 0
},

{
id: 100,
category: "Cardiología",
difficulty: "hard",
q: "¿Qué vaso lleva sangre oxigenada desde pulmón?",
options: ["Arteria pulmonar","Vena pulmonar","Aorta","Vena cava"],
correct: 1
},

{
id: 101,
category: "Neurología",
difficulty: "hard",
q: "¿Qué membrana recubre el cerebro y médula espinal?",
options: ["Pleura","Meninges","Peritoneo","Pericardio"],
correct: 1
},

{
id: 102,
category: "Digestivo",
difficulty: "hard",
q: "¿Qué órgano produce la mayor parte de enzimas digestivas?",
options: ["Estómago","Páncreas","Colon","Recto"],
correct: 1
},

{
id: 103,
category: "Anatomía",
difficulty: "medium",
q: "¿Qué hueso forma la parte posterior del cráneo?",
options: ["Frontal","Occipital","Temporal","Parietal"],
correct: 1
},

{
id: 104,
category: "Respiratorio",
difficulty: "hard",
q: "¿Qué estructura evita el colapso pulmonar?",
options: ["Pleura","Alvéolo","Bronquio","Laringe"],
correct: 0
},

{
id: 105,
category: "Cardiología",
difficulty: "hard",
q: "¿Qué vena transporta sangre desde cabeza al corazón?",
options: ["Femoral","Pulmonar","Yugular","Coronaria"],
correct: 2
},

{
id: 106,
category: "Farmacología",
difficulty: "medium",
q: "¿Qué vía utiliza gotas administradas en el ojo?",
options: ["Ótica","Oftálmica","Tópica","Sublingual"],
correct: 1
},

{
id: 107,
category: "Anatomía",
difficulty: "medium",
q: "¿Qué hueso forma la mejilla?",
options: ["Occipital","Temporal","Cigomático","Frontal"],
correct: 2
},

{
id: 108,
category: "Digestivo",
difficulty: "hard",
q: "¿Qué parte intestinal finaliza en el recto?",
options: ["Colon sigmoide","Duodeno","Yeyuno","Íleon"],
correct: 0
},

{
id: 109,
category: "Respiratorio",
difficulty: "medium",
q: "¿Qué estructura conecta nariz y laringe?",
options: ["Faringe","Pleura","Bronquio","Diafragma"],
correct: 0
},

{
id: 110,
category: "Constantes",
difficulty: "hard",
q: "¿Qué pulso se palpa en el cuello?",
options: ["Radial","Femoral","Carotídeo","Pedio"],
correct: 2
},

{
id: 111,
category: "Endocrino",
difficulty: "hard",
q: "¿Qué glándula produce hormona del crecimiento?",
options: ["Tiroides","Hipófisis","Suprarrenal","Páncreas"],
correct: 1
},

{
id: 112,
category: "Anatomía",
difficulty: "medium",
q: "¿Qué hueso pertenece al carpo?",
options: ["Escafoides","Fémur","Tibia","Cúbito"],
correct: 0
},

{
id: 113,
category: "Neurología",
difficulty: "hard",
q: "¿Qué estructura transmite señales entre neuronas?",
options: ["Sinapsis","Plaqueta","Alvéolo","Miocardio"],
correct: 0
},

{
id: 114,
category: "Digestivo",
difficulty: "medium",
q: "¿Qué órgano inicia digestión de proteínas?",
options: ["Estómago","Colon","Íleon","Recto"],
correct: 0
},

{
id: 115,
category: "Respiratorio",
difficulty: "hard",
q: "¿Qué estructura contiene cuerdas vocales?",
options: ["Bronquio","Faringe","Laringe","Pleura"],
correct: 2
},

{
id: 116,
category: "Cardiología",
difficulty: "hard",
q: "¿Qué vaso irriga el cerebro?",
options: ["Carótida","Femoral","Pulmonar","Yugular"],
correct: 0
},

{
id: 117,
category: "Movilización",
difficulty: "medium",
q: "¿Qué elemento evita caídas en cama hospitalaria?",
options: ["Barandilla","Fonendo","Batea","Compresa"],
correct: 0
},

{
id: 118,
category: "Anatomía",
difficulty: "medium",
q: "¿Qué hueso forma el brazo?",
options: ["Radio","Peroné","Húmero","Tibia"],
correct: 2
},

{
id: 119,
category: "Farmacología",
difficulty: "hard",
q: "¿Qué vía evita paso por sistema digestivo?",
options: ["Oral","Rectal","Intravenosa","Sublingual"],
correct: 2
},

{
id: 120,
category: "Digestivo",
difficulty: "hard",
q: "¿Qué órgano participa en absorción de vitamina B12?",
options: ["Duodeno","Íleon","Colon","Recto"],
correct: 1
},

{
id: 121,
category: "Neurología",
difficulty: "hard",
q: "¿Qué estructura controla respiración automática?",
options: ["Bulbo raquídeo","Cerebelo","Tálamo","Hipotálamo"],
correct: 0
},

{
id: 122,
category: "Respiratorio",
difficulty: "medium",
q: "¿Qué estructura divide pulmones en lóbulos?",
options: ["Fisura","Pleura","Diafragma","Pericardio"],
correct: 0
},

{
id: 123,
category: "Anatomía",
difficulty: "medium",
q: "¿Qué hueso forma parte de la columna vertebral?",
options: ["Vértebra","Escápula","Radio","Rótula"],
correct: 0
},

{
id: 124,
category: "Cardiología",
difficulty: "hard",
q: "¿Qué componente cardíaco recubre externamente el corazón?",
options: ["Miocardio","Endocardio","Pericardio","Pleura"],
correct: 2
},

{
id: 125,
category: "Constantes",
difficulty: "hard",
q: "¿Qué tensión arterial suele considerarse normal?",
options: ["90/40","120/80","160/100","180/110"],
correct: 1
},

{
id: 126,
category: "Digestivo",
difficulty: "medium",
q: "¿Qué órgano comunica faringe y estómago?",
options: ["Esófago","Laringe","Bronquio","Colon"],
correct: 0
},

{
id: 127,
category: "Anatomía",
difficulty: "medium",
q: "¿Qué hueso protege la rodilla?",
options: ["Rótula","Escápula","Clavícula","Peroné"],
correct: 0
},

{
id: 128,
category: "Neurología",
difficulty: "hard",
q: "¿Qué estructura cerebral participa en memoria?",
options: ["Hipocampo","Bulbo","Pleura","Médula"],
correct: 0
},

{
id: 129,
category: "Respiratorio",
difficulty: "hard",
q: "¿Qué estructura permite entrada de aire por nariz?",
options: ["Cornetes","Alvéolos","Pleura","Bronquiolos"],
correct: 0
},

{
id: 130,
category: "Nutrición",
difficulty: "medium",
q: "¿Qué nutriente favorece reparación tisular?",
options: ["Proteína","Agua","Vitamina","Glucosa"],
correct: 0
},

{
id: 131,
category: "Cardiología",
difficulty: "hard",
q: "¿Qué cavidad cardíaca impulsa sangre a pulmones?",
options: ["Aurícula derecha","Aurícula izquierda","Ventrículo derecho","Ventrículo izquierdo"],
correct: 2
},

{
id: 132,
category: "Anatomía",
difficulty: "medium",
q: "¿Qué hueso forma el hombro junto a clavícula?",
options: ["Escápula","Radio","Tibia","Rótula"],
correct: 0
},

{
id: 133,
category: "Farmacología",
difficulty: "hard",
q: "¿Qué vía coloca medicamento debajo de la lengua?",
options: ["Oral","Sublingual","Rectal","Intramuscular"],
correct: 1
},

{
id: 134,
category: "Digestivo",
difficulty: "hard",
q: "¿Qué órgano produce factor intrínseco?",
options: ["Estómago","Colon","Páncreas","Íleon"],
correct: 0
},

{
id: 135,
category: "Neurología",
difficulty: "hard",
q: "¿Qué estructura controla emociones?",
options: ["Amígdala","Pleura","Pericardio","Alvéolo"],
correct: 0
},

{
id: 136,
category: "Respiratorio",
difficulty: "medium",
q: "¿Qué estructura pulmonar recibe aire desde bronquiolos?",
options: ["Alvéolo","Pleura","Diafragma","Faringe"],
correct: 0
},

{
id: 137,
category: "Movilización",
difficulty: "medium",
q: "¿Qué técnica reduce riesgo de contracturas?",
options: ["Movilización pasiva","Ayuno","Hiperventilación","Sedación"],
correct: 0
},

{
id: 138,
category: "Anatomía",
difficulty: "medium",
q: "¿Qué hueso forma la espinilla?",
options: ["Peroné","Tibia","Fémur","Cúbito"],
correct: 1
},

{
id: 139,
category: "Cardiología",
difficulty: "hard",
q: "¿Qué vaso lleva sangre al hígado desde intestino?",
options: ["Aorta","Vena porta","Carótida","Femoral"],
correct: 1
},

{
id: 140,
category: "Constantes",
difficulty: "hard",
q: "¿Qué frecuencia cardíaca suele considerarse normal?",
options: ["20-40 lpm","60-100 lpm","120-160 lpm","180-220 lpm"],
correct: 1
},

{
id: 141,
category: "Digestivo",
difficulty: "medium",
q: "¿Qué órgano participa principalmente en absorción de agua?",
options: ["Colon","Estómago","Duodeno","Esófago"],
correct: 0
},

{
id: 142,
category: "Neurología",
difficulty: "hard",
q: "¿Qué estructura transmite información sensitiva al cerebro?",
options: ["Médula espinal","Pleura","Diafragma","Peritoneo"],
correct: 0
},

{
id: 143,
category: "Respiratorio",
difficulty: "hard",
q: "¿Qué estructura protege pulmones del roce?",
options: ["Pleura","Pericardio","Miocardio","Endocardio"],
correct: 0
},

{
id: 144,
category: "Anatomía",
difficulty: "medium",
q: "¿Qué hueso une brazo con tronco?",
options: ["Clavícula","Peroné","Rótula","Fémur"],
correct: 0
},

{
id: 145,
category: "Farmacología",
difficulty: "hard",
q: "¿Qué vía se utiliza para sueros?",
options: ["Tópica","Intravenosa","Rectal","Oral"],
correct: 1
},

{
id: 146,
category: "Digestivo",
difficulty: "hard",
q: "¿Qué órgano segrega bicarbonato digestivo?",
options: ["Páncreas","Colon","Esófago","Recto"],
correct: 0
},

{
id: 147,
category: "Cardiología",
difficulty: "hard",
q: "¿Qué válvula separa aurícula y ventrículo izquierdo?",
options: ["Mitral","Tricúspide","Pulmonar","Aórtica"],
correct: 0
},

{
id: 148,
category: "Anatomía",
difficulty: "medium",
q: "¿Qué hueso forma parte del tobillo?",
options: ["Astrágalo","Húmero","Cúbito","Escápula"],
correct: 0
},

{
id: 149,
category: "Neurología",
difficulty: "hard",
q: "¿Qué estructura protege médula espinal?",
options: ["Vértebras","Costillas","Escápulas","Clavículas"],
correct: 0
},

{
id: 150,
category: "Respiratorio",
difficulty: "hard",
q: "¿Qué estructura permite difusión de oxígeno a sangre?",
options: ["Alvéolo","Bronquio","Faringe","Pleura"],
correct: 0
}

];







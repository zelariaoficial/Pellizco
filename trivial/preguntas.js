// Formato: pregunta|correcta|falsa|falsa|falsa  (la correcta va siempre la primera; el juego las baraja)
var TRIVIA = {
geo: `¿Cuál es la capital de Australia?|Canberra|Sídney|Melbourne|Perth
¿Cuál es el río más largo de la península ibérica?|Tajo|Ebro|Duero|Guadalquivir
¿Qué país tiene forma de bota?|Italia|Grecia|Portugal|Croacia
¿En qué país está el Machu Picchu?|Perú|Bolivia|Ecuador|México
¿Cuál es la capital de Canadá?|Ottawa|Toronto|Montreal|Vancouver
¿Cuál es el país más grande del mundo por superficie?|Rusia|Canadá|China|Estados Unidos
¿Cuál es el país más pequeño del mundo?|Ciudad del Vaticano|Mónaco|San Marino|Andorra
¿Qué océano baña las costas de Portugal?|Atlántico|Índico|Pacífico|Ártico
¿Cuál es la capital de Turquía?|Ankara|Estambul|Esmirna|Antalya
¿En qué continente está Egipto en su mayor parte?|África|Asia|Europa|Oceanía
¿Cuál es la montaña más alta de España?|Teide|Mulhacén|Aneto|Almanzor
¿Cuál es la montaña más alta de la península ibérica?|Mulhacén|Aneto|Teide|Torre Cerredo
¿Qué río pasa por París?|Sena|Ródano|Loira|Rin
¿Qué río pasa por Londres?|Támesis|Sena|Danubio|Severn
¿Cuál es la capital de Marruecos?|Rabat|Casablanca|Marrakech|Fez
¿Cuál es la capital de Brasil?|Brasilia|Río de Janeiro|São Paulo|Salvador de Bahía
¿Con cuántos países limita Portugal por tierra?|1|2|3|0
¿Qué desierto ocupa gran parte del norte de África?|Sáhara|Gobi|Kalahari|Atacama
¿Cuál es la capital de Suiza?|Berna|Zúrich|Ginebra|Basilea
¿En qué país está la ciudad de Petra?|Jordania|Egipto|Israel|Siria
¿Cuál es la isla más grande del mundo?|Groenlandia|Madagascar|Nueva Guinea|Borneo
¿Qué estrecho separa España de Marruecos?|Gibraltar|Bósforo|Magallanes|Mesina
¿Cuál es la capital de Nueva Zelanda?|Wellington|Auckland|Christchurch|Hamilton
¿A qué país pertenece Bali?|Indonesia|Tailandia|Filipinas|Malasia
¿Qué dos países comparten la isla de La Española?|Haití y República Dominicana|Cuba y Jamaica|Trinidad y Tobago|Puerto Rico y Cuba
¿Cuál es la capital de Islandia?|Reikiavik|Oslo|Helsinki|Tallin
¿En qué país está el Kilimanjaro?|Tanzania|Kenia|Uganda|Etiopía
¿Cuál es la capital de Noruega?|Oslo|Bergen|Estocolmo|Copenhague
¿Cuál es el océano más grande?|Pacífico|Atlántico|Índico|Antártico
¿Qué ciudad está en dos continentes a la vez?|Estambul|El Cairo|Atenas|Moscú
¿Qué país tiene por capital Nairobi?|Kenia|Uganda|Ghana|Senegal
¿Cuál es la capital de Croacia?|Zagreb|Split|Dubrovnik|Belgrado`,
esp: `¿Cuántas comunidades autónomas tiene España?|17|15|19|21
¿Cuántas provincias tiene España?|50|48|52|47
¿En qué ciudad está la Alhambra?|Granada|Córdoba|Sevilla|Málaga
¿En qué ciudad está la Mezquita-Catedral?|Córdoba|Granada|Toledo|Jaén
¿En qué ciudad se celebran los Sanfermines?|Pamplona|Logroño|Bilbao|Vitoria
¿En qué ciudad se celebran las Fallas?|Valencia|Alicante|Castellón|Murcia
¿Qué pueblo celebra la Tomatina?|Buñol|Requena|Sagunto|Gandía
¿Qué ciudad es famosa por su acueducto romano?|Segovia|Ávila|Soria|Burgos
¿Qué ciudad es famosa por su muralla medieval completa?|Ávila|Zamora|Palencia|Huesca
¿Cuál es la capital de Extremadura?|Mérida|Cáceres|Badajoz|Plasencia
¿Quién diseñó la Sagrada Familia?|Antoni Gaudí|Santiago Calatrava|Rafael Moneo|Ricardo Bofill
¿Qué isla es la más grande de las Canarias?|Tenerife|Fuerteventura|Gran Canaria|Lanzarote
¿Qué isla es la más grande de las Baleares?|Mallorca|Menorca|Ibiza|Formentera
¿Qué río pasa por Zaragoza?|Ebro|Duero|Tajo|Júcar
¿Qué río pasa por Sevilla?|Guadalquivir|Guadiana|Segura|Tinto
¿En qué ciudad está el Museo Guggenheim de España?|Bilbao|San Sebastián|Madrid|Barcelona
¿En qué ciudad está la Torre de Hércules?|A Coruña|Vigo|Gijón|Cádiz
¿Qué monumento está en la Puerta del Sol de Madrid?|El Oso y el Madroño|La Cibeles|El Ángel Caído|Neptuno
¿En qué ciudad termina el Camino de Santiago?|Santiago de Compostela|Lugo|León|Ourense
¿Qué provincia es famosa por las Casas Colgadas?|Cuenca|Teruel|Albacete|Guadalajara
¿De qué ciudad es típico el Concurso de Agrupaciones (chirigotas) del Carnaval?|Cádiz|Huelva|Las Palmas|Badajoz
¿Qué ciudad tiene la playa de La Concha?|San Sebastián|Santander|Gijón|Bilbao
¿En qué provincia está el Parque de Doñana en su mayor parte?|Huelva|Almería|Málaga|Jaén
¿Qué comunidad tiene una sola provincia?|La Rioja|Aragón|Galicia|Extremadura
¿Qué ciudad se llamó Emerita Augusta?|Mérida|Zaragoza|Tarragona|León
¿En qué comunidad se habla el silbo?|Canarias|Baleares|Asturias|Navarra
¿Qué se celebra el 6 de diciembre?|Día de la Constitución|Día de la Hispanidad|La Inmaculada|Todos los Santos
¿Qué provincia es la mayor productora de aceite de oliva?|Jaén|Toledo|Lleida|Cáceres
¿En qué ciudad están los Amantes más famosos de España?|Teruel|Soria|Salamanca|Toledo
¿Qué ciudad es conocida por una rana en la fachada de su Universidad?|Salamanca|Alcalá de Henares|Valladolid|Santiago
¿Qué mar baña Santander?|Cantábrico|Mediterráneo|Mar del Norte|Mar de Alborán
¿Qué se celebra el 12 de octubre?|Fiesta Nacional|Día de la Constitución|Día del Trabajo|San José
¿Qué día es Sant Jordi, el del libro y la rosa?|23 de abril|1 de mayo|19 de marzo|24 de junio
¿Qué se celebra la noche del 23 de junio con hogueras?|San Juan|San Fermín|San Isidro|San Antonio
¿Quién es la patrona de Zaragoza?|La Virgen del Pilar|La Virgen del Rocío|La Virgen de Covadonga|La Virgen de Montserrat
¿Quién es el patrón de Madrid?|San Isidro|San Lorenzo|San Mateo|San Fermín
¿En qué ciudad se celebra la Feria de Abril más famosa?|Sevilla|Málaga|Córdoba|Jerez
¿De qué comunidad es típica la muñeira?|Galicia|Aragón|Murcia|Canarias
¿De qué comunidad es típica la jota más famosa?|Aragón|Canarias|Baleares|Madrid
¿De dónde son típicas las sevillanas?|Andalucía|Castilla y León|Galicia|Navarra
¿Qué son los «castells» catalanes?|Torres humanas|Fortalezas de piedra|Pasteles|Bailes en corro
¿Qué animal aparece en la famosa silueta negra de las carreteras españolas?|Un toro|Un caballo|Un burro|Un lince
¿Qué moneda había en España antes del euro?|La peseta|El escudo|El franco|El marco
¿Cuántas pesetas tenía un duro?|5|10|25|1
¿De qué colores es la bandera de España?|Rojo y amarillo|Rojo y blanco|Azul y amarillo|Rojo, amarillo y morado
¿Quién es el rey de España desde 2014?|Felipe VI|Juan Carlos I|Alfonso XIII|Carlos III
¿Quién fue el primer presidente del Gobierno tras aprobarse la Constitución de 1978?|Adolfo Suárez|Felipe González|Leopoldo Calvo-Sotelo|José María Aznar
¿En qué ciudad está el Museo del Prado?|Madrid|Barcelona|Sevilla|Valencia
¿Qué plaza de Madrid tiene la fuente donde celebra el Real Madrid?|Cibeles|Neptuno|Colón|Callao
¿Cómo se llama el palacio y monasterio que mandó construir Felipe II?|El Escorial|La Granja|Aranjuez|La Zarzuela
¿Qué ciudad es Patrimonio de la Humanidad y se conoce como «la ciudad de las tres culturas»?|Toledo|Bilbao|Vigo|Gijón
¿Qué ciudad tiene la Ciudad de las Artes y las Ciencias?|Valencia|Zaragoza|Málaga|Alicante
¿Qué cordillera separa España de Francia?|Los Pirineos|Los Picos de Europa|Sierra Morena|Sierra Nevada
¿Qué vino espumoso es típico de Cataluña?|Cava|Jerez|Albariño|Moscatel
¿Qué toma mucha gente con chocolate la mañana de Año Nuevo?|Churros|Croquetas|Tostadas|Torrijas
¿Qué dulce es típico de Semana Santa?|Torrijas|Polvorones|Buñuelos de viento|Roscón`,
his: `¿En qué año llegó Colón a América?|1492|1482|1512|1498
¿Quién fue el primer emperador romano?|Augusto|Julio César|Nerón|Trajano
¿En qué año cayó el Muro de Berlín?|1989|1991|1985|1979
¿En qué año empezó la Primera Guerra Mundial?|1914|1918|1905|1939
¿En qué año terminó la Segunda Guerra Mundial?|1945|1943|1939|1950
¿Quién fue la última reina del Antiguo Egipto?|Cleopatra|Nefertiti|Hatshepsut|Isis
¿Quién pisó primero la Luna?|Neil Armstrong|Buzz Aldrin|Yuri Gagarin|Michael Collins
¿Quién fue el primer ser humano en el espacio?|Yuri Gagarin|Neil Armstrong|Laika|John Glenn
¿En qué año se aprobó en referéndum la Constitución española actual?|1978|1975|1982|1977
¿En qué año llegó el ser humano a la Luna?|1969|1965|1972|1959
¿Qué revolución empezó en 1789?|La francesa|La rusa|La industrial|La mexicana
¿Quién pronunció el discurso «I have a dream»?|Martin Luther King|Malcolm X|Nelson Mandela|Barack Obama
¿En qué ciudad fue asesinado John F. Kennedy?|Dallas|Washington|Nueva York|Chicago
¿Con quién se casó Isabel la Católica?|Fernando de Aragón|Felipe el Hermoso|Carlos I|Enrique IV
¿Qué barco se hundió en 1912 tras chocar con un iceberg?|Titanic|Lusitania|Britannic|Bismarck
¿Qué civilización construyó Chichén Itzá?|Maya|Inca|Azteca|Olmeca
¿Qué civilización construyó Machu Picchu?|Inca|Maya|Azteca|Tolteca
¿Qué volcán sepultó Pompeya?|Vesubio|Etna|Estrómboli|Santorini
¿Quién completó la primera vuelta al mundo tras la muerte de Magallanes?|Juan Sebastián Elcano|Hernán Cortés|Vasco da Gama|Francisco Pizarro
¿En qué año entró en circulación el euro en monedas y billetes?|2002|1999|2000|2004
¿Qué imperio tenía por capital Constantinopla?|Bizantino|Persa|Carolingio|Mongol
¿Quién fue el líder de la independencia de la India por la no violencia?|Gandhi|Nehru|Buda|Tagore
¿Cómo se llamaban los barcos de Colón? Uno NO era suyo:|La Victoria|La Pinta|La Niña|La Santa María
¿De dónde era Napoleón?|Córcega|Sicilia|Bretaña|Normandía
¿Quién fue el dios griego del rayo?|Zeus|Poseidón|Hades|Ares
¿Qué guerra duró en realidad 116 años?|La de los Cien Años|La de los Treinta Años|La de las Dos Rosas|La de Sucesión
¿En qué año se celebraron los Juegos Olímpicos de Barcelona?|1992|1988|1996|1990
¿Qué guerrero se escondió en un caballo de madera, según la leyenda?|Ulises|Héctor|Leónidas|Espartaco
¿Qué muralla construyeron los romanos en Gran Bretaña?|La de Adriano|La de Trajano|La de Nerón|La de César
¿Qué país regaló la Estatua de la Libertad a Estados Unidos?|Francia|Reino Unido|España|Italia
¿Cuál era la ciudad rival de Atenas, famosa por sus soldados?|Esparta|Corinto|Tebas|Troya`,
cie: `¿Cuál es el planeta más grande del sistema solar?|Júpiter|Saturno|Neptuno|Urano
¿Cuál es el planeta más cercano al Sol?|Mercurio|Venus|Marte|Tierra
¿Qué planeta se conoce como el planeta rojo?|Marte|Venus|Júpiter|Mercurio
¿Cuál es el símbolo químico del oro?|Au|Or|Ag|Go
¿Cuál es el símbolo químico del hierro?|Fe|Hi|Ir|H
¿Cuál es el gas más abundante en la atmósfera?|Nitrógeno|Oxígeno|Dióxido de carbono|Argón
¿Cuántos huesos tiene aproximadamente un adulto?|206|150|312|98
¿Cuál es el órgano más grande del cuerpo?|La piel|El hígado|El intestino|El pulmón
¿Dónde está el hueso más pequeño del cuerpo?|En el oído|En la mano|En el pie|En la nariz
¿Cuál es el hueso más largo del cuerpo?|El fémur|La tibia|El húmero|El peroné
¿Quién propuso la teoría de la relatividad?|Albert Einstein|Isaac Newton|Galileo Galilei|Stephen Hawking
¿Quién descubrió la penicilina?|Alexander Fleming|Louis Pasteur|Marie Curie|Santiago Ramón y Cajal
¿Qué científica ganó dos premios Nobel?|Marie Curie|Rosalind Franklin|Ada Lovelace|Jane Goodall
¿Quién escribió «El origen de las especies»?|Charles Darwin|Gregor Mendel|Carl Linneo|Alfred Wallace
¿Por qué recibió el Nobel Ramón y Cajal?|El sistema nervioso|La vacuna de la rabia|La radiactividad|El ADN
¿A qué temperatura coinciden los grados Celsius y Fahrenheit?|−40|0|100|−273
¿Qué parte de la célula contiene el ADN?|El núcleo|La membrana|El citoplasma|La pared celular
¿Cuántos corazones tiene un pulpo?|3|1|2|8
¿Qué produce la insulina?|El páncreas|El hígado|El riñón|El bazo
¿Qué vitamina ayuda a producir la luz del sol?|D|C|A|B12
¿Cuántos lados tiene un heptágono?|7|6|8|9
¿Cuánto vale el número pi con dos decimales?|3,14|3,41|3,12|3,16
¿Cómo se llama el triángulo con tres lados iguales?|Equilátero|Isósceles|Escaleno|Rectángulo
¿Qué mide la escala de Richter?|Terremotos|Viento|Lluvia|Ruido
¿Qué unidad mide la resistencia eléctrica?|Ohmio|Voltio|Amperio|Vatio
¿Cuál es el mineral más duro de la escala de Mohs?|Diamante|Cuarzo|Topacio|Granito
¿Cuántos minutos tarda aproximadamente la luz del Sol en llegar a la Tierra?|8|1|30|60
¿Cuál es el único satélite natural de la Tierra?|La Luna|Fobos|Titán|Europa
¿Qué fenómeno mueve principalmente las mareas?|La gravedad de la Luna|El viento|La sal del mar|Los volcanes
¿Cómo se llama el paso de sólido a gas sin pasar por líquido?|Sublimación|Fusión|Condensación|Evaporación
¿Qué número romano es la L?|50|100|500|10
¿Cuál es el único número primo par?|2|4|6|8`,
nat: `¿Cuál es el animal terrestre más rápido?|Guepardo|León|Gacela|Caballo
¿Cuál es el animal más grande del planeta?|Ballena azul|Elefante africano|Tiburón ballena|Cachalote
¿Cuántas patas tiene una araña?|8|6|10|12
¿Cuántas patas tiene un insecto?|6|8|4|10
¿Qué ave pone el huevo más grande?|Avestruz|Emú|Águila|Cisne
¿Cuál es el único mamífero capaz de volar?|Murciélago|Ardilla voladora|Colugo|Lémur
¿Cómo se llama la cría de la vaca?|Ternero|Potro|Cordero|Lechón
¿Cómo se llama la cría del ciervo?|Cervatillo|Jabato|Lebrato|Cachorro
¿Cómo se llama la cría del jabalí?|Jabato|Lechazo|Osezno|Lobezno
¿Qué come principalmente un koala?|Eucalipto|Bambú|Hormigas|Bayas
¿Qué come principalmente un panda gigante?|Bambú|Eucalipto|Pescado|Miel
¿De qué continente es originario el canguro?|Oceanía|África|América|Asia
¿Qué animal duerme de pie habitualmente?|Caballo|Perro|Conejo|Cerdo
¿De qué color es la piel del oso polar bajo el pelo?|Negra|Blanca|Rosa|Gris
¿Qué insecto produce miel?|Abeja|Avispa|Hormiga|Abejorro carpintero
¿Dónde viven los pingüinos en libertad?|Hemisferio sur|Polo Norte|Siberia|Alaska
¿Qué felino es símbolo de la fauna ibérica en peligro?|Lince|Puma|Leopardo|Ocelote
¿Qué árbol da bellotas?|Encina|Olivo|Pino|Castaño
¿Qué árbol da aceitunas?|Olivo|Almendro|Encina|Laurel
¿Cómo se llama un grupo de lobos?|Manada|Enjambre|Bandada|Piara
¿Cómo se llama un grupo de abejas?|Enjambre|Rebaño|Cardumen|Jauría
¿Qué animal es un cetáceo?|Delfín|Foca|Tiburón|Manatí
¿Qué animal cambia de color para comunicarse y camuflarse?|Camaleón|Iguana|Salamanquesa|Tortuga
¿Qué animal tiene el cuello más largo?|Jirafa|Avestruz|Camello|Cisne
¿Cuántas jorobas tiene un dromedario?|1|2|3|Ninguna
¿En qué se convierte un renacuajo?|Rana|Pez|Lagartija|Serpiente
¿Cómo se llama el sonido del búho?|Ulular|Graznar|Trinar|Croar
¿Qué mamífero pone huevos?|Ornitorrinco|Canguro|Armadillo|Castor
¿De qué flor se saca el azafrán?|Crocus|Rosa|Amapola|Girasol
¿Quién incuba el huevo del pingüino emperador durante el invierno?|El macho|La hembra|Nadie|Toda la colonia por turnos`,
art: `¿Quién escribió «Don Quijote de la Mancha»?|Miguel de Cervantes|Lope de Vega|Francisco de Quevedo|Calderón de la Barca
¿Quién pintó «Las meninas»?|Velázquez|Goya|El Greco|Murillo
¿Quién pintó el «Guernica»?|Picasso|Dalí|Miró|Juan Gris
¿Quién pintó «La noche estrellada»?|Van Gogh|Monet|Cézanne|Gauguin
¿Quién pintó «La Gioconda»?|Leonardo da Vinci|Miguel Ángel|Rafael|Botticelli
¿En qué museo está «La Gioconda»?|Louvre|Prado|Uffizi|British Museum
¿Quién pintó los relojes blandos?|Dalí|Magritte|Picasso|Kandinsky
¿Quién pintó «El grito»?|Edvard Munch|Gustav Klimt|Egon Schiele|Henri Matisse
¿Quién pintó «El beso» con pan de oro?|Gustav Klimt|Edvard Munch|Renoir|Degas
¿Quién esculpió el «David» de Florencia?|Miguel Ángel|Donatello|Bernini|Rodin
¿Quién esculpió «El pensador»?|Rodin|Miguel Ángel|Chillida|Bernini
¿Quién escribió «Romeo y Julieta»?|Shakespeare|Oscar Wilde|Charles Dickens|Molière
¿Quién escribió «Cien años de soledad»?|Gabriel García Márquez|Mario Vargas Llosa|Julio Cortázar|Isabel Allende
¿Quién escribió «La casa de Bernarda Alba»?|Federico García Lorca|Antonio Machado|Valle-Inclán|Buero Vallejo
¿Quién escribió «Platero y yo»?|Juan Ramón Jiménez|Miguel Hernández|Rafael Alberti|Pío Baroja
¿Quién escribió «El principito»?|Antoine de Saint-Exupéry|Julio Verne|Roald Dahl|Victor Hugo
¿Quién escribió «La vuelta al mundo en ochenta días»?|Julio Verne|H. G. Wells|Emilio Salgari|Mark Twain
¿Quién creó a Sherlock Holmes?|Arthur Conan Doyle|Agatha Christie|Edgar Allan Poe|Ian Fleming
¿Quién creó a Hércules Poirot?|Agatha Christie|Arthur Conan Doyle|Georges Simenon|Patricia Highsmith
¿Quién escribió «1984»?|George Orwell|Aldous Huxley|Ray Bradbury|Isaac Asimov
¿Quién escribió «La sombra del viento»?|Carlos Ruiz Zafón|Arturo Pérez-Reverte|Ildefonso Falcones|Javier Marías
¿Quién escribió «La catedral del mar»?|Ildefonso Falcones|Ken Follett|Carlos Ruiz Zafón|Almudena Grandes
¿Quién escribió «Drácula»?|Bram Stoker|Mary Shelley|Edgar Allan Poe|Lord Byron
¿Quién escribió «Frankenstein»?|Mary Shelley|Bram Stoker|Jane Austen|Emily Brontë
¿Cómo se llama el escudero de don Quijote?|Sancho Panza|Lazarillo|Sansón Carrasco|Cardenio
¿Cómo se llama el caballo de don Quijote?|Rocinante|Babieca|Bucéfalo|Clavileño
¿Cómo se llama el caballo del Cid?|Babieca|Rocinante|Bucéfalo|Pegaso
¿Qué museo guarda «El jardín de las delicias»?|Prado|Reina Sofía|Thyssen|Louvre
¿Qué autor creó a Mortadelo y Filemón?|Francisco Ibáñez|Escobar|Quino|Hergé
¿Quién dibujó a Mafalda?|Quino|Ibáñez|Forges|Maitena
¿Quién pintó «Los girasoles»?|Van Gogh|Monet|Sorolla|Renoir
¿Qué pintor es famoso por la luz de las playas de Valencia?|Joaquín Sorolla|Zuloaga|Ribera|Zurbarán`,
cin: `¿Qué película ganó 11 Óscar en 1998?|Titanic|Gladiator|Braveheart|Forrest Gump
¿Quién dirigió «E.T.»?|Steven Spielberg|George Lucas|Tim Burton|James Cameron
¿Quién dirigió «Todo sobre mi madre»?|Pedro Almodóvar|Alejandro Amenábar|Fernando Trueba|Álex de la Iglesia
¿Quién dirigió «Mar adentro»?|Alejandro Amenábar|Pedro Almodóvar|Julio Medem|Isabel Coixet
¿Qué actor interpretó a Jack en «Titanic»?|Leonardo DiCaprio|Brad Pitt|Johnny Depp|Tom Cruise
¿Cómo se llama el vaquero de «Toy Story»?|Woody|Buzz|Rex|Andy
¿Qué pez busca a su hijo en una película de Pixar?|Marlin|Dory|Nemo|Gill
¿Cómo se llama la princesa de «Shrek»?|Fiona|Aurora|Jasmine|Bella
¿Cómo se llama el león protagonista de «El rey león»?|Simba|Mufasa|Scar|Nala
¿Qué es Olaf, de «Frozen»?|Un muñeco de nieve|Un reno|Un troll|Un príncipe
¿En qué ciudad ocurre «Aquí no hay quien viva»?|Madrid|Barcelona|Sevilla|Valencia
¿En qué calle estaba el edificio de «Aquí no hay quien viva»?|Desengaño 21|Mirador de Montepinar|Bruselas 14|Baker 221B
¿Cómo se llama la urbanización de «La que se avecina»?|Mirador de Montepinar|Desengaño|San Genaro|Los Serrano
¿Qué ciudades dan nombre a los atracadores de «La casa de papel»? Una NO aparece:|Praga|Tokio|Nairobi|Río
¿En qué barrio viven los Alcántara de «Cuéntame»?|San Genaro|Vallecas|Carabanchel Alto|Chamberí
¿Cómo se apellida la familia amarilla de Springfield?|Simpson|Griffin|Smith|Flanders
¿Cómo se llama el bar de Los Simpson?|Bar de Moe|Bar de Apu|Bar de Barney|Bar de Lenny
¿Qué detective vive en el 221B de Baker Street?|Sherlock Holmes|Poirot|Colombo|Miss Marple
¿A qué colegio de magia va Harry Potter?|Hogwarts|Durmstrang|Beauxbatons|Narnia
¿Quién es el padre de Luke Skywalker?|Darth Vader|Obi-Wan Kenobi|Yoda|Han Solo
¿Dónde hay que destruir el anillo en «El señor de los anillos»?|Monte del Destino|Rivendel|Minas Tirith|La Comarca
¿Quién interpretó a Forrest Gump?|Tom Hanks|Robin Williams|Kevin Costner|Mel Gibson
¿Qué comida da nombre a la caja de la frase de Forrest Gump?|Bombones|Galletas|Donuts|Caramelos
¿Cómo se llama el coche que viaja en el tiempo en «Regreso al futuro»?|DeLorean|Mustang|Cadillac|Herbie
¿Qué actriz protagonizó «Pretty Woman»?|Julia Roberts|Meg Ryan|Sandra Bullock|Demi Moore
¿Qué grupo de amigos se reúne en el Central Perk?|Friends|Seinfeld|The Big Bang Theory|Cheers
¿De qué región se burla y enamora «Ocho apellidos vascos»?|País Vasco|Cataluña|Galicia|Asturias
¿Qué personaje es un oso amarillo amante de la miel?|Winnie the Pooh|Yogi|Paddington|Baloo
¿Quién vive en una piña debajo del mar?|Bob Esponja|Patricio|Nemo|Ariel
¿Qué concurso de TVE presentó Chicho Ibáñez Serrador en su creación, con la calabaza Ruperta?|Un, dos, tres|El precio justo|Cifras y letras|Saber y ganar
¿Quién ha presentado «Saber y ganar» durante décadas?|Jordi Hurtado|Carlos Sobera|Constantino Romero|Ramón García
¿Qué actor hizo de Terminator?|Arnold Schwarzenegger|Sylvester Stallone|Bruce Willis|Jean-Claude Van Damme`,
mus: `¿De qué país era el grupo ABBA?|Suecia|Noruega|Dinamarca|Reino Unido
¿De qué ciudad eran los Beatles?|Liverpool|Londres|Mánchester|Birmingham
¿Quién cantaba en Queen?|Freddie Mercury|David Bowie|Mick Jagger|Elton John
¿Quién es conocido como el Rey del Pop?|Michael Jackson|Elvis Presley|Prince|Madonna
¿Quién es conocido como el Rey del Rock?|Elvis Presley|Chuck Berry|Michael Jackson|Little Richard
¿Cuántas cuerdas tiene una guitarra española clásica?|6|5|7|12
¿Cuántas cuerdas tiene un violín?|4|5|6|3
¿Cuántas teclas tiene un piano estándar?|88|76|64|100
¿Quién cantó «Mediterráneo»?|Joan Manuel Serrat|Joaquín Sabina|Víctor Manuel|Luis Eduardo Aute
¿Quién cantó «19 días y 500 noches»?|Joaquín Sabina|Joan Manuel Serrat|Fito|Andrés Calamaro
¿Quién cantó «Corazón partío»?|Alejandro Sanz|David Bisbal|Pablo Alborán|Manuel Carrasco
¿Quién cantó «Bulería»?|David Bisbal|David Bustamante|Antonio Orozco|Manu Tenorio
¿Quién ganó la primera edición de Operación Triunfo?|Rosa López|David Bisbal|Chenoa|Bustamante
¿Qué cantante española publicó «Motomami»?|Rosalía|Aitana|Lola Índigo|Amaia
¿De qué grupo era vocalista Amaia Montero en «Rosas»?|La Oreja de Van Gogh|El Sueño de Morfeo|Amaral|Mecano
¿Qué grupo cantó «Hijo de la Luna»?|Mecano|Alaska y Dinarama|Olé Olé|Duncan Dhu
¿Quién cantaba en Mecano?|Ana Torroja|Alaska|Marta Sánchez|Luz Casal
¿Qué dúo cantó «Macarena»?|Los del Río|Los Chunguitos|Camela|Estopa
¿Qué dúo de hermanos cantó «La raja de tu falda»?|Estopa|Los Chichos|Camela|Pimpinela
¿De qué país es Shakira?|Colombia|México|Venezuela|Argentina
¿Quién compuso «Las cuatro estaciones»?|Vivaldi|Mozart|Bach|Beethoven
¿Quién compuso la «Novena sinfonía» con el «Himno a la alegría»?|Beethoven|Mozart|Schubert|Wagner
¿Quién compuso «La flauta mágica»?|Mozart|Verdi|Rossini|Haydn
¿Quién compuso el «Concierto de Aranjuez»?|Joaquín Rodrigo|Manuel de Falla|Isaac Albéniz|Enrique Granados
¿Qué instrumento tocaba Paco de Lucía?|Guitarra|Cajón|Piano|Violín
¿Qué artista flamenco era «el de la Isla»?|Camarón|Enrique Morente|El Fary|José Mercé
¿Con qué canción ganó Massiel Eurovisión en 1968?|La, la, la|Vivo cantando|Eres tú|Bailar pegados
¿Con qué canción fue Chanel a Eurovisión 2022?|SloMo|Eaea|Zorra|Ay mamá
¿Quién cantó «Thriller»?|Michael Jackson|Stevie Wonder|Prince|Lionel Richie
¿Quién cantó «Despacito» con Daddy Yankee?|Luis Fonsi|Ricky Martin|Enrique Iglesias|Maluma
¿De qué país es el tango?|Argentina|Cuba|Brasil|Chile
¿Qué banda cantó «Satisfaction»?|The Rolling Stones|The Beatles|The Who|The Kinks`,
dep: `¿Cuántos jugadores hay en el campo por equipo en fútbol?|11|10|9|12
¿Cuántos jugadores hay en pista por equipo en baloncesto?|5|6|7|4
¿En qué año ganó España su primer Mundial masculino de fútbol?|2010|2008|2012|2006
¿Quién marcó el gol de la final del Mundial de 2010?|Andrés Iniesta|Fernando Torres|David Villa|Xavi
¿En qué país se jugó el Mundial de fútbol de 2010?|Sudáfrica|Brasil|Alemania|Rusia
¿En qué año ganó la selección femenina española su primer Mundial?|2023|2019|2022|2015
¿Quién marcó el gol de la final del Mundial femenino de 2023?|Olga Carmona|Aitana Bonmatí|Alexia Putellas|Jenni Hermoso
¿Cuántos Roland Garros ganó Rafa Nadal?|14|12|10|16
¿De qué isla es Rafa Nadal?|Mallorca|Ibiza|Tenerife|Menorca
¿De qué comunidad es Carlos Alcaraz?|Murcia|Valencia|Andalucía|Madrid
¿Cada cuántos años hay Juegos Olímpicos de verano?|4|2|3|5
¿Cuántos anillos tiene la bandera olímpica?|5|4|6|7
¿Cuántos Tours de Francia ganó Miguel Induráin?|5|4|6|7
¿De qué color es el maillot del líder del Tour?|Amarillo|Rosa|Rojo|Verde
¿De qué color es el maillot del líder del Giro?|Rosa|Amarillo|Rojo|Blanco
¿Cuántos mundiales de Fórmula 1 tiene Fernando Alonso?|2|1|3|4
¿En qué deporte destacó Pau Gasol?|Baloncesto|Balonmano|Fútbol|Voleibol
¿En qué deporte destacó Carolina Marín?|Bádminton|Tenis|Judo|Natación
¿En qué deporte destacó Mireia Belmonte?|Natación|Gimnasia|Atletismo|Vela
¿Qué distancia tiene un maratón?|42,195 km|40 km|45,5 km|39,9 km
¿Cuántos puntos vale un triple?|3|2|1|4
¿Cuántos hoyos tiene un campo de golf completo?|18|9|12|21
¿Quién tiene el récord mundial de 100 m lisos con 9,58?|Usain Bolt|Carl Lewis|Tyson Gay|Asafa Powell
¿En qué estadio juega el Athletic Club?|San Mamés|Anoeta|El Sadar|Mendizorroza
¿En qué estadio juega el Real Betis habitualmente?|Benito Villamarín|Sánchez-Pizjuán|La Rosaleda|Mestalla
¿Qué equipo juega en Mestalla?|Valencia|Levante|Villarreal|Elche
¿A qué equipo llaman «los colchoneros»?|Atlético de Madrid|Real Madrid|Getafe|Rayo Vallecano
¿En qué deporte se usa un «puck»?|Hockey sobre hielo|Curling|Lacrosse|Críquet
¿Cuántos sets hay que ganar en Wimbledon masculino?|3|2|4|5
¿De qué país viene el judo?|Japón|China|Corea|Tailandia
¿En qué deporte hay «jaque mate»?|Ajedrez|Damas|Esgrima|Billar
¿Cuántos bolos hay que tirar para hacer un pleno (strike)?|10|9|12|8`,
com: `¿Cuál es el ingrediente principal del guacamole?|Aguacate|Pepino|Guisantes|Calabacín
¿Cuál es el ingrediente principal del hummus?|Garbanzos|Lentejas|Alubias|Berenjena
¿De qué está hecho el salmorejo sobre todo?|Tomate y pan|Pepino y yogur|Pimiento y leche|Almendra y uva
¿De dónde es típica la fabada?|Asturias|Galicia|Cantabria|Aragón
¿De dónde es típico el pulpo a feira?|Galicia|Murcia|Valencia|Extremadura
¿De qué ciudad es típica la ensaimada?|Palma|Barcelona|Valencia|Las Palmas
¿Con qué se hace la horchata valenciana?|Chufa|Almendra|Arroz|Avena
¿De qué fruta se hace el vino?|Uva|Manzana|Cereza|Ciruela
¿De qué fruta se hace la sidra asturiana?|Manzana|Pera|Uva|Melocotón
¿De qué animal es la leche del queso manchego?|Oveja|Vaca|Cabra|Búfala
¿De qué animal era tradicionalmente la mozzarella de Campania?|Búfala|Cabra|Oveja|Yegua
¿Qué país inventó el sushi tal como lo conocemos?|Japón|China|Corea|Vietnam
¿Qué especia da color amarillo a la paella tradicional?|Azafrán|Comino|Canela|Pimentón
¿Qué salsa lleva albahaca, piñones y queso?|Pesto|Carbonara|Boloñesa|Alfredo
¿Qué lleva la carbonara romana auténtica?|Huevo y queso|Nata y champiñones|Tomate y ajo|Leche y cebolla
¿De qué fruto seco es el mazapán?|Almendra|Nuez|Avellana|Pistacho
¿Qué ciudad es famosa por su mazapán?|Toledo|Segovia|Burgos|Cuenca
¿De qué planta se saca el chocolate?|Cacao|Café|Vainilla|Algarrobo
¿Qué tipo de alimento es el gouda?|Queso|Salchicha|Pan|Galleta
¿De qué se hace el tofu?|Soja|Arroz|Trigo|Leche
¿Qué fruta tiene las semillas por fuera?|Fresa|Kiwi|Mora|Higo
¿Qué verdura hace llorar al cortarla?|Cebolla|Puerro cocido|Zanahoria|Apio
¿Qué lleva la tortilla española además de huevo, según el eterno debate?|Patata|Calabacín|Jamón|Espinaca
¿De dónde son los miguelitos de La Roda?|Albacete|Ciudad Real|Toledo|Cuenca
¿Qué es el fuet?|Un embutido|Un queso|Un pescado|Un pan
¿Cuál es la base del kimchi?|Col fermentada|Arroz tostado|Pescado crudo|Fideos
¿Qué se moja en una fondue suiza tradicional?|Pan en queso|Fruta en nata|Carne en vino|Patata en aceite de oliva
¿De qué país es la paella?|España|Portugal|Italia|Francia
¿Qué fruta seca es una uva deshidratada?|Pasa|Orejón|Dátil|Ciruela
¿Cuál es la capital mundial tradicional de la pizza?|Nápoles|Roma|Milán|Nueva York
¿Qué cereal lleva el pan de molde más común?|Trigo|Maíz|Arroz|Mijo
¿De dónde es la crema catalana, vaya preguntón?|Cataluña|Andalucía|Navarra|La Rioja`,
nav: `¿Cuántos Reyes Magos dice la tradición que hubo?|3|4|2|5
¿Qué regalo NO llevaron los Reyes Magos?|Plata|Oro|Incienso|Mirra
¿Cuántas uvas se toman en Nochevieja?|12|10|7|24
¿Desde qué plaza se retransmiten las campanadas más famosas de España?|Puerta del Sol|Plaza Mayor|Plaza de España|Cibeles
¿Qué día es Nochebuena?|24 de diciembre|25 de diciembre|31 de diciembre|6 de enero
¿Qué día es el sorteo de la Lotería de Navidad?|22 de diciembre|24 de diciembre|6 de enero|20 de diciembre
¿Cómo se llama el sorteo de enero en España?|El Niño|El Gordo|El Abuelo|El Rey
¿Qué se esconde en el roscón de Reyes y toca pagar?|El haba|La uva|La almendra|El garbanzo
¿En qué ciudad nació Jesús según la tradición?|Belén|Nazaret|Jerusalén|Cafarnaúm
¿Qué animales están junto al pesebre?|El buey y la mula|La vaca y el caballo|El camello y la oveja|El cerdo y la gallina
¿Cómo se llama el reno de la nariz roja?|Rudolph|Dasher|Blitzen|Cometa
¿Qué día se celebran los Santos Inocentes en España?|28 de diciembre|1 de abril|26 de diciembre|30 de diciembre
¿Qué se le deja a los camellos de los Reyes?|Agua y comida|Un regalo|Carbón|Turrón duro
¿Qué reciben los que se han portado mal?|Carbón|Cebollas|Piedras|Nada
¿De qué color suele ir vestido Papá Noel?|Rojo|Verde|Azul|Morado
¿Qué turrón es blando?|Jijona|Alicante|Guirlache|Agramunt
¿Qué turrón es duro con almendras enteras?|Alicante|Jijona|De yema|De coco
¿Qué ballet de Chaikovski ocurre en Navidad?|El cascanueces|El lago de los cisnes|La bella durmiente|Giselle
¿Quién escribió «Cuento de Navidad», con el señor Scrooge?|Charles Dickens|Mark Twain|Hans Christian Andersen|Oscar Wilde
¿Cómo se llama el protagonista de «Solo en casa»?|Kevin|Billy|Jack|Tommy
¿Dónde es típico dar palos al «tió» para que «cague» regalos?|En Cataluña y Aragón|En Alemania|En Suecia|En Portugal
¿Qué personaje navideño vasco es carbonero?|Olentzero|Apalpador|Esteru|Anjana
¿Qué dulce italiano es típico de Navidad?|Panettone|Tiramisú|Cannoli|Panna cotta
¿En qué idioma se escribió originalmente «Noche de paz»?|Alemán|Inglés|Latín|Francés
¿Qué ponemos en lo alto del árbol?|Una estrella|Una campana|Un calcetín|Un reno
¿Quién odia la Navidad y es verde?|El Grinch|Shrek|Gustavo|Yoda
¿Qué rey mago suele llevar la mirra?|Baltasar|Melchor|Gaspar|Ninguno
¿Qué santo inspiró a Papá Noel?|San Nicolás|San Valentín|San Antonio|San Silvestre
¿Cómo se llama la carrera popular del 31 de diciembre?|San Silvestre|San Fermín|San Esteban|San Isidro
¿Cómo se dice «Feliz Navidad» en francés?|Joyeux Noël|Buon Natale|Frohe Weihnachten|Feliz Natal
¿Cómo se dice «Feliz Navidad» en italiano?|Buon Natale|Joyeux Noël|God Jul|Feliz Natal
¿Qué niños cantan los números de la Lotería de Navidad?|Los de San Ildefonso|Los de Viena|Los de Montserrat|Los de San José`,
len: `A quien madruga…|Dios le ayuda|le entra sueño|no le va mal|le sale el sol
Más vale pájaro en mano…|que ciento volando|que dos en el nido|que uno en la rama|que gato en casa
En casa del herrero…|cuchillo de palo|martillo de hierro|puerta sin llave|fuego apagado
Camarón que se duerme…|se lo lleva la corriente|acaba en la paella|pierde la ola|despierta tarde
Perro ladrador…|poco mordedor|gran cazador|buen guardador|mal vecino
Ojos que no ven…|corazón que no siente|tropezón seguro|gafas nuevas|mentira que crece
Dime con quién andas…|y te diré quién eres|y voy contigo|y sabré adónde vas|y te esperaré
¿Qué significa «estar en Babia»?|Estar distraído|Estar de viaje|Estar enfermo|Estar enfadado
¿Qué significa «dar calabazas»?|Rechazar a alguien|Invitar a cenar|Hacer un regalo|Asustar
¿Qué significa «ponerse las botas»?|Aprovecharse o hartarse de algo|Salir al campo|Enfadarse|Trabajar mucho
¿Qué significa «tirar la toalla»?|Rendirse|Ducharse|Irse a la playa|Provocar
¿Cuántas letras tiene el abecedario español?|27|26|28|29
¿Cuál de estas palabras está bien escrita?|Prever|Preveer|Prebér|Preveher
¿Cuál es correcta?|Haya venido|Haiga venido|Halla venido|Aya venido
¿Cuál es la correcta?|Espurio|Espúreo|Expurio|Espureo
¿Qué es un palíndromo?|Se lee igual al revés|Rima consigo misma|Significa lo contrario|Tiene todas las vocales
¿Cuál de estas palabras tiene las cinco vocales?|Murciélago|Elefante|Mariposa|Cocodrilo
¿Qué es un sinónimo de «efímero»?|Pasajero|Eterno|Elegante|Femenino
¿Qué es un sinónimo de «locuaz»?|Hablador|Loco|Rápido|Listo
¿Qué es lo contrario de «escaso»?|Abundante|Pequeño|Rápido|Raro
¿Cómo se llama a los de Huelva?|Onubenses|Huelvanos|Olvenses|Huelveros
¿Cómo se llama a los de Cádiz?|Gaditanos|Cadiceños|Cadizanos|Cadenses
¿Cómo se llama a los de Badajoz?|Pacenses|Badajocinos|Bajadenses|Badaneses
¿Cómo se llama a los de Ávila?|Abulenses|Avileses|Aviloneses|Avilanos
¿Cómo se llama a los de San Sebastián?|Donostiarras|Sebastianos|Santanderinos|Sebastinos
¿Cómo se llama el miedo a los espacios cerrados?|Claustrofobia|Agorafobia|Acrofobia|Aracnofobia
¿Cómo se llama el miedo a las arañas?|Aracnofobia|Entomofobia|Zoofobia|Ofidiofobia
¿De qué idioma viene la palabra «almohada»?|Árabe|Latín|Griego|Francés
¿De qué idioma viene la palabra «karaoke»?|Japonés|Chino|Coreano|Hawaiano
¿A cuál le falta la tilde?|Arbol|Examen|Joven|Imagen
¿Cómo se llama un conjunto de islas?|Archipiélago|Península|Istmo|Atolón`
};
// Verdadero o falso: afirmación|V o F|explicación
var VF = `Los tomates son, botánicamente, una fruta.|V|Contienen semillas y salen de la flor.
La Gran Muralla china se ve a simple vista desde la Luna.|F|Es un mito: es demasiado estrecha.
Los pulpos tienen la sangre azul.|V|Usan cobre en vez de hierro para llevar oxígeno.
Un día en Venus dura más que un año en Venus.|V|Tarda más en girar sobre sí mismo que en dar la vuelta al Sol.
Napoleón era bajísimo para su época.|F|Medía en torno a 1,68 m, normal entonces.
Los plátanos son bayas en sentido botánico.|V|Y las fresas, en cambio, no lo son.
Los murciélagos son ciegos.|F|Ven, y muchos se orientan además con el eco.
La miel bien conservada puede durar años sin estropearse.|V|Tiene muy poca agua y mucha azúcar.
El Everest está en Suiza.|F|Está entre Nepal y China.
Los flamencos nacen de color rosa.|F|Nacen grises; el rosa viene de lo que comen.
España tiene frontera terrestre con Marruecos.|V|En Ceuta y Melilla.
Los avestruces esconden la cabeza bajo tierra cuando tienen miedo.|F|Es un mito.
Las patatas llegaron a Europa desde América.|V|Igual que el tomate y el cacao.
Cleopatra vivió más cerca de la llegada a la Luna que de la construcción de la Gran Pirámide.|V|La pirámide es unos 2.500 años anterior a ella.
El Sol es una estrella.|V|Una de tamaño mediano.
Los humanos solo usamos el 10 % del cerebro.|F|Usamos prácticamente todo.
Las vacas tienen cuatro estómagos separados.|F|Tienen uno solo, con cuatro cavidades.
El agua caliente y la fría pesan exactamente lo mismo por litro.|F|La caliente es algo menos densa.
La Torre Eiffel crece unos centímetros en verano.|V|El hierro se dilata con el calor.
El pan engorda más si es del día anterior.|F|Las calorías son las mismas.
Portugal está siempre una hora por detrás de la España peninsular.|V|En el Portugal continental, así es todo el año.
El kétchup se hace con tomate.|V|Aunque sus antepasados asiáticos eran de pescado.
Los peces dorados tienen tres segundos de memoria.|F|Recuerdan cosas durante meses.
Los canguros pueden saltar con facilidad hacia atrás.|F|La cola y las patas se lo impiden.
Shakespeare y Cervantes murieron en 1616.|V|Aunque en días distintos, por el calendario.
El corazón está totalmente en el lado izquierdo del pecho.|F|Está casi en el centro, algo inclinado.
Júpiter tiene más de 50 lunas.|V|Se conocen decenas.
La Estatua de la Libertad está hecha de cobre por fuera.|V|El verde es la pátina del cobre.
Los gatos siempre caen de pie y nunca se hacen daño.|F|Suelen girar en el aire, pero sí se lesionan.
El himno de España tiene letra oficial.|F|Actualmente no tiene.
El turrón lleva almendra y miel en su receta clásica.|V|Más azúcar y clara de huevo.
Papá Noel viste de rojo solo porque lo inventó Coca-Cola.|F|Ya aparecía de rojo antes; la marca lo popularizó.
El «Gordo» de Navidad siempre termina en 5.|F|El 5 ha salido mucho, pero no siempre.
Los caballitos de mar macho son los que se quedan embarazados.|V|Llevan los huevos en una bolsa.
El tenis se puede jugar sobre hierba.|V|Como en Wimbledon.
Las abejas mueren siempre que pican a cualquier animal.|F|Al picar a otros insectos, normalmente no.
La capital de Estados Unidos es Nueva York.|F|Es Washington D. C.
Australia es más ancha que la Luna.|V|Unos 4.000 km frente a unos 3.475 km de diámetro.
Los diamantes están hechos de carbono.|V|Igual que el grafito del lápiz.`;
// Número más cercano: pregunta|número|unidad|dato
var NUM = `¿Cuántos kilómetros mide, más o menos, el río Ebro?|930|km|Es el más caudaloso de España.
¿Cuántos metros mide el Teide?|3715|metros|El pico más alto de España.
¿Cuántos metros mide el Everest?|8849|metros|Medición oficial de 2020.
¿Cuántos metros mide la Torre Eiffel con antena?|330|metros|Con su antena actual.
¿En qué año se inauguró la Torre Eiffel?|1889||Para la Exposición Universal de París.
¿En qué año se publicó la primera parte del Quijote?|1605||La segunda llegó en 1615.
¿En qué año pintó Picasso el Guernica?|1937||Para la Exposición de París.
¿En qué año empezó a emitir Televisión Española?|1956||El 28 de octubre.
¿En qué año salió a la venta el primer iPhone?|2007||En junio, en Estados Unidos.
¿En qué año se fundó Google?|1998||En California.
¿En qué año se hundió el Titanic?|1912||En abril.
¿En qué año se jugó el primer Mundial de fútbol?|1930||En Uruguay.
¿En qué año empezaron las obras de la Sagrada Familia?|1882||Y siguen.
¿En qué año se estrenó «Los Simpson» como serie?|1989||En diciembre, y con un especial de Navidad.
¿En qué año nació Mozart?|1756||En Salzburgo.
¿Cuántos dientes tiene un adulto con las muelas del juicio?|32|dientes|
¿Cuántas casillas tiene un tablero de ajedrez?|64|casillas|
¿Cuántas cartas tiene una baraja española completa, con ochos y nueves, sin comodines?|48|cartas|
¿Cuántas fichas tiene un dominó?|28|fichas|
¿Cuántas casillas tiene el juego de la oca clásico?|63|casillas|
¿Cuántos minutos tiene un día?|1440|minutos|24 × 60.
¿Cuántas horas tiene una semana?|168|horas|24 × 7.
¿Cuántos segundos tiene una hora?|3600|segundos|
¿A cuántos kilómetros está la Luna de media?|384400|km|
¿Cuántos kilómetros mide el ecuador de la Tierra?|40075|km|
¿Cuántos municipios tiene España, más o menos?|8130|municipios|Algo más de 8.100.
¿Cuántos países son miembros de la ONU?|193|países|
¿Cuántos países hay en la Unión Europea?|27|países|Tras la salida del Reino Unido.
¿Cuántas estrellas tiene la bandera de la Unión Europea?|12|estrellas|No dependen del número de países.
¿Cuántas estrellas tiene la bandera de Estados Unidos?|50|estrellas|Una por estado.
¿Cuántos elementos tiene la tabla periódica?|118|elementos|
¿Cuántos kilómetros de línea recta hay entre Madrid y Barcelona, más o menos?|505|km|
¿A cuántos kilómetros por hora viaja el sonido en el aire, más o menos?|1235|km/h|A unos 20 grados.
¿Cuántos episodios tuvo «Friends»?|236|episodios|En diez temporadas.
¿Cuántos libros tiene la saga principal de Harry Potter?|7|libros|
¿Cuántos escalones hay hasta el tercer piso de la Torre Eiffel, más o menos?|1665|escalones|
¿Cuántos kilos de pasta consume un italiano al año, más o menos?|23|kilos|Récord mundial.
¿Cuántos días tarda Marte en dar la vuelta al Sol?|687|días|
¿Cuántos años duró, más o menos, la Guerra de los Cien Años?|116|años|De 1337 a 1453.
¿Cuántas sinfonías numeradas compuso Beethoven?|9|sinfonías|
¿Cuántos números hay en una ruleta europea, contando el cero?|37|números|
¿Cuántos puntos suman todas las caras de un dado?|21|puntos|
¿Cuántas piezas tiene el ajedrez al empezar, contando los dos bandos?|32|piezas|
¿Cuántos euros por décimo reparte el Gordo de Navidad, antes de impuestos?|400000|euros|
¿Cuántos números distintos entran en el bombo de la Lotería de Navidad?|100000|números|Del 00000 al 99999.`;
// LA MÁS DICHA: hay que coincidir con los demás
var MAS = `Un dulce de Navidad
Algo que siempre sobra en Nochebuena
Un villancico
Algo que se hace en Nochevieja
Una excusa para no ir al gimnasio
Algo que dice siempre una madre
Algo que dice siempre un abuelo
Una fruta
Un animal de granja
Un color
Un nombre de perro
Un nombre de mujer muy español
Un nombre de hombre muy español
Algo que hay en todas las neveras
Algo que se lleva a la playa
Algo que se pierde siempre en casa
Un ingrediente de la paella
Un ingrediente de pizza
Una bebida de verano
Algo que se hace en el baño además de ducharse
Una razón para llegar tarde
Lo primero que haces al levantarte
Lo primero que comprarías si te toca la lotería
Una ciudad para una escapada romántica
Un país al que todo el mundo quiere viajar
Un superhéroe
Una película de Disney
Un cantante español
Un futbolista
Un deporte
Un regalo típico de Reyes
Un regalo que nadie quiere
Algo que se rompe y da mucha rabia
Algo que da miedo de noche
Una mascota
Un insecto molesto
Algo que huele fatal
Algo que huele de maravilla
Algo que se moja en el café
Un tipo de queso
Una tapa de bar
Algo que llevas siempre en el bolso o en los bolsillos
Una aplicación del móvil
Una red social
Una profesión peligrosa
Una profesión aburrida
Algo que hace la gente en el ascensor
Algo que se hace a escondidas
Algo que se discute en una cena familiar
Un tema prohibido en Nochebuena
Una palabra para llamar a tu pareja
Algo que un niño pide a gritos
Una asignatura odiada
Algo redondo
Algo que vuela
Algo rojo
Algo que está frío
Algo que tiene ruedas
Un instrumento musical
Una flor
Un mes del año
Un día de la semana
Un número del 1 al 10
Una parte del cuerpo
Un mueble
Un electrodoméstico
Una serie española
Un pueblo o ciudad con playa
Un monumento de España
Un plato de cuchara
Un sabor de helado
Un relleno de bocadillo
Una marca de coche
Un supermercado
Algo que se hace en una boda
Algo que se dice al brindar
Un propósito de Año Nuevo
Algo que se olvida al irse de viaje
Una manía de la gente mayor
Algo que hacen los adolescentes todo el día
Algo que se hace con los ojos cerrados
Un ruido molesto
Un personaje histórico
Una canción de verano`;
// LA MENOS DICHA: respuesta válida pero que nadie más diga. Tras || va una lista de respuestas válidas (= sinónimo).
var L_PAISES_EU='albania,alemania,andorra,armenia,austria,azerbaiyan,belgica,bielorrusia,bosnia=bosnia y herzegovina=bosnia-herzegovina,bulgaria,chipre,croacia,dinamarca,eslovaquia,eslovenia,españa,estonia,finlandia,francia,georgia,grecia,hungria,irlanda,islandia,italia,kazajistan,kosovo,letonia,liechtenstein,lituania,luxemburgo,macedonia del norte=macedonia,malta,moldavia,monaco,montenegro,noruega,paises bajos=holanda,polonia,portugal,reino unido=inglaterra=gran bretaña=escocia=gales,republica checa=chequia,rumania,rusia,san marino,serbia,suecia,suiza,turquia,ucrania,ciudad del vaticano=vaticano';
var L_AFRICA='angola,argelia,benin,botsuana=botswana,burkina faso,burundi,cabo verde,camerun,chad,comoras,congo=republica del congo,republica democratica del congo=rd congo,costa de marfil,egipto,eritrea,esuatini=suazilandia,etiopia,gabon,gambia,ghana,guinea,guinea bisau=guinea-bisau,guinea ecuatorial,kenia,lesoto,liberia,libia,madagascar,malaui=malawi,mali,marruecos,mauricio=isla mauricio,mauritania,mozambique,namibia,niger,nigeria,republica centroafricana,ruanda,santo tome y principe=santo tome,senegal,seychelles,sierra leona,somalia,sudafrica,sudan,sudan del sur,tanzania,togo,tunez,uganda,yibuti=djibouti,zambia,zimbabue=zimbabwe,sahara occidental';
var L_AMERICA='antigua y barbuda,argentina,bahamas,barbados,belice,bolivia,brasil,canada,chile,colombia,costa rica,cuba,dominica,ecuador,el salvador=salvador,estados unidos=eeuu=usa=ee uu,granada,guatemala,guyana,haiti,honduras,jamaica,mexico,nicaragua,panama,paraguay,peru,republica dominicana,san cristobal y nieves,san vicente y las granadinas,santa lucia,surinam,trinidad y tobago,uruguay,venezuela,puerto rico';
var L_ASIA='afganistan,arabia saudi=arabia saudita=arabia,armenia,azerbaiyan,banglades=bangladesh,barein=bahrein,birmania=myanmar,brunei,butan,camboya,catar=qatar,china,chipre,corea del norte,corea del sur=corea,emiratos arabes unidos=emiratos arabes=emiratos,filipinas,georgia,india,indonesia,irak,iran,israel,japon,jordania,kazajistan,kirguistan,kuwait,laos,libano,malasia,maldivas,mongolia,nepal,oman,pakistan,palestina,rusia,singapur,siria,sri lanka,tailandia,taiwan,tayikistan,timor oriental,turkmenistan,turquia,uzbekistan,vietnam,yemen';
var L_PROV='alava=araba,albacete,alicante,almeria,asturias,avila,badajoz,barcelona,burgos,caceres,cadiz,cantabria,castellon,ciudad real,cordoba,cuenca,girona=gerona,granada,guadalajara,guipuzcoa=gipuzkoa,huelva,huesca,islas baleares=baleares=illes balears,jaen,a coruña=la coruña=coruña,la rioja=rioja,las palmas,leon,lleida=lerida,lugo,madrid,malaga,murcia,navarra,ourense=orense,palencia,pontevedra,salamanca,santa cruz de tenerife=tenerife,segovia,sevilla,soria,tarragona,teruel,toledo,valencia,valladolid,vizcaya=bizkaia,zamora,zaragoza';
var MENOS = [
['Un país de Europa',L_PAISES_EU],['Un país de África',L_AFRICA],['Un país de América',L_AMERICA],['Un país de Asia',L_ASIA],['Una provincia de España',L_PROV],
['Una comunidad autónoma de España','andalucia,aragon,asturias=principado de asturias,islas baleares=baleares,canarias=islas canarias,cantabria,castilla y leon,castilla la mancha=castilla-la mancha,cataluña=catalunya,comunidad valenciana=valencia,extremadura,galicia,madrid=comunidad de madrid,murcia=region de murcia,navarra,pais vasco=euskadi,la rioja=rioja'],
['Un signo del zodiaco','aries,tauro,geminis,cancer,leo,virgo,libra,escorpio,sagitario,capricornio,acuario,piscis'],
['Un estado de Estados Unidos','alabama,alaska,arizona,arkansas,california,carolina del norte,carolina del sur,colorado,connecticut,dakota del norte,dakota del sur,delaware,florida,georgia,hawai=hawaii,idaho,illinois,indiana,iowa,kansas,kentucky,luisiana=louisiana,maine,maryland,massachusetts,michigan,minnesota,misisipi=mississippi,misuri=missouri,montana,nebraska,nevada,nueva jersey=new jersey,nueva york=new york,nuevo hampshire=new hampshire,nuevo mexico,ohio,oklahoma,oregon,pensilvania=pennsylvania,rhode island,tennessee,texas=tejas,utah,vermont,virginia,virginia occidental,washington,wisconsin,wyoming'],
['Una isla de Canarias o Baleares','tenerife,gran canaria,lanzarote,fuerteventura,la palma,la gomera=gomera,el hierro=hierro,la graciosa=graciosa,lobos=isla de lobos,mallorca,menorca,ibiza=eivissa,formentera,cabrera,alegranza,montaña clara,es vedra,dragonera=sa dragonera'],
['Un hueso del cuerpo humano',''],['Una fruta',''],['Una verdura u hortaliza',''],['Un animal que empiece por C',''],['Un animal que empiece por P',''],['Un animal marino',''],['Un ave',''],['Un mamífero salvaje',''],['Un insecto',''],['Un árbol',''],['Una flor',''],['Un queso',''],['Un pescado o marisco',''],['Una especia o hierba aromática',''],['Un tipo de pasta',''],['Un postre',''],['Un dulce navideño',''],['Un plato típico español',''],['Un fruto seco',''],['Una salsa',''],['Un color, y no vale uno normalito',''],['Una capital europea',''],['Un río del mundo',''],['Una ciudad de Italia',''],['Una ciudad de Francia',''],['Un pueblo de España',''],['Un deporte olímpico',''],['Un equipo de fútbol español',''],['Un tenista',''],['Un piloto de carreras',''],['Un instrumento musical',''],['Un cantante o grupo español',''],['Un grupo de música en inglés',''],['Una canción de Navidad',''],['Una película de Navidad',''],['Una película de Disney o Pixar',''],['Un actor o actriz español',''],['Un director de cine',''],['Una serie de televisión',''],['Un personaje de Harry Potter',''],['Un personaje de Los Simpson',''],['Un pintor',''],['Un escritor español',''],['Un personaje de cuento infantil',''],['Un superhéroe',''],['Un Pokémon',''],['Un videojuego',''],['Un dios griego o romano',''],['Un personaje de la Biblia',''],['Un rey o reina de España',''],['Un inventor o científico',''],['Una prenda de ropa',''],['Un tejido o material de ropa',''],['Una herramienta',''],['Una profesión que empiece por P',''],['Una profesión que empiece por C',''],['Un nombre de mujer que empiece por A',''],['Un nombre de hombre que empiece por R',''],['Un nombre de persona que empiece por L',''],['Un juego de mesa',''],['Un juego de cartas',''],['Una marca de coches',''],['Una raza de perro',''],['Un baile',''],['Una palabra que empiece por Ñ o lleve Ñ',''],['Una palabra de cinco letras',''],['Una palabra que rime con «turrón»',''],['Una palabra que rime con «Navidad»',''],['Una palabra que rime con «cuñado»',''],['Una palabra con X',''],['Algo que cabe en una caja de zapatos',''],['Algo que hay en un baño',''],['Algo que hay en una cocina',''],['Algo que se puede abrir y cerrar',''],['Algo amarillo',''],['Algo que pesa menos que un huevo',''],['Una prenda o complemento de invierno',''],['Un medio de transporte',''],['Un idioma',''],['Una moneda que no sea el euro',''],['Un insulto simpático, apto para la abuela','']
];
// ¿QUIÉN DE LA MESA…? se vota a un jugador
var QUIEN = `se come el último polvorón sin preguntar
se queda dormido antes en el sofá
llega siempre el último
cuenta el mismo chiste todos los años
canta los villancicos más fuerte
abriría los regalos antes de tiempo
sobreviviría más días en una isla desierta
gastaría antes un premio de lotería
tiene más pestañas abiertas en el móvil
se pierde aunque lleve GPS
haría el ridículo por cinco euros
sería peor compañero de Monopoly
llora antes con una película
podría presentar un programa de la tele
colaría una mentira sin pestañear
se ríe en el peor momento
adoptaría diez perros
se atraganta con las uvas
repite plato y luego dice que está a dieta
manda los audios más largos
no contesta nunca a los mensajes
da los mejores abrazos
sería mejor rey mago
ganaría un concurso de baile
se apunta a un bombardeo
pierde siempre las llaves
quemaría una ensalada
sería el jefe de una banda de atracadores muy torpe
hablaría hasta con una farola
es más competitivo jugando
hace la mejor comida
se quejará primero de esta partida
guarda bolsas dentro de otra bolsa
duraría menos sin el móvil
ha visto más series
sería el mejor alcalde del pueblo
se dejaría engañar en los Santos Inocentes
sabe más cotilleos
haría de Papá Noel sin que se lo pidan
se pone más nervioso si le miran jugar`;

var EMOJI = `🚢🧊💔|Titanic
🦁👑|El rey león
🐠🔍|Buscando a Nemo
🧙‍♂️⚡🏰|Harry Potter
👽📞🏠|E.T.
🦖🏝️|Parque Jurásico
🦈🏖️😱|Tiburón
👻🚫🔫|Los cazafantasmas
🏠👦🎄🪤|Solo en casa
❄️👸⛄|Frozen
🕷️👨|Spider-Man
🦇👨🌃|Batman
🐀👨‍🍳🇫🇷|Ratatouille
🎈🏠👴|Up
🤖❤️🌱|WALL·E
👧🐺👵|Caperucita roja
👠🎃🕛|Cenicienta
🍎👸7️⃣|Blancanieves
🧜‍♀️🌊|La sirenita
🐘👂🎪|Dumbo
🐶🐶⚫⚪|101 dálmatas
🧞‍♂️🕌🐒|Aladdín
🟢👹🫏|Shrek
💍🌋🧝|El señor de los anillos
🏃‍♂️🍫🪶|Forrest Gump
🥊🇺🇸🏃|Rocky
🏴‍☠️🚢💀|Piratas del Caribe
🍫🏭🎩|Charlie y la fábrica de chocolate
🚗⚡🕰️|Regreso al futuro
👨‍👩‍👧‍👦🦸|Los Increíbles
💚🎁😾|El Grinch
🐼🥋|Kung Fu Panda
😈💛🍌|Los minions
🧸🤠🚀|Toy Story
👩🌹👹|La bella y la bestia
🦍🏙️✈️|King Kong
🕶️💊💻|Matrix
🔴👔🏦💶|La casa de papel
🦑🔺⭕🟥|El juego del calamar
🐉👑⚔️❄️|Juego de tronos`;
// SOLO PAREJAS. ¿Cuánto os conocéis?: uno contesta sobre sí mismo y el otro adivina. {X} = protagonista
var CONOCES = `¿Qué prefiere {X}?|Playa|Montaña
¿Qué prefiere {X}?|Dulce|Salado
¿Qué prefiere {X}?|Madrugar|Trasnochar
¿Qué prefiere {X}?|Café|Té|Cacao|Ninguno
¿Qué prefiere {X}?|Perros|Gatos|Los dos|Ninguno
¿Qué prefiere {X}?|Tortilla con cebolla|Tortilla sin cebolla
¿Qué prefiere {X}?|Turrón blando|Turrón duro|De chocolate|Ninguno
¿Qué prefiere {X}?|Verano|Invierno|Primavera|Otoño
¿Qué prefiere {X} para cenar fuera?|Pizza|Sushi|Hamburguesa|Tapas
¿Qué superpoder elegiría {X}?|Volar|Ser invisible|Leer la mente|Viajar en el tiempo
¿Qué haría {X} primero con un premio gordo?|Viajar|Comprar casa|Repartir|Guardarlo
¿Qué le da más miedo a {X}?|Las alturas|Las arañas|La oscuridad|Hablar en público
¿Qué tarea de casa odia más {X}?|Planchar|Fregar|Limpiar el baño|Tender
¿Dónde viviría {X}?|Gran ciudad|Pueblo|Junto al mar|En la montaña
¿Qué película elegiría {X} hoy?|Comedia|Acción|Terror|Romántica
¿Cuándo pone {X} el árbol de Navidad?|En noviembre|En el puente de diciembre|A última hora|No lo pone
¿Qué hace {X} con el despertador?|Se levanta a la primera|Lo retrasa una vez|Lo retrasa mil veces|No lo oye
¿Cómo llega {X} a una cita?|Antes de tiempo|En punto|Un poco tarde|Cuando ya hay postre
¿Qué hace {X} si se pierde?|Preguntar|Mirar el móvil|Seguir andando|Enfadarse
¿Cómo canta {X} en la ducha?|A pleno pulmón|Bajito|Solo tararea|No canta
¿Quién es el rey mago de {X}?|Melchor|Gaspar|Baltasar|Papá Noel
¿Qué prefiere {X}?|Llamar|Escribir|Mandar audios|No contestar
¿Qué se llevaría {X} a una isla desierta?|Un libro|Un cuchillo|Música|A alguien
¿Qué parte del menú de Navidad espera más {X}?|Los entrantes|El plato fuerte|El postre|La sobremesa
¿Qué prefiere {X}?|Cocinar|Fregar después|Poner la mesa|Escaquearse
¿Cuántas uvas se come {X} a tiempo?|Las 12|Casi todas|La mitad|Se ríe y se atraganta
¿Qué hace {X} con los regalos?|Romper el papel|Abrir con cuidado|Intentar adivinar|Guardar el papel
¿Qué viaje elegiría {X}?|Nueva York|Japón|Una playa del Caribe|Un pueblo tranquilo
¿Qué preferiría {X} de vecino?|Un músico|Un cocinero|Alguien que no hable|Un bebé que duerme
¿Qué lleva peor {X}?|El calor|El frío|El ruido|El hambre
¿Qué comería {X} todos los días?|Pasta|Arroz|Huevos fritos|Jamón
¿En qué época viviría {X}?|Antigua Roma|Edad Media|Los años ochenta|El futuro
¿Qué animal sería {X}?|León|Búho|Delfín|Perezoso
¿Qué hace {X} en una boda?|Bailar sin parar|Comer sin parar|Hablar con todos|Irse pronto
¿Qué tal conduce {X}?|De lujo|Rápido|Demasiado despacio|No conduce
¿Qué prefiere {X} un domingo?|Sofá|Paseo|Comida familiar|Deporte`;
// Palabras para describir sin decirlas
var DESCRIBE = `Villancico
Polvorón
Rey mago
Camello
Uvas
Turrón
Roscón
Chimenea
Muñeco de nieve
Trineo
Lotería
Suegra
Cuñado
Siesta
Paraguas
Ascensor
Semáforo
Tortilla
Paella
Croqueta
Jamón
Botijo
Abanico
Castañuelas
Toro
Pingüino
Jirafa
Cocodrilo
Elefante
Murciélago
Mariposa
Caracol
Pulpo
Bombero
Dentista
Peluquero
Astronauta
Pirata
Fantasma
Bruja
Dragón
Sirena
Vampiro
Robot
Submarino
Helicóptero
Bicicleta
Tractor
Piscina
Castillo
Pirámide
Volcán
Desierto
Arcoíris
Tormenta
Bigote
Ombligo
Rodilla
Bostezo
Ronquido
Estornudo
Cosquillas
Corbata
Zapatilla
Pijama
Bufanda
Bañador
Cepillo de dientes
Papel higiénico
Aspiradora
Lavadora
Microondas
Nevera
Mando a distancia
Almohada
Espejo
Escalera
Llave
Martillo
Globo
Guitarra
Tambor
Karaoke
Ajedrez
Futbolín
Portero
Árbitro
Selfi
Contraseña
Aeropuerto
Gasolinera
Autobús
Maleta
Biblioteca
Hospital
Circo
Payaso
Mago
Palomitas
Helado
Chicle
Plátano
Sandía
Cebolla
Limón
Aguacate`;

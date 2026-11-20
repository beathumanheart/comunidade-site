// Texts of the longer pages: "Conhecer o projeto", "O dia a dia", "Envolve-te".
// Adapted from the texts of the previous site. To change a text, edit it here
// in all three languages.
//
// Block types:  'p' (text or parts), 'h3', 'ul', 'ol', 'links', 'funding'.
// A "part" is either plain text or { href, text } for a link.
import { CONTACT_EMAIL, SOCIAL } from '../config.js';

const MAIL = { href: `mailto:${CONTACT_EMAIL}`, text: CONTACT_EMAIL };
const CES_INFO = 'https://drive.google.com/file/d/162-CiOwFgWuLY-XnRwBELcE4iJ23IKY-/view';
const CES_FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSeE6hdJy8A4_iaoHcsdwsDgaJ7tivKUcJ0ApDgr09WwSbiQwg/viewform';

export const PAGES = {
  // ---------------------------------------------------------------------
  conhecer: {
    pt: {
      title: 'Conhecer o projeto',
      intro: 'As perguntas que as famílias nos fazem mais vezes. Se a tua não estiver aqui, escreve-nos.',
      sections: [
        { id: 'como-aprendemos', title: 'Como aprendemos?', blocks: [
          { type: 'p', text: 'O projeto privilegia o contacto com a natureza no acompanhamento das crianças e segue como base a metodologia Forest School (Pedagogia da Floresta). Por ser frequentado por crianças de diferentes nacionalidades, o multiculturalismo e o multilinguismo são uma das suas mais-valias. O português é a língua central: une culturas e aprendizagens e, através dela, famílias de outros países e novas crianças integram-se no Alto Alentejo, uma região desertificada e com baixa taxa de natalidade.' },
          { type: 'p', text: 'Usamos materiais diretamente ligados ao estudo da natureza (fauna, flora, geologia…) e privilegiamos materiais recolhidos na natureza e biodegradáveis.' },
          { type: 'p', text: 'Para promover a autogestão, o empoderamento e a formação social e cívica das crianças, queremos criar uma Assembleia de crianças, pontual ou regular, que as envolva mais nas decisões sobre o projeto.' },
          { type: 'h3', text: 'Um acompanhamento consciente e respeitoso' },
          { type: 'p', text: 'Cuidado e respeito pelas crianças, para que elas próprias:' },
          { type: 'ul', items: [
            'descubram os seus próprios recursos e ferramentas, a atenção plena e o cuidado;',
            'recordem que são livres de escolher a vida que desejam e de se realizar;',
            'compreendam que o seu bem-estar e a sua felicidade são uma escolha própria e não dependem de circunstâncias externas;',
            'experimentem a vida a partir do amor, em coerência com o seu verdadeiro ser.',
          ] },
        ] },
        { id: 'pedagogia-da-floresta', title: 'O que é a Pedagogia da Floresta?', blocks: [
          { type: 'p', text: 'Seguindo os princípios da educação não formal e de um ensino baseado na observação das crianças e das suas dinâmicas — através do jogo livre e de atividades não dirigidas —, a metodologia central do projeto é a Pedagogia da Floresta. Surgiu nos anos 50, nos países escandinavos, com base na educação ao ar livre, e assenta em seis princípios:' },
          { type: 'ol', items: [
            'É um processo de longa duração, com sessões frequentes e regulares num contexto de natureza, bosque ou floresta — não uma visita esporádica.',
            'Acontece num bosque, floresta ou local arborizado, para promover uma relação entre a criança e o mundo natural.',
            'Procura o desenvolvimento holístico de todas as pessoas envolvidas, fomentando nas crianças e jovens resiliência, confiança, independência e criatividade.',
            'Oferece às crianças e jovens a oportunidade de assumir riscos com apoio, adequados ao ambiente e às suas competências e capacidades.',
            'É conduzida por profissionais qualificados, que atualizam e desenvolvem continuamente a sua prática.',
            'Usa um leque de processos de aprendizagem centrados na criança e na sua curiosidade.',
          ] },
        ] },
        { id: 'jogo-livre', title: 'Em que se baseia o jogo livre?', blocks: [
          { type: 'ul', items: [
            'É um jogo acompanhado por adultos atentos.',
            'A rotina alterna fases não estruturadas, em que as crianças têm mais autonomia e liberdade, com fases estruturadas quando o adulto o pede — por exemplo, ao comer ou ao ouvir uma história.',
            'Nas fases não estruturadas, as crianças escolhem com quem, onde e a quê se querem dedicar. Inventam os seus próprios jogos, com as suas próprias regras: é o seu interesse que as move. Aprendem com os materiais que a natureza oferece — paus, pedras, folhas, flores.',
            'O adulto garante o bem-estar físico e emocional das crianças, com toda a atenção, mas sem interromper quando estão imersas nas suas atividades; intervém apenas em caso de conflito ou de segurança.',
          ] },
        ] },
        { id: 'onde', title: 'Onde estamos?', blocks: [
          { type: 'h3', text: 'A Quinta das Avelãs' },
          { type: 'p', text: 'O projeto acontece na Quinta das Avelãs, cedida pela Câmara Municipal de Marvão à Cooperativa Descalças. Fica na Portagem, no coração do concelho de Marvão (distrito de Portalegre), e é um espaço de grande riqueza ambiental e ecológica.' },
          { type: 'p', text: 'A quinta tem cerca de 8 hectares, com grande variedade de flora e fauna autóctones: aveleiras, pinheiros, sobreiros, árvores de fruto e oliveiras, três fontes de água e um tanque para nadar no verão, vários abrigos, uma sala-cozinha, casas de banho e estacionamento. Em algumas épocas, o espaço é partilhado com rebanhos de ovelhas, que aproveitam a abundância de alimento e ajudam a manter o terreno.' },
          { type: 'p', text: 'É um espaço coletivo e autogerido, que se mantém graças ao trabalho voluntário e a donativos, aberto a atividades de educação, arte e ecologia. Aqui funcionam projetos educativos, a cantina social, a horta comunitária, um espaço de coworking e atividades regulares como espetáculos e oficinas.' },
          { type: 'h3', text: 'A Estação da Beirã' },
          { type: 'p', text: 'Parte das atividades acontece também na Estação da Beirã, em Marvão.' },
        ] },
        { id: 'chuva', title: 'E quando chove ou faz muito frio?', blocks: [
          { type: 'p', text: 'As atividades acontecem faça chuva ou faça sol, porque acreditamos que «não há mau tempo com um bom casaco». Na educação ao ar livre a roupa é essencial: as crianças precisam de estar vestidas de acordo com a estação.' },
          { type: 'ul', items: [
            'Dias de chuva: casaco e calças impermeáveis e botas de água.',
            'Dias frios: o método cebola — várias camadas de roupa, com gorro e luvas.',
            'Dias quentes: um chapéu que proteja do sol. A quinta tem muitas sombras, por isso a exposição direta ao sol é reduzida.',
          ] },
          { type: 'p', text: 'Há uma cabana, um tipi e vários espaços onde as crianças se podem abrigar quando é preciso, grandes zonas de sombra e água para se refrescarem.' },
        ] },
        { id: 'seguranca', title: 'As crianças estão seguras?', blocks: [
          { type: 'p', text: 'A segurança está sempre presente. Seguimos regras de segurança que adultos e crianças cumprem durante o tempo que passam no bosque.' },
          { type: 'p', text: 'Os adultos que acompanham as crianças levam sempre um estojo de primeiros socorros e têm formação específica. Temos também um seguro de acidentes pessoais que cobre crianças e adultos durante as atividades.' },
        ] },
        { id: 'escola', title: 'E a passagem para a escola?', blocks: [
          { type: 'p', text: 'A nossa forma de acompanhar ensina as crianças a confiar em si próprias, a ser autónomas e a respeitar a sua motivação para aprender. Isto prepara-as para qualquer tipo de escola.' },
        ] },
        { id: 'natureza', title: 'Porquê aprender na natureza?', blocks: [
          { type: 'ul', items: [
            'O corpo inteiro aprende: saltar, trepar e correr exercitam o corpo como um todo, e o desenvolvimento do movimento é a base de outras capacidades, como a linguagem.',
            'Os sentidos desenvolvem-se juntos: cheiros, sons e texturas chegam ao mesmo tempo, e o horizonte amplo desenvolve a visão periférica, que nos ajuda a situar-nos no espaço.',
            'A sala de aula é a natureza, com materiais ilimitados para explorar. As crianças constroem as suas próprias ideias sobre o mundo à sua volta.',
            'A fantasia e a criatividade despertam quando as crianças criam os seus próprios jogos e brinquedos — no bosque não há brinquedos fabricados.',
            'A natureza apoia pelo menos três dimensões ao mesmo tempo: a cognitiva (criatividade, concentração, linguagem), a social (responsabilidade e respeito) e a física.',
            'Ar livre, sol e movimento fortalecem o corpo e as defesas, e o sol é fonte de vitamina D.',
            'A natureza ensina que o tempo não é linear, mas feito de ciclos — dia e noite, estações, chuvas —, o que nos ajuda a relaxar, a confiar na vida e a aceitarmo-nos.',
            'Depois de dias de ar puro e exercício, o sono torna-se mais profundo e traz mais energia e lucidez para o dia seguinte.',
          ] },
        ] },
        { id: 'leituras', title: 'Para ler mais', blocks: [
          { type: 'p', text: 'Parte desta informação vem dos livros «Educar en Verde», de Heike Freire, e «Bosquescuela», de Philipp Bruchner, cuja leitura recomendamos para conhecer melhor a pedagogia verde. Baseia-se também no trabalho de Tamara Chubarovsky, que relaciona linguagem e movimento.' },
          { type: 'links', items: [
            { href: 'http://educarenverde.blogspot.com/', text: 'Heike Freire — Educar en Verde' },
            { href: 'http://bosquescuela.com/', text: 'Bosquescuela' },
            { href: 'http://www.tamarachubarovsky.com/', text: 'Tamara Chubarovsky' },
          ] },
        ] },
      ],
    },
    en: {
      title: 'Get to know us',
      intro: 'The questions families ask us most. If yours is not here, write to us.',
      sections: [
        { id: 'como-aprendemos', title: 'How do children learn here?', blocks: [
          { type: 'p', text: 'The project puts contact with nature at the heart of how we accompany children, building on the Forest School method. Children of many nationalities take part, so many cultures and languages are one of its strengths. Portuguese is the shared language: it brings cultures and learning together, and through it families from other countries and new children settle into the Alto Alentejo, a region with a shrinking population and a low birth rate.' },
          { type: 'p', text: 'We use learning materials directly linked to the study of nature (animals, plants, geology…) and prefer materials gathered in nature and biodegradable ones.' },
          { type: 'p', text: 'To support the children’s self-management, empowerment and social and civic growth, we want to create a Children’s Assembly, occasional or regular, so they take a bigger part in decisions about the project.' },
          { type: 'h3', text: 'Mindful, respectful accompaniment' },
          { type: 'p', text: 'Care and respect for the children, so that they themselves:' },
          { type: 'ul', items: [
            'discover their own resources and tools, awareness and care;',
            'remember that they are free to choose the life they want and to fulfil themselves;',
            'understand that their well-being and happiness are their own choice and do not depend on outside circumstances;',
            'experience life from love, true to who they really are.',
          ] },
        ] },
        { id: 'pedagogia-da-floresta', title: 'What is Forest School?', blocks: [
          { type: 'p', text: 'Following the principles of non-formal education and of teaching based on observing children and their dynamics — through free play and undirected activities — the core method of the project is Forest School. It began in the 1950s in Scandinavia, built on outdoor education, and rests on six principles:' },
          { type: 'ol', items: [
            'It is a long-term process of frequent, regular sessions in nature, woodland or forest — not a one-off visit.',
            'It takes place in a woodland, forest or wooded area, to grow a relationship between the child and the natural world.',
            'It aims at the holistic development of everyone involved, fostering resilience, confidence, independence and creativity in children and young people.',
            'It offers children and young people the chance to take supported risks, suited to the environment and to their skills and abilities.',
            'It is led by qualified practitioners who keep updating and developing their practice.',
            'It uses a range of learner-centred processes driven by the child’s curiosity.',
          ] },
        ] },
        { id: 'jogo-livre', title: 'What is free play based on?', blocks: [
          { type: 'ul', items: [
            'Play accompanied by attentive adults.',
            'A routine that alternates unstructured phases, when children have more autonomy and freedom, with structured phases when the adult asks for them — for example while eating or listening to a story.',
            'In the unstructured phases, children choose who to play with, where and what to do. They invent their own games with their own rules: their own interest moves them. They learn with what nature offers — sticks, stones, leaves, flowers.',
            'The adult looks after the children’s physical and emotional well-being, fully attentive but without interrupting when they are absorbed in play, stepping in only for conflict or safety.',
          ] },
        ] },
        { id: 'onde', title: 'Where are we?', blocks: [
          { type: 'h3', text: 'Quinta das Avelãs' },
          { type: 'p', text: 'The project takes place at Quinta das Avelãs, lent by the Marvão municipality to the Descalças cooperative. It lies in Portagem, at the heart of the Marvão municipality (Portalegre district), and is a place of great environmental and ecological richness.' },
          { type: 'p', text: 'The farm covers about 8 hectares with a wide variety of native plants and animals: hazel trees, pines, cork oaks, fruit and olive trees, three springs and a pond for swimming in summer, several shelters, a kitchen-room, toilets and parking. At some times of year the land is shared with flocks of sheep, which enjoy the plentiful grazing and help keep the land in shape.' },
          { type: 'p', text: 'It is a shared, self-managed place, kept going by volunteer work and donations, open to activities in education, art and ecology. Educational projects, the social canteen, the community garden, a co-working space and regular events such as shows and workshops happen here.' },
          { type: 'h3', text: 'Estação da Beirã' },
          { type: 'p', text: 'Some activities also take place at Estação da Beirã, in Marvão.' },
        ] },
        { id: 'chuva', title: 'What happens when it rains or is very cold?', blocks: [
          { type: 'p', text: 'Activities go ahead rain or shine, because we believe “there is no bad weather with a good coat”. In outdoor education clothing is essential: children need to be dressed for the season.' },
          { type: 'ul', items: [
            'Rainy days: waterproof jacket and trousers, and wellies.',
            'Cold days: the onion method — several layers, with hat and gloves.',
            'Hot days: a sun hat. The farm has plenty of shade, so direct sun is limited.',
          ] },
          { type: 'p', text: 'There is a cabin, a tipi and several places where children can shelter when needed, large shaded areas and water to cool off.' },
        ] },
        { id: 'seguranca', title: 'Are the children safe?', blocks: [
          { type: 'p', text: 'Safety is always on our minds. We follow safety rules that adults and children keep during their time in the woods.' },
          { type: 'p', text: 'The adults with the children always carry a first-aid kit and have specific training. We also have personal accident insurance covering children and adults during activities.' },
        ] },
        { id: 'escola', title: 'And moving on to school?', blocks: [
          { type: 'p', text: 'Our way of accompanying children teaches them to trust themselves, to be independent and to respect their own motivation to learn. That prepares them for any kind of school.' },
        ] },
        { id: 'natureza', title: 'Why learn in nature?', blocks: [
          { type: 'ul', items: [
            'The whole body learns: jumping, climbing and running work the body as a whole, and movement is the base for other abilities, such as language.',
            'The senses grow together: smells, sounds and textures arrive at once, and the wide horizon develops peripheral vision, which helps us find our place in space.',
            'Nature is the classroom, with endless materials to explore. Children form their own ideas about the world around them.',
            'Imagination and creativity wake up when children make their own games and toys — there are no shop-bought toys in the woods.',
            'Nature supports at least three sides of growing up at once: thinking (creativity, focus, language), social life (responsibility and respect) and the body.',
            'Fresh air, sunshine and movement strengthen the body and its defences, and the sun is a source of vitamin D.',
            'Nature teaches that time is not a straight line but made of cycles — day and night, seasons, rains — which helps us relax, trust life and accept ourselves.',
            'After days of fresh air and exercise, sleep gets deeper and brings more energy and clarity for the next day.',
          ] },
        ] },
        { id: 'leituras', title: 'Further reading', blocks: [
          { type: 'p', text: 'Some of this comes from the books “Educar en Verde” by Heike Freire and “Bosquescuela” by Philipp Bruchner, which we recommend to understand green pedagogy better. It also draws on the work of Tamara Chubarovsky, who connects language and movement.' },
          { type: 'links', items: [
            { href: 'http://educarenverde.blogspot.com/', text: 'Heike Freire — Educar en Verde' },
            { href: 'http://bosquescuela.com/', text: 'Bosquescuela' },
            { href: 'http://www.tamarachubarovsky.com/', text: 'Tamara Chubarovsky' },
          ] },
        ] },
      ],
    },
    es: {
      title: 'Conócenos',
      intro: 'Las preguntas que más nos hacen las familias. Si la tuya no está aquí, escríbenos.',
      sections: [
        { id: 'como-aprendemos', title: '¿Cómo aprendemos?', blocks: [
          { type: 'p', text: 'El proyecto da prioridad al contacto con la naturaleza en el acompañamiento de los niños y niñas y se basa en la metodología Forest School (Pedagogía del Bosque). Como participan niños de distintas nacionalidades, la multiculturalidad y el multilingüismo son uno de sus puntos fuertes. El portugués es la lengua central: une culturas y aprendizajes y, a través de ella, familias de otros países y nuevos niños se integran en el Alto Alentejo, una región despoblada y con baja natalidad.' },
          { type: 'p', text: 'Usamos materiales directamente ligados al estudio de la naturaleza (fauna, flora, geología…) y preferimos materiales recogidos en la naturaleza y biodegradables.' },
          { type: 'p', text: 'Para fomentar la autogestión, el empoderamiento y la formación social y cívica de los niños, queremos crear una Asamblea de niños, puntual o regular, que los implique más en las decisiones sobre el proyecto.' },
          { type: 'h3', text: 'Un acompañamiento consciente y respetuoso' },
          { type: 'p', text: 'Cuidado y respeto por los niños y niñas, para que ellos mismos:' },
          { type: 'ul', items: [
            'descubran sus propios recursos y herramientas, la atención plena y el cuidado;',
            'recuerden que son libres de elegir la vida que desean y de realizarse;',
            'comprendan que su bienestar y su felicidad son una elección propia y no dependen de circunstancias externas;',
            'vivan la vida desde el amor, en coherencia con su verdadero ser.',
          ] },
        ] },
        { id: 'pedagogia-da-floresta', title: '¿Qué es la Pedagogía del Bosque?', blocks: [
          { type: 'p', text: 'Siguiendo los principios de la educación no formal y de una enseñanza basada en la observación de los niños y sus dinámicas —a través del juego libre y de actividades no dirigidas—, la metodología central del proyecto es la Pedagogía del Bosque. Nació en los años 50 en los países escandinavos, basada en la educación al aire libre, y se apoya en seis principios:' },
          { type: 'ol', items: [
            'Es un proceso de larga duración, con sesiones frecuentes y regulares en la naturaleza, el bosque o el monte, no una visita esporádica.',
            'Tiene lugar en un bosque o zona arbolada, para cultivar una relación entre el niño y el mundo natural.',
            'Busca el desarrollo integral de todas las personas implicadas, fomentando en niños y jóvenes resiliencia, confianza, independencia y creatividad.',
            'Ofrece a niños y jóvenes la oportunidad de asumir riesgos con apoyo, adecuados al entorno y a sus capacidades.',
            'La guían profesionales cualificados que actualizan y desarrollan continuamente su práctica.',
            'Utiliza procesos de aprendizaje centrados en el niño y en su curiosidad.',
          ] },
        ] },
        { id: 'jogo-livre', title: '¿En qué se basa el juego libre?', blocks: [
          { type: 'ul', items: [
            'Es un juego acompañado por adultos atentos.',
            'La rutina alterna fases no estructuradas, en las que los niños tienen más autonomía y libertad, con fases estructuradas cuando el adulto lo pide, por ejemplo al comer o al escuchar un cuento.',
            'En las fases no estructuradas, los niños eligen con quién, dónde y a qué jugar. Inventan sus propios juegos, con sus propias reglas: los mueve su propio interés. Aprenden con lo que ofrece la naturaleza: palos, piedras, hojas, flores.',
            'El adulto cuida el bienestar físico y emocional de los niños, con toda la atención pero sin interrumpir cuando están inmersos en su actividad; interviene solo en caso de conflicto o de seguridad.',
          ] },
        ] },
        { id: 'onde', title: '¿Dónde estamos?', blocks: [
          { type: 'h3', text: 'La Quinta das Avelãs' },
          { type: 'p', text: 'El proyecto tiene lugar en la Quinta das Avelãs, cedida por el Ayuntamiento de Marvão a la Cooperativa Descalças. Está en Portagem, en el corazón del municipio de Marvão (distrito de Portalegre), y es un espacio de gran riqueza ambiental y ecológica.' },
          { type: 'p', text: 'La finca tiene unas 8 hectáreas con gran variedad de flora y fauna autóctonas: avellanos, pinos, alcornoques, frutales y olivos, tres fuentes y un estanque para bañarse en verano, varios refugios, una sala-cocina, baños y aparcamiento. En algunas épocas el espacio se comparte con rebaños de ovejas, que aprovechan la abundancia de pasto y ayudan a mantener el terreno.' },
          { type: 'p', text: 'Es un espacio colectivo y autogestionado, que se mantiene gracias al trabajo voluntario y a donaciones, abierto a actividades de educación, arte y ecología. Aquí funcionan proyectos educativos, el comedor social, el huerto comunitario, un espacio de coworking y actividades regulares como espectáculos y talleres.' },
          { type: 'h3', text: 'La Estação da Beirã' },
          { type: 'p', text: 'Parte de las actividades tiene lugar también en la Estação da Beirã, en Marvão.' },
        ] },
        { id: 'chuva', title: '¿Y cuando llueve o hace mucho frío?', blocks: [
          { type: 'p', text: 'Las actividades se hacen llueva o haga sol, porque creemos que «no hay mal tiempo con un buen abrigo». En la educación al aire libre la ropa es esencial: los niños tienen que ir vestidos según la estación.' },
          { type: 'ul', items: [
            'Días de lluvia: chaqueta y pantalón impermeables y botas de agua.',
            'Días fríos: el método cebolla, varias capas de ropa, con gorro y guantes.',
            'Días de calor: un sombrero que proteja del sol. La finca tiene mucha sombra, así que la exposición directa al sol es reducida.',
          ] },
          { type: 'p', text: 'Hay una cabaña, un tipi y varios espacios donde los niños pueden refugiarse cuando hace falta, grandes zonas de sombra y agua para refrescarse.' },
        ] },
        { id: 'seguranca', title: '¿Están seguros los niños?', blocks: [
          { type: 'p', text: 'La seguridad está siempre presente. Seguimos normas de seguridad que adultos y niños cumplen durante el tiempo que pasan en el bosque.' },
          { type: 'p', text: 'Los adultos que acompañan a los niños llevan siempre un botiquín de primeros auxilios y tienen formación específica. También tenemos un seguro de accidentes personales que cubre a niños y adultos durante las actividades.' },
        ] },
        { id: 'escola', title: '¿Y el paso a la escuela?', blocks: [
          { type: 'p', text: 'Nuestra forma de acompañar enseña a los niños a confiar en sí mismos, a ser autónomos y a respetar su motivación para aprender. Eso los prepara para cualquier tipo de escuela.' },
        ] },
        { id: 'natureza', title: '¿Por qué aprender en la naturaleza?', blocks: [
          { type: 'ul', items: [
            'Aprende todo el cuerpo: saltar, trepar y correr ejercitan el cuerpo entero, y el movimiento es la base de otras capacidades, como el lenguaje.',
            'Los sentidos se desarrollan juntos: olores, sonidos y texturas llegan a la vez, y el horizonte amplio desarrolla la visión periférica, que nos ayuda a situarnos en el espacio.',
            'El aula es la naturaleza, con materiales ilimitados para explorar. Los niños construyen sus propias ideas sobre el mundo que los rodea.',
            'La fantasía y la creatividad despiertan cuando los niños crean sus propios juegos y juguetes: en el bosque no hay juguetes fabricados.',
            'La naturaleza apoya al menos tres dimensiones a la vez: la cognitiva (creatividad, concentración, lenguaje), la social (responsabilidad y respeto) y la física.',
            'El aire libre, el sol y el movimiento fortalecen el cuerpo y las defensas, y el sol es fuente de vitamina D.',
            'La naturaleza enseña que el tiempo no es lineal sino hecho de ciclos —día y noche, estaciones, lluvias—, lo que nos ayuda a relajarnos, confiar en la vida y aceptarnos.',
            'Tras días de aire puro y ejercicio, el sueño es más profundo y trae más energía y lucidez para el día siguiente.',
          ] },
        ] },
        { id: 'leituras', title: 'Para leer más', blocks: [
          { type: 'p', text: 'Parte de esta información procede de los libros «Educar en Verde», de Heike Freire, y «Bosquescuela», de Philipp Bruchner, que recomendamos para conocer mejor la pedagogía verde. También se basa en el trabajo de Tamara Chubarovsky, que relaciona lenguaje y movimiento.' },
          { type: 'links', items: [
            { href: 'http://educarenverde.blogspot.com/', text: 'Heike Freire — Educar en Verde' },
            { href: 'http://bosquescuela.com/', text: 'Bosquescuela' },
            { href: 'http://www.tamarachubarovsky.com/', text: 'Tamara Chubarovsky' },
          ] },
        ] },
      ],
    },
  },

  // ---------------------------------------------------------------------
  'dia-a-dia': {
    pt: {
      title: 'O dia a dia',
      intro: 'Olhamos para cada criança e para o lugar de forma individual. Cuidamos da integração de cada criança com amor, em colaboração e comunicação regular com a família.',
      sections: [
        { id: 'aprender', title: 'Como se aprende aqui', blocks: [
          { type: 'p', text: 'As crianças adquirem conhecimento sobretudo através do jogo espontâneo e de um acompanhamento emocional respeitoso, em que a natureza é a professora — uma natureza que amamos e respeitamos. Os adultos observam e apoiam o trabalho com as emoções ao mesmo tempo que o desenvolvimento cognitivo e social.' },
          { type: 'p', text: 'Privilegiamos a livre circulação, com limites claros, a gestão dos riscos e a autonomia da criança. Queremos que se sintam parte do meio natural, que desenvolvam o sentido crítico e que a sua curiosidade inata seja apoiada. Para aprender responsabilidade, autoestima, resiliência e consciência de si e dos outros, usamos vários momentos do dia:' },
          { type: 'ul', items: [
            'Fazemos fogueiras para nos aquecermos ou prepararmos uma bebida quente. Isto aproxima-nos da natureza, ensina a avaliar os riscos do fogo e a respeitá-la.',
            'Fazemos caminhadas, que unem o grupo (avançamos juntos), desenvolvem o corpo e a adaptação a diferentes terrenos, e trazem riscos controlados, entreajuda e cooperação.',
            'Ao longo do dia fazemos jogos cooperativos, canções, rodas e contos que criam a coesão do grupo.',
            'Usamos todos os recursos que a natureza oferece, incluindo as suas matérias-primas (tintas naturais, por exemplo), ao serviço das necessidades pedagógicas, lúdicas, sensoriais e motoras das crianças.',
          ] },
        ] },
        { id: 'rotina', title: 'A rotina', blocks: [
          { type: 'p', text: 'Do dia fazem parte momentos como:' },
          { type: 'ol', items: ['Canção de boas-vindas e círculo da palavra', 'Passeio pela quinta', 'Jogo livre', 'Conto', 'Atividade guiada'] },
          { type: 'p', parts: ['Seguimos o calendário escolar do Agrupamento de Escolas de Marvão, adaptado às nossas necessidades. Para saber os dias e horários atuais, escreve para ', MAIL, '.'] },
        ] },
        { id: 'quem', title: 'Quem acompanha', blocks: [
          { type: 'p', text: 'As crianças estão sempre acompanhadas por adultos que participaram em várias formações em educação na natureza, primeiros socorros e comunicação não-violenta, entre outras. O projeto conta também com pessoas da comunidade, voluntariado regular e a participação ativa das famílias.' },
        ] },
        { id: 'abrigos', title: 'Abrigos e outros espaços', blocks: [
          { type: 'p', text: 'No espaço natural há vários abrigos: uma cabana de madeira, um tipi que serve de abrigo em dias de chuva e frio, onde podemos fazer uma fogueira, e um toldo e cordas para abrigos pontuais, fáceis de montar e desmontar. Aqui, os abrigos não são só refúgio físico: são também lugar de aconchego, de segurança e de proteção dos afetos.' },
          { type: 'p', text: 'Há ainda casas de banho secas feitas em madeira e vários lugares de brincadeira, como os baloiços, a caixa de areia e um tanque com água da fonte, onde as crianças se refrescam nos dias quentes.' },
        ] },
      ],
    },
    en: {
      title: 'A day with us',
      intro: 'We look at each child and at the place as unique. We take care of each child’s settling in with love, working with the family and keeping in regular touch.',
      sections: [
        { id: 'aprender', title: 'How learning happens', blocks: [
          { type: 'p', text: 'Children learn mostly through spontaneous play and respectful emotional support, with nature as the teacher — a nature we love and respect. The adults observe and support emotional growth alongside cognitive and social development.' },
          { type: 'p', text: 'We favour free movement with clear limits, managing risk and the child’s independence. We want children to feel part of the natural world, to develop critical thinking and to have their natural curiosity supported. To learn responsibility, self-esteem, resilience and awareness of themselves and others, we use many moments of the day:' },
          { type: 'ul', items: [
            'We make fires to warm up or prepare a hot drink. This brings us closer to nature and teaches how to judge the risks of fire and to respect nature.',
            'We go on walks that bring the group together (we move on together), build the body and adapt it to different ground, and bring controlled risks, mutual help and cooperation.',
            'During the day we play cooperative games and share songs, circles and stories that bring the group together.',
            'We use everything nature offers, including its raw materials (natural paints, for example), for the children’s learning, play, sensory and motor needs.',
          ] },
        ] },
        { id: 'rotina', title: 'The routine', blocks: [
          { type: 'p', text: 'The day includes moments such as:' },
          { type: 'ol', items: ['Welcome song and talking circle', 'A walk around the farm', 'Free play', 'A story', 'A guided activity'] },
          { type: 'p', parts: ['We follow the school calendar of the Marvão school cluster, adapted to our needs. For current days and times, write to ', MAIL, '.'] },
        ] },
        { id: 'quem', title: 'Who is with the children', blocks: [
          { type: 'p', text: 'Children are always with adults who have taken part in training in nature education, first aid and non-violent communication, among others. The project also relies on people from the community, regular volunteers and the active participation of families.' },
        ] },
        { id: 'abrigos', title: 'Shelters and other spaces', blocks: [
          { type: 'p', text: 'There are several shelters outdoors: a wooden cabin, a tipi for rainy and cold days where we can light a fire, and a tarp with ropes for quick shelters that go up and come down easily. Here shelters are not only physical refuge: they are also places of comfort, safety and care.' },
          { type: 'p', text: 'There are also wooden dry toilets and several play spots, such as the swings, the sandpit and a pond with spring water where children cool off on hot days.' },
        ] },
      ],
    },
    es: {
      title: 'El día a día',
      intro: 'Miramos a cada niño y al lugar de forma individual. Cuidamos la integración de cada niño con amor, en colaboración y comunicación regular con la familia.',
      sections: [
        { id: 'aprender', title: 'Cómo se aprende aquí', blocks: [
          { type: 'p', text: 'Los niños aprenden sobre todo a través del juego espontáneo y de un acompañamiento emocional respetuoso, en el que la naturaleza es la maestra, una naturaleza que amamos y respetamos. Los adultos observan y apoyan el trabajo con las emociones a la vez que el desarrollo cognitivo y social.' },
          { type: 'p', text: 'Damos prioridad a la libre circulación, con límites claros, la gestión de riesgos y la autonomía del niño. Queremos que se sientan parte del medio natural, que desarrollen el sentido crítico y que se apoye su curiosidad innata. Para aprender responsabilidad, autoestima, resiliencia y conciencia de sí y de los demás, usamos varios momentos del día:' },
          { type: 'ul', items: [
            'Hacemos hogueras para calentarnos o preparar una bebida caliente. Esto nos acerca a la naturaleza y enseña a valorar los riesgos del fuego y a respetarla.',
            'Hacemos caminatas que unen al grupo (avanzamos juntos), desarrollan el cuerpo y su adaptación a distintos terrenos, y traen riesgos controlados, ayuda mutua y cooperación.',
            'A lo largo del día hacemos juegos cooperativos, canciones, corros y cuentos que crean cohesión de grupo.',
            'Aprovechamos todos los recursos que ofrece la naturaleza, incluidas sus materias primas (pinturas naturales, por ejemplo), al servicio de las necesidades pedagógicas, lúdicas, sensoriales y motoras de los niños.',
          ] },
        ] },
        { id: 'rotina', title: 'La rutina', blocks: [
          { type: 'p', text: 'El día incluye momentos como:' },
          { type: 'ol', items: ['Canción de bienvenida y círculo de la palabra', 'Paseo por la finca', 'Juego libre', 'Cuento', 'Actividad guiada'] },
          { type: 'p', parts: ['Seguimos el calendario escolar de la agrupación de escuelas de Marvão, adaptado a nuestras necesidades. Para saber los días y horarios actuales, escribe a ', MAIL, '.'] },
        ] },
        { id: 'quem', title: 'Quién acompaña', blocks: [
          { type: 'p', text: 'Los niños están siempre acompañados por adultos que han participado en formaciones de educación en la naturaleza, primeros auxilios y comunicación no violenta, entre otras. El proyecto cuenta también con personas de la comunidad, voluntariado regular y la participación activa de las familias.' },
        ] },
        { id: 'abrigos', title: 'Refugios y otros espacios', blocks: [
          { type: 'p', text: 'En el espacio natural hay varios refugios: una cabaña de madera, un tipi para los días de lluvia y frío donde podemos hacer fuego, y una lona con cuerdas para refugios puntuales, fáciles de montar y desmontar. Aquí los refugios no son solo un abrigo físico: también son lugar de calidez, seguridad y cuidado.' },
          { type: 'p', text: 'Hay además baños secos de madera y varios lugares de juego, como los columpios, el arenero y un estanque con agua de la fuente donde los niños se refrescan en los días de calor.' },
        ] },
      ],
    },
  },

  // ---------------------------------------------------------------------
  'envolve-te': {
    pt: {
      title: 'Envolve-te',
      intro: 'O projeto vive do tempo, do saber e do apoio de muitas pessoas. Em maior ou menor medida, também nós somos voluntárias e voluntários — e precisamos de mais ajuda.',
      sections: [
        { id: 'apoiar', title: 'Como podes ajudar', blocks: [
          { type: 'ul', items: [
            'Fazendo-te voluntária ou voluntário.',
            'Com um donativo de bens materiais ou em dinheiro.',
            'Divulgando o projeto.',
          ] },
          { type: 'p', parts: ['Para qualquer uma destas formas, escreve para ', MAIL, '.'] },
        ] },
        { id: 'voluntariado', title: 'Ser voluntária ou voluntário é…', blocks: [
          { type: 'p', text: 'Fazer parte de um projeto educativo inovador, onde a criança está no centro das suas aprendizagens e o adulto é um acompanhante — alguém que apoia e potencia esse processo. Cada pessoa traz os seus conhecimentos e ferramentas, a partir das suas experiências pessoais e profissionais. É um projeto feito pela e para a comunidade.' },
          { type: 'p', text: 'Ao seres voluntária ou voluntário, contribuis para o crescimento do projeto e das crianças que nele participam — e das que estão para vir. Acreditamos que, ao apoiar cada criança no seu desenvolvimento, contribuímos para o desenvolvimento de toda a comunidade, para o cuidado do planeta e para a mudança que queremos ver no mundo.' },
          { type: 'p', parts: ['Todos os meses organizamos ajudadas: momentos de trabalho na quinta, mas também de convívio e de troca de saberes. Vir a uma ajudada é uma forma de aproveitar o que temos para oferecer à comunidade e de nos apoiar. As próximas datas estão na ', { href: 'agenda.html', text: 'Agenda' }, ' e no ', { href: SOCIAL.facebook, text: 'Facebook' }, '.'] },
        ] },
        { id: 'areas', title: 'Áreas do voluntariado', blocks: [
          { type: 'h3', text: 'Atividades artísticas e desportivas' },
          { type: 'p', text: 'Tens vontade de dinamizar atividades com as crianças, de forma pontual ou regular? Fala com a equipa pedagógica — também aceitamos propostas. Procuramos sobretudo propostas para a tarde.' },
          { type: 'h3', text: 'Cozinha' },
          { type: 'p', text: 'A cantina social ética prepara refeições saudáveis para as crianças. A tua ajuda é preciosa e bem-vinda, sobretudo entre a manhã e o início da tarde.' },
          { type: 'h3', text: 'Cuidar do bosque' },
          { type: 'p', text: 'Num projeto no bosque há sempre manutenção a fazer nas zonas onde decorrem as atividades. Conforme a época, há ainda a apanha de frutos, plantas e outros alimentos na Quinta das Avelãs.' },
          { type: 'h3', text: 'Outra ideia?' },
          { type: 'p', parts: ['Tens uma proposta que não encaixa aqui? Escreve para ', MAIL, ' e tentaremos torná-la possível.'] },
        ] },
        { id: 'ces', title: 'Corpo Europeu de Solidariedade, com a Descalças', blocks: [
          { type: 'p', text: 'A Cooperativa Descalças foi fundada em 2006 por cinco mulheres artistas e empreendedoras sociais que apostam nas artes — sobretudo teatro, música e humor — como ferramenta de transformação social. Instalou-se na Quinta das Avelãs em 2020 e, desde então, a quinta tem acolhido diversos projetos e atividades, com os membros da cooperativa e a comunidade local.' },
          { type: 'p', text: 'Hoje apoiamos tanto os mais novos, com oportunidades de aprendizagem na natureza, como os mais velhos, combatendo o isolamento social. Os projetos na Quinta das Avelãs dividem-se em três áreas: Educação na Natureza, Permacultura, e Artes Criativas e Cultura. As pessoas voluntárias participam em atividades pedagógicas e em projetos parceiros (Maria d’Alegria, Férias na Quinta, Cantina Social, entre outros), desenvolvendo os seus interesses em educação na natureza, regeneração da natureza, sustentabilidade, alimentação e cultura.' },
          { type: 'p', text: 'Se tens entre 18 e 30 anos, nunca participaste num CES/SVE e queres aprender, refletir e viver um intercâmbio intercultural e intergeracional, este programa pode ser para ti.' },
          { type: 'links', items: [
            { href: CES_INFO, text: 'Informação sobre o programa (Google Drive)' },
            { href: CES_FORM, text: 'Formulário de candidatura' },
          ] },
          { type: 'funding', key: 'ces' },
        ] },
      ],
    },
    en: {
      title: 'Get involved',
      intro: 'The project lives on the time, knowledge and support of many people. To a greater or lesser degree we are all volunteers too — and we need more help.',
      sections: [
        { id: 'apoiar', title: 'How you can help', blocks: [
          { type: 'ul', items: ['By volunteering.', 'With a donation of materials or money.', 'By spreading the word about the project.'] },
          { type: 'p', parts: ['For any of these, write to ', MAIL, '.'] },
        ] },
        { id: 'voluntariado', title: 'Volunteering means…', blocks: [
          { type: 'p', text: 'Being part of an innovative educational project where children are at the centre of their own learning and the adult is a companion — someone who supports and strengthens that process. Everyone brings their own knowledge and tools from their personal and working life. It is a project made by and for the community.' },
          { type: 'p', text: 'As a volunteer you help the project grow, and the children in it — and those still to come. We believe that by supporting each child’s growth we support the whole community, care for the planet and help bring the change we want to see in the world.' },
          { type: 'p', parts: ['Every month we hold work days: time to work on the farm, but also to meet and share skills. Joining one is a way to enjoy what we offer the community and to support us. Upcoming dates are in the ', { href: 'agenda.html', text: 'Agenda' }, ' and on ', { href: SOCIAL.facebook, text: 'Facebook' }, '.'] },
        ] },
        { id: 'areas', title: 'Ways to volunteer', blocks: [
          { type: 'h3', text: 'Arts and sports' },
          { type: 'p', text: 'Would you like to lead activities with the children, once or regularly? Talk to the team — proposals are welcome. We mostly look for afternoon activities.' },
          { type: 'h3', text: 'Kitchen' },
          { type: 'p', text: 'The ethical social canteen prepares healthy meals for the children. Your help is precious and welcome, mostly from morning to early afternoon.' },
          { type: 'h3', text: 'Caring for the woods' },
          { type: 'p', text: 'A project in the woods always needs some upkeep where activities take place. Depending on the season, there is also fruit, plants and other food to gather at Quinta das Avelãs.' },
          { type: 'h3', text: 'Another idea?' },
          { type: 'p', parts: ['Have a proposal that doesn’t fit here? Write to ', MAIL, ' and we will try to make it happen.'] },
        ] },
        { id: 'ces', title: 'European Solidarity Corps, with Descalças', blocks: [
          { type: 'p', text: 'The Descalças cooperative was founded in 2006 by five women artists and social entrepreneurs who use the arts — especially theatre, music and humour — as a tool for social change. It settled at Quinta das Avelãs in 2020, and since then the farm has hosted many projects and activities with cooperative members and the local community.' },
          { type: 'p', text: 'Today we support both the youngest, with learning opportunities in nature, and older people, by fighting social isolation. Projects at Quinta das Avelãs fall into three areas: Nature Education, Permaculture, and Creative Arts and Culture. Volunteers take part in educational activities and partner projects (Maria d’Alegria, Férias na Quinta, the social canteen and others), developing their interests in nature education, nature regeneration, sustainability, food and culture.' },
          { type: 'p', text: 'If you are 18 to 30, have never taken part in ESC/EVS, and want to learn, reflect and take part in an intercultural and intergenerational exchange, this programme may be for you.' },
          { type: 'links', items: [
            { href: CES_INFO, text: 'About the programme (Google Drive)' },
            { href: CES_FORM, text: 'Application form' },
          ] },
          { type: 'funding', key: 'ces' },
        ] },
      ],
    },
    es: {
      title: 'Participa',
      intro: 'El proyecto vive del tiempo, el saber y el apoyo de muchas personas. En mayor o menor medida, también nosotros somos voluntarios, y necesitamos más ayuda.',
      sections: [
        { id: 'apoiar', title: 'Cómo puedes ayudar', blocks: [
          { type: 'ul', items: ['Haciéndote voluntaria o voluntario.', 'Con una donación de materiales o de dinero.', 'Dando a conocer el proyecto.'] },
          { type: 'p', parts: ['Para cualquiera de estas formas, escribe a ', MAIL, '.'] },
        ] },
        { id: 'voluntariado', title: 'Ser voluntaria o voluntario es…', blocks: [
          { type: 'p', text: 'Formar parte de un proyecto educativo innovador, donde el niño está en el centro de su aprendizaje y el adulto es un acompañante, alguien que apoya y potencia ese proceso. Cada persona aporta sus conocimientos y herramientas desde su experiencia personal y profesional. Es un proyecto hecho por y para la comunidad.' },
          { type: 'p', text: 'Como voluntario contribuyes al crecimiento del proyecto y de los niños que participan en él, y de los que están por venir. Creemos que al apoyar el desarrollo de cada niño contribuimos al de toda la comunidad, al cuidado del planeta y al cambio que queremos ver en el mundo.' },
          { type: 'p', parts: ['Cada mes organizamos jornadas de ayuda: momentos de trabajo en la finca, pero también de convivencia e intercambio de saberes. Venir a una es una forma de disfrutar de lo que ofrecemos a la comunidad y de apoyarnos. Las próximas fechas están en la ', { href: 'agenda.html', text: 'Agenda' }, ' y en ', { href: SOCIAL.facebook, text: 'Facebook' }, '.'] },
        ] },
        { id: 'areas', title: 'Áreas de voluntariado', blocks: [
          { type: 'h3', text: 'Actividades artísticas y deportivas' },
          { type: 'p', text: '¿Te apetece dinamizar actividades con los niños, de forma puntual o regular? Habla con el equipo; también aceptamos propuestas. Buscamos sobre todo propuestas para la tarde.' },
          { type: 'h3', text: 'Cocina' },
          { type: 'p', text: 'El comedor social ético prepara comidas sanas para los niños. Tu ayuda es valiosa y bienvenida, sobre todo entre la mañana y el principio de la tarde.' },
          { type: 'h3', text: 'Cuidar el bosque' },
          { type: 'p', text: 'Un proyecto en el bosque siempre necesita mantenimiento en las zonas donde se hacen las actividades. Según la época, también hay que recoger frutos, plantas y otros alimentos en la Quinta das Avelãs.' },
          { type: 'h3', text: '¿Otra idea?' },
          { type: 'p', parts: ['¿Tienes una propuesta que no encaja aquí? Escribe a ', MAIL, ' e intentaremos hacerla posible.'] },
        ] },
        { id: 'ces', title: 'Cuerpo Europeo de Solidaridad, con Descalças', blocks: [
          { type: 'p', text: 'La Cooperativa Descalças fue fundada en 2006 por cinco mujeres artistas y emprendedoras sociales que apuestan por las artes —sobre todo teatro, música y humor— como herramienta de transformación social. Se instaló en la Quinta das Avelãs en 2020 y desde entonces la finca ha acogido muchos proyectos y actividades con los miembros de la cooperativa y la comunidad local.' },
          { type: 'p', text: 'Hoy apoyamos tanto a los más jóvenes, con oportunidades de aprendizaje en la naturaleza, como a los mayores, combatiendo el aislamiento social. Los proyectos de la Quinta das Avelãs se dividen en tres áreas: Educación en la Naturaleza, Permacultura, y Artes Creativas y Cultura. Las personas voluntarias participan en actividades pedagógicas y en proyectos asociados (Maria d’Alegria, Férias na Quinta, el comedor social, entre otros), desarrollando sus intereses en educación en la naturaleza, regeneración, sostenibilidad, alimentación y cultura.' },
          { type: 'p', text: 'Si tienes entre 18 y 30 años, nunca has participado en un CES/SVE y quieres aprender, reflexionar y vivir un intercambio intercultural e intergeneracional, este programa puede ser para ti.' },
          { type: 'links', items: [
            { href: CES_INFO, text: 'Información sobre el programa (Google Drive)' },
            { href: CES_FORM, text: 'Formulario de solicitud' },
          ] },
          { type: 'funding', key: 'ces' },
        ] },
      ],
    },
  },
};

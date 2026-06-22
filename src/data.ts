import { ChromatinStage } from "./types";

export const chromatinStages: ChromatinStage[] = [
  {
    id: 0,
    title: "1. DNA em Dupla Hélice (Puro)",
    nmValue: "TAMANHO: 2 nm",
    diameterNum: 2,
    compactionRatio: "Sem enrolar (1:1)",
    description: "É a molécula de DNA do jeito básico que a gente estuda no ensino médio. Duas fitas que se completam (com as bases A-T e C-G) em forma de hélice. Aqui ela tá totalmente solta e as enzimas da célula conseguem ler as informações fácil.",
    technicalDetails: {
      keyProteins: ["Nenhuma aqui", "Enzimas topoisomerases (só pra não dar nó)"],
      epigeneticNotes: "Fácil de ler. O DNA tá 'limpo' e aberto para transcrição.",
      biologicalState: "Eucromatina (Estado Ativo)",
      compactionFactor: 1,
      funFact: "Se a gente pegasse o DNA de UMA única célula e esticasse tudo, daria uns 2 metros! O professor disse que isso cai com certeza na prova."
    },
    svgId: "dna"
  },
  {
    id: 1,
    title: "2. Nucleossomos (O Colar de Contas)",
    nmValue: "TAMANHO: 11 nm",
    diameterNum: 11,
    compactionRatio: "Enrolado ~6 vezes",
    description: "Aqui começa o primeiro nível de empacotamento. O DNA (que tem carga negativa) se enrola em volta de umas proteínas redondinhas chamadas histonas (que têm carga positiva). Fica parecendo um colar de pérolas, e os cientistas chamam esse espaço entre as bolinhas de DNA Linker.",
    technicalDetails: {
      keyProteins: ["Histonas Core (H2A, H2B, H3, H4)"],
      epigeneticNotes: "As caudas das histonas ficam pra fora e mudam se o DNA vai abrir ou fechar.",
      biologicalState: "Ainda meio aberto (Dá pra ler algumas coisas)",
      compactionFactor: 7,
      funFact: "São 8 histonas que se juntam para formar cada 'pérola' (octâmero). Tive que desenhar isso no slide pra ganhar ponto extra."
    },
    svgId: "nucleosome"
  },
  {
    id: 2,
    title: "3. Fibra de 30 nm (Ziguezague)",
    nmValue: "TAMANHO: 30 nm",
    diameterNum: 30,
    compactionRatio: "Enrolado ~40 vezes",
    description: "As bolinhas do colar de pérolas do passo anterior começam a se juntar e apertar uma na outra, fazendo um padrão em espiral ou ziguezague. Tem uma histona especial chamada H1 que ajuda a prender tudo igual um grampo para não soltar.",
    technicalDetails: {
      keyProteins: ["Histona de Ligação H1 (Funciona como um travador de segurança)"],
      epigeneticNotes: "Aqui já tá mais apertado. Fica bem mais difícil para as enzimas entrarem e lerem os genes.",
      biologicalState: "Heterocromatina (Geralmente inativa/desligada)",
      compactionFactor: 40,
      funFact: "Sem a histona H1, esse nível de fibra se desfaz todinho e volta lá pro colar de pérolas (passo 2)."
    },
    svgId: "fiber"
  },
  {
    id: 3,
    title: "4. Alças de Cromatina (Os Loops)",
    nmValue: "TAMANHO: 300 nm",
    diameterNum: 300,
    compactionRatio: "Enrolado ~680 vezes",
    description: "A fibra de 30nm começa a dobrar de novo, mas agora fazendo umas curvas bem grandes que parecem alças ou loops. Essas alças ficam presas em um 'esqueleto' de proteínas lá no núcleo. Isso serve para aproximar partes do DNA que estavam muito longe.",
    technicalDetails: {
      keyProteins: ["Coesina (faz o laço)", "CTCF (limita o tamanho do loop)"],
      epigeneticNotes: "Essas dobras ajudam os ativadores de genes a encostar no lugar certo do DNA.",
      biologicalState: "Regulação Dinâmica (Algumas partes funcionam, outras não)",
      compactionFactor: 680,
      funFact: "A proteína Coesina funciona igual aqueles passadores de cabo reguláveis. Ela vai puxando o DNA até achar a proteína CTCF pra travar."
    },
    svgId: "loops"
  },
  {
    id: 4,
    title: "5. Fibra de 700 nm (Compactação Mitótica Inicial)",
    nmValue: "TAMANHO: 700 nm",
    diameterNum: 700,
    compactionRatio: "Enrolado ~1.200 vezes",
    description: "A célula tá se preparando para se dividir (mitose). Então, as alças se espremem e se enrolam de maneira super compacta. Fica parecendo uma mola muito apertada. Quase nenhuma leitura de gene acontece aqui porque está tudo amassado.",
    technicalDetails: {
      keyProteins: ["Condensina II", "Topoisomerase II"],
      epigeneticNotes: "A célula joga fósforo nas histonas (fosforilação) pra dar o sinal de que é hora de compactar rápido.",
      biologicalState: "Condensação Mitótica Inicial",
      compactionFactor: 1200,
      funFact: "Como a célula vai se dividir, o foco total é proteger o DNA pra ele não quebrar, e não ler os genes."
    },
    svgId: "condensed"
  },
  {
    id: 5,
    title: "6. Cromossomo Metafásico (Compactação Máxima)",
    nmValue: "TAMANHO: 1400 nm",
    diameterNum: 1400,
    compactionRatio: "Enrolado ~10.000 vezes",
    description: "É o estado mais compactado de todos, quando o DNA forma aquele famoso 'X' que a gente vê nos livros de cromossomos. Duas cromátides-irmãs idênticas ficam unidas pelo centrómero central. Isso é perfeito para que o material genético seja dividido sem perdas e sem dar nós.",
    technicalDetails: {
      keyProteins: ["Condensina I", "Proteínas do Centrômero (prendem os cabos da divisão)"],
      epigeneticNotes: "Silêncio total. O DNA tá tão prensado que nenhuma enzima consegue ler nada.",
      biologicalState: "Metafase / Totalmente Inativo",
      compactionFactor: 15000,
      funFact: "Mesmo encolhendo o DNA 10 mil vezes, as células conseguem separar tudo certinho sem embaraçar. Nosso grupo achou isso o mais bizarro!"
    },
    svgId: "chromosome"
  }
];

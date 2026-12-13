// Motorisations pour portails, portes de garage, barrières et rideaux métalliques
const elixo = (capacity, image, pack, options) => ({
  id: `automatisme-elixo-${capacity}`,
  title: `Somfy ELIXO ${capacity}`,
  image: `/assets/images/products/automatisme/${image}`,
  description: `Moteur Somfy pour portail coulissant jusqu'à ${capacity} kg`,
  longDescription: `Le moteur Somfy ELIXO ${capacity} automatise les portails coulissants jusqu'à ${capacity} kg. Robuste et fiable, il est livré avec ses télécommandes pour une utilisation immédiate et peut être complété par des accessoires de sécurité et de signalisation.`,
  category: "automatisme",
  specifications: [
    "Type de portail : coulissant",
    `Poids maximal du portail : ${capacity} kg`,
    "Alimentation : 230 V",
    `Contenu du pack : ${pack}`,
    ...(options ? [`Options : ${options}`] : [])
  ]
});

const centreo = (index, image, reference, capacity) => ({
  id: `automatisme-centreo-${index}`,
  title: `Moteur central CENTREO ${index}`,
  image: `/assets/images/products/automatisme/${image}`,
  description: `Moteur central pour rideau métallique jusqu'à ${capacity} kg`,
  longDescription: `Le moteur central CENTREO ${index} motorise les rideaux métalliques des commerces, ateliers et dépôts jusqu'à ${capacity} kg. Monté au centre de l'axe d'enroulement, il est livré avec un kit de poignée de débrayage pour manœuvrer le rideau à la main en cas de coupure de courant.`,
  category: "automatisme",
  specifications: [
    "Usage : rideaux métalliques",
    `Référence : ${reference}`,
    `Capacité de levage : ${capacity} kg`,
    "Kit poignée de débrayage inclus",
    "Pour toute demande spécifique, consulter l'équipe technico-commerciale"
  ]
});

const automatisme = [
  elixo(500, "elixo-500.webp", "moteur ELIXO 500 230 V pack confort, 2 télécommandes Keytis, feu clignotant, photocellules, crémaillère 4 m"),
  elixo(800, "elixo-800.webp", "moteur ELIXO 800 230 V RTS, 2 télécommandes Keygo, antenne", "photocellules, feu clignotant"),
  elixo(1300, "elixo-1300.webp", "moteur ELIXO 1300 230 V RTS, 2 télécommandes Keygo, antenne"),
  elixo(2000, "elixo-2000.webp", "moteur ELIXO 2000 230 V RTS, 2 télécommandes Keygo, antenne"),
  {
    id: "automatisme-ixengo-s",
    title: "Somfy IXENGO S",
    image: "/assets/images/products/automatisme/ixengo-s.webp",
    description: "Moteur Somfy pour portail battant, 200 kg et 1,8 m par vantail",
    longDescription: "Le kit Somfy IXENGO S motorise les portails battants résidentiels à deux vantaux jusqu'à 200 kg et 1,8 m par vantail. Le pack confort réunit les vérins, l'armoire de commande, les télécommandes et les accessoires de sécurité.",
    category: "automatisme",
    specifications: [
      "Type de portail : battant",
      "Capacité : 200 kg et 1,8 m par vantail",
      "Alimentation : 230 V",
      "Contenu du pack : IXENGO S 230 V pack confort, carte de commande FX230, 2 télécommandes Keygo, feu clignotant, photocellules"
    ]
  },
  {
    id: "automatisme-ixengo-l",
    title: "Somfy IXENGO L",
    image: "/assets/images/products/automatisme/ixengo-l.webp",
    description: "Moteur Somfy pour portail battant, 400 kg et 4 m par vantail",
    longDescription: "Le kit Somfy IXENGO L motorise les portails battants lourds ou de grande largeur, jusqu'à 400 kg et 4 m par vantail. Il est livré complet avec son armoire de commande, ses télécommandes et ses accessoires de sécurité.",
    category: "automatisme",
    specifications: [
      "Type de portail : battant",
      "Capacité : 400 kg et 4 m par vantail",
      "Alimentation : 230 V",
      "Contenu du pack : IXENGO L 230 V pack confort, carte de commande CBX 230, 2 télécommandes Keytis, feu clignotant, photocellules"
    ]
  },
  {
    id: "automatisme-dexxo-optimo-rts",
    title: "Somfy DEXXO OPTIMO RTS",
    image: "/assets/images/products/automatisme/dexxo-optimo-rts.webp",
    description: "Motorisation Somfy pour porte de garage, force de traction 800 N",
    longDescription: "Le DEXXO OPTIMO RTS de Somfy motorise les portes de garage basculantes, sectionnelles et latérales. Livré avec son rail chaîne monobloc et deux télécommandes, il offre une ouverture confortable et sécurisée de la porte depuis la voiture.",
    category: "automatisme",
    specifications: [
      "Portes compatibles : basculante, sectionnelle, latérale",
      "Force de traction : 800 N",
      "Contenu du pack : moteur DEXXO OPTIMO RTS, 2 télécommandes Keytis, rail chaîne monobloc 2,9 m"
    ]
  },
  {
    id: "automatisme-dexxo-pro-800",
    title: "Somfy DEXXO PRO 800 3S RTS",
    image: "/assets/images/products/automatisme/dexxo-pro-800.webp",
    description: "Motorisation Somfy pour porte de garage de 2,5 à 3 m de largeur",
    longDescription: "Le DEXXO PRO 800 3S RTS de Somfy motorise les portes de garage de 2,5 à 3 m de largeur : basculantes, sectionnelles, latérales et battantes. Il peut être complété par des photocellules, un feu orange et un clavier à code pour plus de sécurité.",
    category: "automatisme",
    specifications: [
      "Portes compatibles : basculante, sectionnelle, latérale, battante",
      "Largeur de porte : de 2,5 à 3 m",
      "Force de traction : 800 N",
      "Contenu du pack : moteur DEXXO PRO 800 3S RTS, 2 télécommandes Keygo, rail chaîne monobloc 2,9 m",
      "Options : photocellules, feu orange, clavier à code RTS, télécommande Keytis 2 canaux"
    ]
  },
  {
    id: "automatisme-dexxo-pro-1000",
    title: "Somfy DEXXO PRO 1000 3S RTS",
    image: "/assets/images/products/automatisme/dexxo-pro-1000.webp",
    description: "Motorisation Somfy pour porte de garage de 3,5 à 5 m de largeur",
    longDescription: "Le DEXXO PRO 1000 3S RTS de Somfy est destiné aux grandes portes de garage de 3,5 à 5 m de largeur : basculantes, sectionnelles, latérales et battantes. Sa force de traction de 1000 N assure une manœuvre souple des portes les plus lourdes.",
    category: "automatisme",
    specifications: [
      "Portes compatibles : basculante, sectionnelle, latérale, battante",
      "Largeur de porte : de 3,5 à 5 m",
      "Force de traction : 1000 N",
      "Contenu du pack : moteur DEXXO PRO 1000 3S RTS, 2 télécommandes Keygo, rail chaîne monobloc 2,9 m",
      "Options : photocellules, feu orange, clavier à code RTS, télécommande Keytis 2 canaux"
    ]
  },
  {
    id: "automatisme-levixo-30",
    title: "Barrière levante Somfy LEVIXO 30",
    image: "/assets/images/products/automatisme/levixo-30.webp",
    description: "Barrière levante Somfy avec lisse de 3 m",
    longDescription: "La barrière levante Somfy LEVIXO 30 contrôle l'accès des parkings, résidences et sites d'entreprise. Livrée avec sa lisse de 3 m, sa base de fixation et ses accessoires de sécurité, elle s'installe rapidement pour une gestion fiable des entrées et sorties.",
    category: "automatisme",
    specifications: [
      "Longueur de lisse : 3 m",
      "Alimentation : 230 V RTS",
      "Contenu du pack : barrière LEVIXO 30 RTS 230 V, lisse, base de fixation, profil caoutchouc rouge, feu orange 230 V, photocellule"
    ]
  },
  {
    id: "automatisme-levixo-50",
    title: "Barrière levante Somfy LEVIXO 50",
    image: "/assets/images/products/automatisme/levixo-50.webp",
    description: "Barrière levante Somfy avec lisse de 5 m",
    longDescription: "La barrière levante Somfy LEVIXO 50 équipe les accès plus larges grâce à sa lisse de 5 m. Elle est livrée complète avec sa base de fixation, sa butée de lisse et ses accessoires de sécurité et de signalisation.",
    category: "automatisme",
    specifications: [
      "Longueur de lisse : 5 m",
      "Alimentation : 230 V RTS",
      "Contenu du pack : barrière LEVIXO 50 RTS 230 V, lisse, base de fixation, profil caoutchouc rouge, butée de lisse, feu orange 230 V, photocellule"
    ]
  },
  centreo(1, "centreo-1.webp", "CENTREO1 75N - 60/200 - AF", 160),
  centreo(2, "centreo-2.webp", "CENTREO2 100N - 60/200 - AF", 200),
  centreo(3, "centreo-3.webp", "CENTREO3 140N - 76/220 - AF", 260),
  centreo(4, "centreo-4.webp", "CENTREO4 200N - 76/240 - AF", 360)
];

export default automatisme;

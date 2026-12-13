const categories = [
  {
    id: "poutrelles",
    title: "Poutrelles",
    description: "SAN METAL BY BEN AMOR, spécialiste reconnu dans le domaine métallurgique, met à votre disposition une large variété de poutrelles en acier carbone aux performances mécaniques éprouvées. Robustes, pratiques et conçues pour durer, elles se distinguent par leur résistance élevée, leur encombrement réduit et leur facilité d'installation. Ces poutrelles sont utilisées aussi bien dans les charpentes métalliques du secteur du bâtiment que dans l'industrie lourde, ferroviaire et éolienne, offrant ainsi fiabilité et sécurité aux structures mécano-soudées.",
    image: "/assets/images/thumbnails/poutrelles/category.jpg"
  },
  {
    id: "toles",
    title: "Tôles",
    description: "Chez SAN METAL BY BEN AMOR, nous vous proposons une sélection complète de tôles métalliques conformes aux normes de qualité les plus strictes. Chaque tôle est soumise à des contrôles rigoureux portant sur l'épaisseur, la composition, les propriétés mécaniques et l'état de surface, garantissant une constance optimale. Grâce à notre service de découpe sur mesure, nous vous accompagnons dans la réalisation de vos projets spécifiques en vous assurant précision, durabilité et accompagnement technique dédié.",
    image: "/assets/images/thumbnails/toles/category.jpg"
  },
  {
    id: "tubes",
    title: "Tubes soudés en acier",
    description: "Nos tubes soudés sont obtenus par un procédé de formage et de soudage continu, sans ajout de matière extérieure, assurant une excellente homogénéité. Disponibles en acier laminé à chaud, à froid ou galvanisé, ils respectent les normes NF EN 10219-1 et 2. Plusieurs nuances d'acier sont proposées (S235, S275, S355), adaptées aux traitements de galvanisation et aux différentes applications. Offerts en longueurs standards de 6 m ou sur demande, nos tubes couvrent une large plage d'épaisseurs selon le procédé de fabrication, garantissant polyvalence et fiabilité.",
    image: "/3.webp"
  },
  {
    id: "tube_galvanise",
    title: "Tube galvanisé",
    description: "TUBES CARRÉS ET RECTANGULAIRES EN ACIER GALVANISÉ. Particuliers ou professionnels, vous êtes à la recherche de matériaux solides en acier galvanisé pour vos projets de serres, hangars, et petites constructions? SAN METAL By Ben Amor, vous propose un vaste choix de tubes carrés et rectangulaires et de en acier galvanisé.",
    image: "/assets/images/thumbnails/Gvz4K6BZ/tube-carre-acier-20x20-1-348x225-1.jpg"
  },
  {
    id: "panneaux_sandwich",
    title: "Panneaux Sandwich",
    description: "SAN METAL BY BEN AMOR met à votre disposition les panneaux sandwich, une solution moderne, économique et performante pour l'isolation et la construction. Légers, robustes et faciles à poser, ils servent pour les toitures, façades, cloisons intérieures ou chambres froides. Leur structure, composée de deux parements métalliques enserrant un isolant, offre une excellente protection contre les variations climatiques et assure une longévité accrue aux bâtiments industriels, commerciaux ou agricoles.",
    image: "/assets/images/thumbnails/panneaux_sandwich/category.jpg"
  },
  {
    id: "lames_rideaux",
    title: "Lames rideaux et accessoires portes",
    description: "SAN METAL BY BEN AMOR propose un large choix de lames rideaux et d'accessoires pour portes en Tunisie. Nous fournissons différents modèles : lames planes, perforées, bombées type C, ainsi que les lames finales et tous les accessoires nécessaires à l'installation. Solides et esthétiques, nos solutions répondent aux besoins des professionnels recherchant sécurité et durabilité.",
    image: "/assets/images/thumbnails/lames_rideaux/category.jpg"
  },
  {
    id: "porte_garage",
    title: "Porte de garage",
    description: "SAN METAL BY BEN AMOR met à la disposition de ses clients une large gamme de portes de garage sectionnelles et basculantes. Fabriquées sur mesure, isolées et sécurisées, elles s'adaptent aux maisons individuelles comme aux locaux professionnels, avec une manœuvre manuelle ou motorisée. Notre équipe vous conseille sur le modèle, les dimensions et la motorisation les mieux adaptés à votre garage.",
    image: "/assets/images/products/porte-garage/porte-sectionnelle.webp",
    productsTitle: "Nos portes de garage",
    sections: [
      {
        title: "Portes sectionnelles",
        text: "La porte sectionnelle s'ouvre verticalement et se range sous le plafond : elle libère tout l'espace devant et à l'intérieur du garage.",
        items: [
          "Panneaux articulés isolés",
          "Aucun débordement sur l'allée ni sur les côtés",
          "Idéale pour stationner au plus près de la porte",
          "Fabrication sur mesure selon la baie"
        ]
      },
      {
        title: "Portes basculantes",
        text: "La porte basculante, d'une seule pièce, pivote vers le haut. C'est la solution simple, robuste et économique par excellence.",
        items: [
          "Tablier monobloc en acier",
          "Mécanisme simple et fiable",
          "Adaptée aux garages, dépendances et locaux techniques",
          "Bon rapport qualité-prix"
        ]
      },
      {
        title: "Motorisation de porte de garage",
        text: "Toutes nos portes peuvent être motorisées pour plus de confort et de sécurité au quotidien.",
        items: [
          "Motorisations Somfy DEXXO OPTIMO et DEXXO PRO",
          "Force de traction de 800 N à 1000 N",
          "Portes jusqu'à 5 m de largeur",
          "Télécommandes, photocellules et feu orange en option"
        ]
      },
      {
        title: "Applications",
        text: "Nos portes de garage répondent aux besoins des particuliers comme des professionnels.",
        items: [
          "Maisons individuelles et villas",
          "Résidences et parkings collectifs",
          "Ateliers, dépôts et locaux commerciaux",
          "Constructions neuves et rénovation"
        ]
      }
    ],
    highlights: [
      { title: "35 ans d'expérience", text: "Une expertise reconnue en métallurgie au service de vos projets." },
      { title: "Sur mesure", text: "Des portes fabriquées selon les dimensions exactes de votre baie." },
      { title: "Motorisation Somfy", text: "Des moteurs fiables pour ouvrir votre porte sans descendre de voiture." },
      { title: "Conseil technique", text: "Une équipe pour vous aider à choisir le bon modèle et la bonne motorisation." }
    ],
    faq: [
      {
        question: "Porte sectionnelle ou basculante : laquelle choisir ?",
        answer: "La porte sectionnelle se range sous le plafond sans déborder sur l'allée : elle est idéale si l'espace devant le garage est réduit et si vous recherchez une bonne isolation. La porte basculante est plus simple et plus économique, et convient parfaitement aux garages et dépendances classiques."
      },
      {
        question: "Peut-on motoriser une porte de garage ?",
        answer: "Oui. Nos portes sectionnelles et basculantes peuvent recevoir une motorisation Somfy DEXXO, choisie selon la largeur et le poids de la porte. Retrouvez ces moteurs dans notre rubrique Automatisme."
      },
      {
        question: "Les portes sont-elles fabriquées sur mesure ?",
        answer: "Oui, nos portes de garage sont réalisées selon les dimensions de votre baie. Communiquez-nous la largeur et la hauteur de l'ouverture pour recevoir une offre adaptée."
      },
      {
        question: "Comment obtenir un devis ?",
        answer: "Contactez notre équipe par téléphone ou via le formulaire de contact en précisant le type de porte, les dimensions de la baie et si vous souhaitez une motorisation. Nous vous répondons rapidement avec une offre adaptée."
      },
      {
        question: "Livrez-vous partout en Tunisie ?",
        answer: "Oui, depuis Sfax nous livrons nos produits dans toutes les régions de Tunisie."
      }
    ]
  },
  {
    id: "volet_roulant",
    title: "Volet roulant",
    description: "Pour les volets roulants, SAN METAL BY BEN AMOR met à votre disposition une large gamme de produits : lames injectées en aluminium, lames PVC, motorisations Somfy, ASA et Panda, monoblocs aluminium et PVC sur mesure, axes galvanisés et en acier, ainsi que les coffres et accessoires de montage. Tout ce qu'il faut pour fabriquer, poser ou rénover un volet roulant, au même endroit.",
    image: "/assets/images/products/volet-roulant/monobloc-pvc.webp",
    productsTitle: "Nos produits pour volets roulants",
    sections: [
      {
        title: "Lames de volet roulant",
        text: "Des lames en aluminium ou en PVC pour composer des tabliers solides, isolants et durables.",
        items: [
          "Lames aluminium extrudées de 52 à 82 mm",
          "Lames aluminium injectées de mousse de 39 à 55 mm",
          "Lames PVC Wintech, Forte 50 et Forte 55",
          "Lames finales de 54 ou 64 mm et joints brosse"
        ]
      },
      {
        title: "Motorisation",
        text: "Des moteurs tubulaires pour automatiser tous les volets, du petit volet de fenêtre au grand tablier de baie.",
        items: [
          "Moteurs Somfy, leader mondial de la motorisation",
          "Moteurs ASA de fabrication italienne",
          "Moteurs Panda au meilleur rapport qualité-prix",
          "Versions avec manivelle de secours"
        ]
      },
      {
        title: "Monoblocs sur mesure",
        text: "Des volets complets, prêts à poser, fabriqués selon les dimensions de vos fenêtres.",
        items: [
          "Monoblocs en aluminium et en PVC",
          "Caissons de 15 ou 18 cm",
          "Manœuvre par sangle ou motorisée",
          "Pour le neuf comme pour la rénovation"
        ]
      },
      {
        title: "Axes, tubes et coffres",
        text: "Les composants indispensables au montage et au bon fonctionnement de vos volets roulants.",
        items: [
          "Axes octogonaux galvanisés de 40, 60 et 70 mm",
          "Tube acier rond pour les grands tabliers",
          "Coffres de volet roulant",
          "Embouts, attaches tablier-axe et accessoires de montage"
        ]
      }
    ],
    highlights: [
      { title: "35 ans d'expérience", text: "Une expertise reconnue en métallurgie au service de vos projets." },
      { title: "Gamme complète", text: "Lames, moteurs, axes, coffres et monoblocs au même endroit." },
      { title: "Grandes marques", text: "Des moteurs Somfy, ASA et Panda pour tous les budgets." },
      { title: "Conseil technique", text: "Une équipe pour vous aider à choisir les lames et le moteur adaptés." }
    ],
    faq: [
      {
        question: "Lame aluminium ou lame PVC : que choisir ?",
        answer: "La lame aluminium est plus rigide et plus résistante : elle convient aux grandes largeurs et aux volets exposés. La version injectée de mousse améliore l'isolation. La lame PVC est plus légère et plus économique, idéale pour les volets de fenêtres de taille courante."
      },
      {
        question: "Comment choisir le moteur de mon volet roulant ?",
        answer: "Le moteur se choisit selon le diamètre de l'axe et le poids du tablier, qui dépend de ses dimensions et du type de lame. Communiquez-nous la largeur, la hauteur et le type de lame : nous vous indiquerons le couple et le moteur adaptés."
      },
      {
        question: "Qu'est-ce qu'un volet roulant monobloc ?",
        answer: "C'est un volet livré complet, avec son caisson, son tablier et ses coulisses, prêt à poser. Fabriqué sur mesure, il convient aux constructions neuves comme à la rénovation des fenêtres."
      },
      {
        question: "Comment obtenir un devis ?",
        answer: "Contactez notre équipe par téléphone ou via le formulaire de contact en précisant les produits, les dimensions et les quantités souhaitées. Nous vous répondons rapidement avec une offre adaptée."
      },
      {
        question: "Livrez-vous partout en Tunisie ?",
        answer: "Oui, depuis Sfax nous livrons nos produits dans toutes les régions de Tunisie."
      }
    ]
  },
  {
    id: "automatisme",
    title: "Automatisme",
    description: "SAN METAL BY BEN AMOR propose une gamme complète d'automatismes pour motoriser vos accès : moteurs pour portails coulissants et battants, motorisations de portes de garage, barrières levantes et moteurs centraux pour rideaux métalliques. Des produits fiables, signés Somfy pour la plupart, livrés en packs complets avec télécommandes et accessoires de sécurité.",
    image: "/assets/images/products/automatisme/elixo-500.webp",
    productsTitle: "Nos automatismes",
    sections: [
      {
        title: "Portails coulissants",
        text: "La gamme Somfy ELIXO motorise les portails coulissants, des modèles résidentiels aux portails industriels les plus lourds.",
        items: [
          "ELIXO 500 : portails jusqu'à 500 kg",
          "ELIXO 800 : portails jusqu'à 800 kg",
          "ELIXO 1300 : portails jusqu'à 1300 kg",
          "ELIXO 2000 : portails jusqu'à 2000 kg"
        ]
      },
      {
        title: "Portails battants",
        text: "Les kits Somfy IXENGO motorisent les portails à deux vantaux, livrés avec armoire de commande et accessoires de sécurité.",
        items: [
          "IXENGO S : 200 kg et 1,8 m par vantail",
          "IXENGO L : 400 kg et 4 m par vantail",
          "Télécommandes, feu clignotant et photocellules inclus",
          "Alimentation 230 V"
        ]
      },
      {
        title: "Portes de garage",
        text: "Les motorisations Somfy DEXXO s'adaptent aux portes basculantes, sectionnelles, latérales et battantes.",
        items: [
          "DEXXO OPTIMO RTS : 800 N",
          "DEXXO PRO 800 3S RTS : portes de 2,5 à 3 m",
          "DEXXO PRO 1000 3S RTS : portes de 3,5 à 5 m",
          "Rail chaîne monobloc 2,9 m et télécommandes inclus"
        ]
      },
      {
        title: "Barrières et rideaux métalliques",
        text: "Pour le contrôle d'accès des parkings et la motorisation des rideaux de commerces et de dépôts.",
        items: [
          "Barrières levantes Somfy LEVIXO 30 (lisse 3 m) et LEVIXO 50 (lisse 5 m)",
          "Moteurs centraux CENTREO 1 à 4 pour rideaux métalliques",
          "Capacités de levage de 160 à 360 kg",
          "Kit poignée de débrayage pour la manœuvre de secours"
        ]
      }
    ],
    highlights: [
      { title: "35 ans d'expérience", text: "Une expertise reconnue en métallurgie au service de vos projets." },
      { title: "Qualité Somfy", text: "Des automatismes reconnus pour leur fiabilité et leur longévité." },
      { title: "Packs complets", text: "Moteurs livrés avec télécommandes et accessoires de sécurité." },
      { title: "Conseil technique", text: "Une équipe pour vous aider à choisir la motorisation adaptée à votre accès." }
    ],
    faq: [
      {
        question: "Quel moteur choisir pour mon portail ?",
        answer: "Pour un portail coulissant, choisissez un moteur ELIXO selon le poids du portail (de 500 à 2000 kg). Pour un portail battant, choisissez un kit IXENGO selon le poids et la largeur de chaque vantail : IXENGO S jusqu'à 200 kg et 1,8 m, IXENGO L jusqu'à 400 kg et 4 m."
      },
      {
        question: "Quelle motorisation pour ma porte de garage ?",
        answer: "Les moteurs Somfy DEXXO conviennent aux portes basculantes, sectionnelles et latérales. Le DEXXO PRO 800 couvre les portes de 2,5 à 3 m de largeur et le DEXXO PRO 1000 les portes de 3,5 à 5 m."
      },
      {
        question: "Les moteurs sont-ils livrés avec des télécommandes ?",
        answer: "Oui, nos packs de motorisation sont livrés avec deux télécommandes. Selon le modèle, ils comprennent aussi des photocellules, un feu clignotant, une antenne ou une crémaillère."
      },
      {
        question: "Quel moteur pour un rideau métallique ?",
        answer: "Les moteurs centraux CENTREO se choisissent selon le poids du rideau : de 160 kg pour le CENTREO 1 à 360 kg pour le CENTREO 4. Ils sont livrés avec un kit de poignée de débrayage pour ouvrir le rideau à la main en cas de coupure de courant."
      },
      {
        question: "Comment obtenir un devis ?",
        answer: "Contactez notre équipe par téléphone ou via le formulaire de contact en précisant le type d'accès (portail, porte de garage, barrière ou rideau), ses dimensions et son poids. Nous vous répondons rapidement avec une offre adaptée."
      }
    ]
  },
  {
    id: "pannes",
    title: "Pannes C et Z",
    description: "Découvrez chez SAN METAL BY BEN AMOR des pannes C et Z fiables et robustes, utilisées comme éléments structurels dans la construction métallique. Fabriquées à partir de bandes d'acier formées à froid, elles garantissent une grande précision dimensionnelle et une solidité remarquable. Ces profils sont conçus pour répondre aux exigences des charpentes modernes tout en assurant stabilité et résistance.",
    image: "/assets/images/thumbnails/pannes_c_z/category.jpg"
  },
  {
    id: "fer_marchands",
    title: "Fer marchands",
    description: "SAN METAL BY BEN AMOR met à disposition une gamme complète de fers marchands : cornières, plats, carrés, ronds, T et U. Tous nos produits subissent des contrôles rigoureux pour garantir une qualité constante et homogène. Nous offrons également un service de découpe personnalisée, permettant de répondre efficacement aux besoins spécifiques de chaque projet.",
    image: "/assets/images/thumbnails/23fS3VXp/3f90d4db-31f2-45c1-ae2b-6c2efb961057.jpg"
  },
  {
    id: "accessoires_charpente",
    title: "Accessoires Charpente",
    description: "SAN METAL BY BEN AMOR propose un vaste choix d'accessoires pour charpentes métalliques, adaptés à tout type de projet. Notre équipe technique et commerciale est disponible pour vous accompagner et vous orienter vers les solutions les plus pertinentes afin d'assurer la solidité et la durabilité de vos structures.",
    image: "/assets/images/thumbnails/accessoires_charpente/category.jpg"
  },
  {
    id: "aciers_speciaux",
    title: "Aciers Spéciaux",
    description: "Avec SAN METAL BY BEN AMOR, vous avez accès à une gamme variée d'aciers spéciaux aux caractéristiques mécaniques et chimiques conçues pour répondre aux applications les plus exigeantes. Respectant des standards de qualité stricts, nos aciers garantissent performance et fiabilité. Notre équipe d'experts est prête à vous conseiller et à vous proposer des solutions adaptées à vos projets.",
    image: "/assets/images/thumbnails/20230407110828.jpeg"
  },
  {
    id: "ossature_metallique",
    title: "Profilés galvanisé pour placo platre",
    description: "L'ossature métallique proposée par SAN METAL BY BEN AMOR combine robustesse, flexibilité et rapidité de mise en œuvre. Préfabriquée en atelier selon les plans, elle se monte facilement sur site, réduisant considérablement les délais de construction. Résistante aux agressions extérieures, elle ne nécessite aucun traitement particulier et constitue un choix idéal pour des structures modernes et durables.",
    image: "/assets/images/thumbnails/ossature_metallique/category.jpg"
  },
  {
    id: "inox",
    title: "Inox",
    description: "SAN METAL BY BEN AMOR vous propose une gamme complète de produits en acier inoxydable : tubes ronds, carrés et rectangulaires, tôles, bobines, profilés et raccords. Disponibles dans les nuances les plus demandées (304, 304L, 316L) et en plusieurs finitions, nos produits inox allient résistance à la corrosion, hygiène et esthétique. Ils répondent aux exigences du bâtiment, de l'agroalimentaire, de l'industrie et de la décoration partout en Tunisie.",
    image: "/assets/images/products/inox/inox-tube-rond.webp",
    productsTitle: "Nos produits inox",
    sections: [
      {
        title: "Tubes inox pour tous vos projets",
        text: "Du tube décoratif pour garde-corps au tube technique pour la tuyauterie industrielle, nous couvrons l'essentiel des besoins en tubes inox.",
        items: [
          "Tubes ronds soudés laser ou HF, du Ø10mm au Ø508mm",
          "Tubes DIN et SMS pour les installations agroalimentaires",
          "Tubes carrés et rectangulaires pour la menuiserie et les structures",
          "Tubes schedule 10S et 40S en 304L et 316L",
          "Finitions brossée, polie ou brute selon l'usage"
        ]
      },
      {
        title: "Tôles et bobines inox",
        text: "Nos tôles et bobines se prêtent aussi bien à la découpe et au pliage qu'aux habillages décoratifs.",
        items: [
          "Tôles alimentaires pour cuisines professionnelles et équipements",
          "Tôles larmées pour sols et marches antidérapants",
          "Tôles décoratives pour façades, ascenseurs et mobilier",
          "Bobines laminées à froid et laminées à chaud",
          "Finitions 2B, brossée ou polie"
        ]
      },
      {
        title: "Profilés, barres et raccords",
        text: "Pour compléter vos ouvrages, nous proposons les profilés et accessoires inox indispensables.",
        items: [
          "Cornières et ronds pleins",
          "Coudes, tés, réductions et brides",
          "Vannes et raccords pour réseaux de fluides",
          "Tenue durable en milieu humide, salin ou industriel"
        ]
      },
      {
        title: "Applications de l'acier inoxydable",
        text: "Matériau polyvalent, l'inox s'impose partout où la durabilité et l'hygiène comptent.",
        items: [
          "Bâtiment : garde-corps, rampes, escaliers, façades",
          "Agroalimentaire : cuves, convoyeurs, installations hygiéniques",
          "Industrie : tuyauteries, réservoirs, équipements chimiques",
          "Décoration et agencement intérieur"
        ]
      }
    ],
    highlights: [
      { title: "35 ans d'expérience", text: "Une expertise reconnue en métallurgie au service de vos projets." },
      { title: "Stock disponible", text: "Des produits inox prêts à livrer pour des délais courts." },
      { title: "Découpe sur mesure", text: "Tubes, tôles et barres découpés selon vos dimensions." },
      { title: "Conseil technique", text: "Une équipe pour vous aider à choisir la bonne nuance et la bonne finition." }
    ],
    faq: [
      {
        question: "Pourquoi choisir l'inox plutôt que l'acier galvanisé ?",
        answer: "L'acier inoxydable résiste naturellement à la corrosion sans revêtement. Il ne s'écaille pas, se nettoie facilement et conserve son aspect dans le temps, ce qui en fait le choix idéal pour les milieux humides, alimentaires ou extérieurs."
      },
      {
        question: "Quelle est la différence entre l'inox 304L et 316L ?",
        answer: "Le 304L convient à la majorité des usages intérieurs, alimentaires et décoratifs. Le 316L contient du molybdène qui renforce sa résistance aux chlorures : il est recommandé en bord de mer, autour des piscines et dans l'industrie chimique."
      },
      {
        question: "Proposez-vous la découpe sur mesure ?",
        answer: "Oui, nous découpons les tubes, tôles et barres inox selon vos dimensions pour vous livrer des pièces prêtes à l'emploi."
      },
      {
        question: "Comment obtenir un devis ?",
        answer: "Contactez notre équipe par téléphone ou via le formulaire de contact en précisant la nuance, les dimensions et les quantités souhaitées. Nous vous répondons rapidement avec une offre adaptée."
      },
      {
        question: "Livrez-vous partout en Tunisie ?",
        answer: "Oui, depuis Sfax nous livrons nos produits inox dans toutes les régions de Tunisie."
      }
    ]
  },
  {
    id: "aluminium",
    title: "Aluminium",
    description: "Découvrez la gamme aluminium de SAN METAL BY BEN AMOR : légère, résistante et moderne. Nous proposons des tôles, profilés, barres et systèmes architecturaux pour une multitude d'applications industrielles, décoratives ou constructives. Nos alliages et finitions diversifiés garantissent des solutions adaptées à vos besoins techniques tout en apportant une touche esthétique contemporaine.",
    image: "/assets/images/thumbnails/aluminium/category.jpg"
  },
  {
    id: "decoupe_laser",
    title: "Découpe Laser",
    description: "SAN METAL BY BEN AMOR met à votre disposition un service de découpe laser haute précision, capable de réaliser des formes complexes sur acier, inox et aluminium. Cette technologie assure des coupes nettes, des tolérances minimales et une finition impeccable. Nous proposons également des services complémentaires comme le pliage et l'usinage pour vous livrer des pièces prêtes à l'emploi.",
    image: "/assets/images/thumbnails/decoupe_laser/category.jpg"
  }
];

export const getCategory = (id) => {
  return categories.find(category => category.id === id);
};

export const getAllCategories = () => {
  return categories;
};

export default categories;

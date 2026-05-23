import type {
  Service,
  GalleryItem,
  Testimonial,
  PricingTier,
  ProcessStep,
  Fabric,
} from "@/types";

// All Unsplash images are royalty-free placeholders; swap for studio shots before launch.

export const services: Service[] = [
  {
    id: "wedding",
    slug: "mariage",
    category: "mariage",
    title: "Costumes de mariage",
    shortDescription:
      "Le costume du grand jour, façonné main pour traverser les années.",
    description:
      "Du choix du tissu à la dernière retouche, nous concevons un costume qui raconte votre histoire. Chaque détail — boutonnière, doublure, monogramme — est pensé pour vous seul.",
    image:
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1400&q=80",
    startingPrice: 1490,
    highlights: [
      "Trois essayages inclus",
      "Doublure personnalisée",
      "Monogramme brodé offert",
      "Costume du témoin assorti",
    ],
  },
  {
    id: "event",
    slug: "evenement",
    category: "evenement",
    title: "Tenues d'événement",
    shortDescription:
      "Anniversaires, galas, soirées — une pièce unique pour chaque occasion.",
    description:
      "Pour briller sans jamais détonner. Coupes contemporaines, tissus précieux, finitions à la main : la tenue parfaite pour célébrer.",
    image:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1400&q=80",
    startingPrice: 890,
    highlights: [
      "Délai express disponible",
      "Choix de plus de 200 tissus",
      "Conseils stylisme inclus",
      "Retouches à vie",
    ],
  },
  {
    id: "ceremony",
    slug: "ceremonie",
    category: "ceremonie",
    title: "Cérémonies & traditions",
    shortDescription:
      "Tenues traditionnelles et hommages culturels finement exécutés.",
    description:
      "Un dialogue entre patrimoine et modernité. Nous travaillons les coupes traditionnelles avec la précision et le confort du sur-mesure contemporain.",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1400&q=80",
    startingPrice: 1190,
    highlights: [
      "Broderies sur mesure",
      "Tissus importés sélectionnés",
      "Accompagnement culturel",
      "Conservation incluse",
    ],
  },
  {
    id: "daily",
    slug: "quotidien",
    category: "quotidien",
    title: "Vestiaire quotidien",
    shortDescription:
      "Chemises, vestes et pantalons faits pour votre semaine, pas pour la masse.",
    description:
      "L'élégance d'un costume sur-mesure, transposée à votre garde-robe de tous les jours. Des pièces durables, confortables, conçues pour durer.",
    image:
      "https://images.unsplash.com/photo-1593030103066-0093718efeb9?auto=format&fit=crop&w=1400&q=80",
    startingPrice: 290,
    highlights: [
      "Chemises dès 290 €",
      "Capsule de 5 pièces -15%",
      "Livraison en 3 semaines",
      "Programme fidélité",
    ],
  },
];

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: "Consultation",
    description:
      "Un échange autour de vos envies, votre silhouette, l'occasion. Nous écoutons avant de proposer.",
    duration: "45 min",
  },
  {
    step: 2,
    title: "Prise de mesures",
    description:
      "Trente-deux mesures relevées à la main, dans notre atelier ou à votre domicile.",
    duration: "30 min",
  },
  {
    step: 3,
    title: "Choix du tissu",
    description:
      "Plus de 200 étoffes — laines italiennes, lins français, soies — à découvrir et toucher.",
    duration: "60 min",
  },
  {
    step: 4,
    title: "Confection",
    description:
      "Coupe et montage dans notre atelier parisien. Chaque pièce passe entre les mains d'un seul maître tailleur.",
    duration: "3 à 5 semaines",
  },
  {
    step: 5,
    title: "Essayages",
    description:
      "Deux à trois essayages pour ajuster la pièce au millimètre, jusqu'à la perfection.",
    duration: "30 min / séance",
  },
  {
    step: 6,
    title: "Livraison",
    description:
      "Remise en main propre, housse personnalisée, et retouches à vie offertes.",
    duration: "À votre rythme",
  },
];

export const galleryItems: GalleryItem[] = [
  {
    id: "g1",
    title: "Trois-pièces marine",
    category: "Mariage",
    image:
      "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=900&q=80",
    width: 900,
    height: 1200,
    description: "Laine super 130's, doublure soie bordeaux.",
  },
  {
    id: "g2",
    title: "Smoking noir grain de poudre",
    category: "Formel",
    image:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80",
    width: 900,
    height: 1100,
  },
  {
    id: "g3",
    title: "Veste lin sable",
    category: "Décontracté",
    image:
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=900&q=80",
    width: 900,
    height: 1300,
  },
  {
    id: "g4",
    title: "Costume cérémonie ivoire",
    category: "Traditionnel",
    image:
      "https://images.unsplash.com/photo-1564859228273-274232fdb516?auto=format&fit=crop&w=900&q=80",
    width: 900,
    height: 1200,
  },
  {
    id: "g5",
    title: "Chemise popeline blanche",
    category: "Décontracté",
    image:
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=80",
    width: 900,
    height: 1000,
  },
  {
    id: "g6",
    title: "Veste prince de Galles",
    category: "Formel",
    image:
      "https://images.unsplash.com/photo-1598808503746-f34c53b9323e?auto=format&fit=crop&w=900&q=80",
    width: 900,
    height: 1300,
  },
  {
    id: "g7",
    title: "Costume mariage gris perle",
    category: "Mariage",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80",
    width: 900,
    height: 1100,
  },
  {
    id: "g8",
    title: "Caftan brodé main",
    category: "Traditionnel",
    image:
      "https://images.unsplash.com/photo-1566207474742-de921626ad0c?auto=format&fit=crop&w=900&q=80",
    width: 900,
    height: 1200,
  },
  {
    id: "g9",
    title: "Veste denim sur-mesure",
    category: "Décontracté",
    image:
      "https://images.unsplash.com/photo-1551232864-3f0890e580d9?auto=format&fit=crop&w=900&q=80",
    width: 900,
    height: 1000,
  },
  {
    id: "g10",
    title: "Costume marié sable",
    category: "Mariage",
    image:
      "https://images.unsplash.com/photo-1617059062946-26c4d4eaa50d?auto=format&fit=crop&w=900&q=80",
    width: 900,
    height: 1200,
  },
  {
    id: "g11",
    title: "Veste smoking velours",
    category: "Formel",
    image:
      "https://images.unsplash.com/photo-1593032465175-481ac7f401f0?auto=format&fit=crop&w=900&q=80",
    width: 900,
    height: 1300,
  },
  {
    id: "g12",
    title: "Tunique cérémonie",
    category: "Traditionnel",
    image:
      "https://images.unsplash.com/photo-1610047623406-bcfb33fa66c4?auto=format&fit=crop&w=900&q=80",
    width: 900,
    height: 1100,
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Camille Laurent",
    role: "Mariée — juin 2025",
    quote:
      "Mon mari a porté son costume StyleCraft toute la nuit sans une seule plainte de confort. La coupe est impeccable, et le suivi à chaque essayage a rendu le processus presque émouvant.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "t2",
    name: "Julien Mercier",
    role: "Avocat",
    quote:
      "Cinq chemises et deux costumes plus tard, je n'achète plus rien ailleurs. Le rapport qualité-prix est sans comparaison à Agadir.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "t3",
    name: "Amine Belhadj",
    role: "Cérémonie traditionnelle",
    quote:
      "Ils ont su honorer une coupe traditionnelle tout en y apportant un confort moderne. La broderie réalisée à la main est sublime.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "t4",
    name: "Sophie Dubois",
    role: "Directrice marketing",
    quote:
      "Un blazer parfaitement ajusté change une silhouette. L'équipe a su me conseiller sans jamais imposer, c'est rare.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80",
  },
];

export const pricingTiers: PricingTier[] = [
  {
    name: "Essentiel",
    startingFrom: 290,
    description: "Pour découvrir le sur-mesure — chemises, pantalons, vestes simples.",
    features: [
      "1 essayage inclus",
      "Plus de 80 tissus disponibles",
      "Livraison sous 3 semaines",
      "Retouches 6 mois offertes",
    ],
  },
  {
    name: "Signature",
    startingFrom: 890,
    description: "Notre formule la plus choisie — costumes, tenues d'événement, capsule.",
    features: [
      "3 essayages inclus",
      "Plus de 200 tissus premium",
      "Doublure personnalisée",
      "Retouches à vie offertes",
      "Conseils stylisme dédiés",
    ],
    highlighted: true,
  },
  {
    name: "Atelier",
    startingFrom: 1890,
    description: "Le sur-mesure d'exception, pour vos plus grands moments.",
    features: [
      "Essayages illimités",
      "Tissus rares & exclusifs",
      "Boutonnières cousues main",
      "Monogramme brodé",
      "Conservation et entretien à vie",
    ],
  },
];

export const fabrics: Fabric[] = [
  {
    id: "f1",
    name: "Laine Super 130's",
    origin: "Biella, Italie",
    description: "Légère, souple, idéale pour les costumes quatre saisons.",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "f2",
    name: "Lin français",
    origin: "Normandie, France",
    description: "Texture vivante, parfaite pour les mariages d'été en extérieur.",
    image:
      "https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "f3",
    name: "Cachemire & soie",
    origin: "Mongolie / Como",
    description: "Toucher caressant, tombé luxueux. Pour les pièces d'exception.",
    image:
      "https://images.unsplash.com/photo-1604176354204-9268737828e4?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "f4",
    name: "Coton popeline",
    origin: "Égypte",
    description: "Fibres longues, idéal pour des chemises confortables et durables.",
    image:
      "https://images.unsplash.com/photo-1551803091-e20673f15770?auto=format&fit=crop&w=800&q=80",
  },
];

export const stats = [
  { value: "12+", label: "Années d'expérience" },
  { value: "2 400+", label: "Clients habillés" },
  { value: "200+", label: "Tissus sélectionnés" },
  { value: "3", label: "Prix d'excellence" },
];

export const customizationOptions = [
  {
    name: "Cols",
    options: ["Italien classique", "Boutonné", "Mao", "Cassé", "Cutaway large"],
  },
  {
    name: "Manches",
    options: ["3 boutons cousus", "4 boutons fonctionnels", "Boutonnière contrastée"],
  },
  {
    name: "Boutons",
    options: ["Corne naturelle", "Nacre", "Cuir tressé", "Métal personnalisé"],
  },
  {
    name: "Broderies",
    options: ["Initiales doublure", "Date intérieure", "Motif signature", "Sur demande"],
  },
];

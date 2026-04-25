export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  client: string;
  role: string;
  tags: string[];
  coverImage: string;
  galleryImages: string[];
  description: string;
  challenge: string;
  solution: string;
}

export const projects: Project[] = [
  {
    id: 'luminary',
    title: 'Luminary',
    subtitle: 'Brand Identity System',
    category: 'Branding',
    year: '2024',
    client: 'Luminary Co.',
    role: 'Creative Director',
    tags: ['Identity', 'Visual System', 'Strategy'],
    coverImage:
      'https://images.unsplash.com/photo-1759563874667-73fd773d33d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    galleryImages: [
      'https://images.unsplash.com/photo-1606477057209-611910dfb135?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1625860191460-10a66c7384fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    ],
    description:
      'A comprehensive brand identity system for a luxury lifestyle brand, blending minimalist geometry with warm gold accents to evoke exclusivity and refinement. The visual language speaks to a globally-minded, culturally discerning clientele seeking authenticity over spectacle.',
    challenge:
      'Creating a visual language that communicates luxury without ostentation, resonating with a discerning, globally-minded clientele who rejects conventional status symbols.',
    solution:
      'Developed a restrained palette anchored in champagne and obsidian, paired with a custom monogram system and precise spatial guidelines that translate seamlessly across all brand touchpoints.',
  },
  {
    id: 'echo',
    title: 'Echo',
    subtitle: 'Editorial Design System',
    category: 'Editorial',
    year: '2024',
    client: 'Echo Magazine',
    role: 'Art Director',
    tags: ['Typography', 'Layout', 'Print'],
    coverImage:
      'https://images.unsplash.com/photo-1669909625629-c341fa2d2822?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    galleryImages: [
      'https://images.unsplash.com/photo-1759563874667-73fd773d33d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1764258559785-6229d5f9e50e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    ],
    description:
      'A typographic exploration for an experimental art magazine, pushing the boundaries of grid systems and negative space to create a reading experience that challenges convention and rewards close attention.',
    challenge:
      'Designing a publication system flexible enough for diverse content while maintaining a coherent editorial voice and visual rhythm.',
    solution:
      'Created a modular grid system with intentional rule-breaking, using oversized typographic elements as both navigational and decorative anchors.',
  },
  {
    id: 'forma',
    title: 'Forma',
    subtitle: 'Product Visual Identity',
    category: 'Product',
    year: '2023',
    client: 'Forma Objects',
    role: 'Lead Designer',
    tags: ['Product', 'Photography', 'Visual Identity'],
    coverImage:
      'https://images.unsplash.com/photo-1625860191460-10a66c7384fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    galleryImages: [
      'https://images.unsplash.com/photo-1704040686428-7534b262d0d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1764588037085-a78240016f8b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    ],
    description:
      'Visual identity and product photography direction for a premium home objects brand, communicating the tactile quality of handcrafted items through refined composition and controlled natural lighting.',
    challenge:
      'Translating the physical beauty of handcrafted objects into a two-dimensional visual language that captures texture, weight, and craftsmanship.',
    solution:
      'Developed a photography system using controlled natural light and minimal backgrounds to create a consistent, elevated product narrative.',
  },
  {
    id: 'orin',
    title: 'Orin',
    subtitle: 'Spatial Identity',
    category: 'Environmental',
    year: '2023',
    client: 'Orin Collective',
    role: 'Creative Director',
    tags: ['Wayfinding', 'Environmental', 'Identity'],
    coverImage:
      'https://images.unsplash.com/photo-1704040686428-7534b262d0d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    galleryImages: [
      'https://images.unsplash.com/photo-1764588037085-a78240016f8b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1669909625629-c341fa2d2822?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    ],
    description:
      'A spatial identity system for a curated contemporary art space, where signage, materials, and typographic elements create an immersive environment that complements rather than competes with the art on view.',
    challenge:
      'Creating a spatial identity strong enough to frame diverse artworks without competing with them — supporting the gallery experience while maintaining institutional presence.',
    solution:
      'Adopted an ultra-minimal approach using raw materials and precise typographic placement, letting architectural space and negative space do the communicative work.',
  },
  {
    id: 'pulse',
    title: 'Pulse',
    subtitle: 'Motion & Digital Experience',
    category: 'Motion',
    year: '2024',
    client: 'Pulse Creative',
    role: 'Motion Designer',
    tags: ['Motion', 'Digital', 'Interactive'],
    coverImage:
      'https://images.unsplash.com/photo-1764258559785-6229d5f9e50e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    galleryImages: [
      'https://images.unsplash.com/photo-1669909625629-c341fa2d2822?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1606477057209-611910dfb135?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    ],
    description:
      'A motion identity and digital experience for a creative agency, where fluid transitions and kinetic typography establish a dynamic brand personality across all digital touchpoints.',
    challenge:
      'Developing motion guidelines that feel alive and expressive while remaining system-consistent and production-feasible.',
    solution:
      'Defined a motion grammar based on spring physics and organic easing curves, ensuring every animation feels physically grounded rather than mechanically interpolated.',
  },
  {
    id: 'vogue-nuit',
    title: 'Vogue Nuit',
    subtitle: 'Fashion Editorial Campaign',
    category: 'Editorial',
    year: '2023',
    client: 'Vogue Nuit',
    role: 'Art Director',
    tags: ['Fashion', 'Editorial', 'Campaign'],
    coverImage:
      'https://images.unsplash.com/photo-1606477057209-611910dfb135?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    galleryImages: [
      'https://images.unsplash.com/photo-1759563874667-73fd773d33d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      'https://images.unsplash.com/photo-1625860191460-10a66c7384fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    ],
    description:
      "Art direction and editorial layout for Vogue Nuit's seasonal campaign, merging architectural elements with fashion photography to create a mood of nocturnal elegance and quiet power.",
    challenge:
      "Establishing a distinctive visual mood that honours fashion's tradition while injecting a contemporary, minimalist sensibility.",
    solution:
      'Used deep negative space, oblique typographic placements, and a restrained colour palette to create tension between darkness and light — echoing the nocturnal theme.',
  },
];

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, Service, Testimonial, AestheticPreset, EstimateSection } from './types';

export const PROJECTS: Project[] = [
  {
    id: 'sadashivanagar-penthouse',
    title: 'Sadashivanagar Penthouse',
    subtitle: 'Imperial Modernist Sanctuary',
    location: 'Sadashivanagar, Bangalore',
    year: '2025',
    scope: 'Full Architecture & Interior Execution',
    areaSqFt: 6200,
    featured: true,
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1600&q=80',
    concept: 'A majestic exploration of dark Grigio Carnico marble, custom brushed-brass trim work, and raw concrete textures, balanced by soaring floor-to-ceiling panoramic glass to merge the indoor living space with spectacular Bangalore sunset foliage.',
    details: [
      'Italian Statuario floor slab inlays',
      'Fully customized automated brass and timber privacy louvers',
      'Acoustically micro-perforated ceiling panels',
      'Dornbracht luxury bathroom fittings throughout',
      'Concealed double-island modular gourmet kitchen'
    ]
  },
  {
    id: 'indiranagar-duplex',
    title: 'Indiranagar Urban Villa',
    subtitle: 'Warm Minimalist Duplex',
    location: 'Indiranagar, Bangalore',
    year: '2026',
    scope: 'Bespoke Turnkey Interiors',
    areaSqFt: 4500,
    featured: true,
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1618219910991-8316dfdecba4?auto=format&fit=crop&w=1600&q=80',
    concept: 'A soothing escape nestled in the heart of Bangalore. This space employs hand-rubbed French oak paneling, micro-cement walls, and architectural cove light profiles that create a serene, floating sensation throughout the day.',
    details: [
      'Seamless micro-cement floor finishes',
      'Floating staircase suspended by structural steel tension rods',
      'Integrated hidden storage integrated into fluted panels',
      'Curated handmade ceramic lighting pendants',
      'Triple-glazed sound dampening glass partitions'
    ]
  },
  {
    id: 'koramangala-villa',
    title: 'Koramangala Smart Estate',
    subtitle: 'Futuristic Luxury Smart Home',
    location: 'Koramangala, Bangalore',
    year: '2025',
    scope: 'Interior Design & Lighting Architecture',
    areaSqFt: 5800,
    featured: true,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=80',
    concept: 'Where advanced intelligent tech disappears into absolute luxury. Fully customized home automation controls lighting temperature, adaptive acoustic soundscapes, and motorized fluted solid-wood panels that revolve to hide home theaters.',
    details: [
      'Lutron smart architectural dimming matrix',
      'Bowers & Wilkins custom integrated ceiling audio',
      'Pivoting 10-foot tall solid teak main entrance pivot door',
      'Engineered American Walnut flooring planks',
      'Climate-controlled temperature glass-enclosed wine wall'
    ]
  },
  {
    id: 'lavelle-road-residence',
    title: 'Lavelle Heritage Suite',
    subtitle: 'Neoclassical Heritage Penthouse',
    location: 'Lavelle Road, Bangalore',
    year: '2025',
    scope: 'Renovation & Complete Bespoke Curation',
    areaSqFt: 3800,
    featured: false,
    image: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=1600&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1600&q=80',
    concept: 'An elegant dialogue between heritage details and contemporary minimalism. High-profile decorative plaster moldings reflect grand Bangalore colonial architecture, brought into the modern era with sleek iron castings and architectural lighting.',
    details: [
      'Hand-crafted plaster ceiling moldings by heritage plaster-smiths',
      'Stark contrast iron frames and customized sliding doors',
      'Imported Belgian crystal chandeliers paired with sharp track light accents',
      'Arabescato Corchia marble kitchen countertops',
      'Silk wallpaper linings in private lounge bays'
    ]
  },
  {
    id: 'whitefield-residence',
    title: 'Whitefield Urban Canopy',
    subtitle: 'Sleek Botanical Penthouse',
    location: 'Whitefield, Bangalore',
    year: '2026',
    scope: 'Interactive Landscape & Interior Integration',
    areaSqFt: 3400,
    featured: false,
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80',
    concept: 'Designed for a prominent tech leader. This home uses double-height glass volumes connected with self-watering interior tropical moss statement walls, creating a lush private biome contrasted with structured charcoal metals.',
    details: [
      'Automated custom smart vertical botanical garden wall',
      'Rimadesio-style sleek slide-to-hide glass walls',
      'Premium dark slate stone cladding with texture matching',
      'Double-cantilevered custom walnut home office workspace',
      'Integrated organic floor heating channels'
    ]
  }
];

export const SERVICES: Service[] = [
  {
    id: 'space-planning',
    number: '01',
    title: 'Spatial Masterplanning',
    description: 'Deconstructing conventional floorplans to generate dramatic pathways, majestic sights, and dynamic volumes custom tailored to the rhythm of high-end Bangalore living.',
    fullDetails: [
      'Ergonomic circulation study and light mapping',
      'Structural volume adjustment suggestions',
      '3D spatial volumetric blockings',
      'Micro-climate interior pathway orientation',
      'Electrical and intelligent grid design routing'
    ],
    image: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'bespoke-furniture',
    number: '02',
    title: 'Bespoke Furniture Curation',
    description: 'We do not decorate; we sculpt. Tailor-made Italian leather seating, sculptural solid timber tables, and imported stone structures designed specifically for each corner.',
    fullDetails: [
      'Sourcing directly from hand-selected Italian and local ateliers',
      'Custom sizing, fabric selection, and ergonomic foam formulations',
      'Exclusive marble and metal alloy selection for coffee tables and consoles',
      'Unique bespoke leather upholstery with hand-embroidered details',
      'Precision acoustic properties matching for soft lounge pieces'
    ],
    image: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'architectural-lighting',
    number: '03',
    title: 'Theatrical Lighting Architecture',
    description: 'Lighting is our secret paint. We craft specialized layers of invisible micro-track illumination, custom soft-focused ambient glow profiles, and programmable dimming grids.',
    fullDetails: [
      'Full daylight angle simulations throughout seasonal shifts',
      'Concealed warm LED linear channels featuring 2400K-3000K tunable range',
      'Precision low-glare laser spot luminaires pointing at featured artworks',
      'Preset smart-scene automation (Dusk, Dinner, Gallery, Midnight)',
      'Exterior landscaped terrace theatrical up-light integration'
    ],
    image: 'https://images.unsplash.com/photo-1565538810844-1e03941a666e?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'smart-acoustic',
    number: '04',
    title: 'Smart Automation & Acoustics',
    description: 'Seamless integration of hidden smart architecture. Motorized silent panellings, smart ambient heat control, and acoustic decoupling that ensures absolute peace inside.',
    fullDetails: [
      'Whisper-quiet motorized window treatment profiles',
      'Acoustic wall paneling featuring engineered luxury fabrics',
      'Disclosed smart control hubs tucked safely in minimal service cabinets',
      'Customized indoor air purification and thermal grid zoning integration',
      'Integrated smart mirrors with custom dynamic informational overlays'
    ],
    image: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'turnkey-execution',
    number: '05',
    title: 'turnkey Mastercraft Execution',
    description: 'The golden core of The Karighars. Rest easy while our premier build team coordinates, imports materials, and supervises every millimeter of your villa construction.',
    fullDetails: [
      'End-to-end procurement and global import customs management',
      'Rigorous daily site photography and supervisor reporting',
      'Millimeter-exact tile layout planning and laser levelling',
      '2-year comprehensive craftsmanship structural warranty support',
      'Deep post-project white-glove dustless site sanitation'
    ],
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=600&q=80'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    clientName: 'Aditya & Anjali Deshpande',
    designation: 'Tech Founder & Venture Capitalist',
    location: 'Sadashivanagar, Bangalore',
    quote: "The Karighars transformed our estate into an absolute cinematic sanctuary. Their dedication to perfect marble vein matching and beautiful invisible wall-integrated storage exceeded anything we have seen globally. It is an Awwwards-level design built for daily luxury living.",
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80'
  },
  {
    id: 't2',
    clientName: 'Dr. Srinivas Rao',
    designation: 'Director of Neurosciences',
    location: 'Lavelle Road, Bangalore',
    quote: "Working with their design director was like collaborating with an artist who understands structural engineering inside-out. The lighting scheme in our central double-height living lounge changes everything. It creates a serene warm calm as soon as the sun goes down.",
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=120&q=80'
  },
  {
    id: 't3',
    clientName: 'Meera Sen',
    designation: 'Luxury Resort Architect & Writer',
    quote: "As an architect, my expectation levels are notoriously high. The Karighars met them at every front. Their turn-key execution of the micro-cement finishes and custom steel custom staircases on our Indiranagar project is completely flawless. Highly recommended.",
    location: 'Indiranagar, Bangalore',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80'
  }
];

export const AESTHETIC_PRESETS: AestheticPreset[] = [
  {
    id: 'imperial-modernist',
    name: 'Imperial Modernist',
    tagline: 'High Contrast, Sculptural & Noble',
    description: 'A striking mixture of dramatic Grigio Carnico dark marble slabs, brushed champagne-brass accents, and highly polished quartz. Designed for grand double-height spaces.',
    primaryMaterial: 'Grigio Carnico Marble',
    accentMaterial: 'Brushed Champagne Brass',
    lightingVibe: 'Theatrical direct spotlights & backlit glowing stone arches',
    heroImage: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=1200&q=80',
    colorPalette: ['#111111', '#1e1d1a', '#c2a87e', '#f4ebd9', '#ffffff']
  },
  {
    id: 'warm-minimalist',
    name: 'Warm Minimalist',
    tagline: 'Soothed, Earthy & Infinite',
    description: 'Earthy plaster textures, smooth limestone, raw linen cushions, and soft light-refracting sand accents. Creates a peaceful, quiet, highly focused sanctuary.',
    primaryMaterial: 'Honed Jura Limestone',
    accentMaterial: 'Solid White French Oak',
    lightingVibe: 'Extremely diffused architectural warm cove LEDs and sunlight refractions',
    heroImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
    colorPalette: ['#1e1c19', '#3e3935', '#ccbda8', '#eae3d5', '#fcfbfa']
  },
  {
    id: 'brutalist-noir',
    name: 'Brutalist Noir',
    tagline: 'Bold, Monolithic, Raw & Pure',
    description: 'Textured concrete shutterings, sandblasted charcoal sheet metals, and raw massive timber blocks. Stark geometry that celebrates absolute shape structural honesty.',
    primaryMaterial: 'Board-formed Concrete',
    accentMaterial: 'Acid-etched Hot-rolled Steel',
    lightingVibe: 'Sharp precision downlights and linear ground-recessed accent glow channels',
    heroImage: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&q=80',
    colorPalette: ['#080808', '#222222', '#555555', '#999999', '#dddddd']
  },
  {
    id: 'neoclassical-elite',
    name: 'Neoclassical Elite',
    tagline: 'Time-honored proportions with modern poise',
    description: 'Elegant fluted walnut structures, delicate white Calacatta Gold marbles, and delicate metallic glass details. Reimagining the majestic heritage of colonial Bangalore estates.',
    primaryMaterial: 'Calacatta Gold Quartzite',
    accentMaterial: 'Revolved Fluted Solid Walnut',
    lightingVibe: 'Custom handcrafted warm glass orb pendants paired with ambient warm washes',
    heroImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    colorPalette: ['#1a1511', '#2c221a', '#dccdb6', '#efe9dd', '#ffffff']
  }
];

export const ESTIMATE_SECTIONS: EstimateSection[] = [
  {
    id: 'living-lounge',
    name: 'Living & Lounge Volume',
    description: 'The master greeting room, high-contrast framing, custom marble back walls, and integrated illumination.',
    options: [
      {
        id: 'living-executive',
        label: 'Executive Royal Lounge',
        pricePerSqFt: 1800,
        details: 'Hand-rubbed marble back cladding, dynamic hidden wall-cabinets, customized fluted walnut columns.',
        premiumMaterial: 'Staturio Italian Inlay'
      },
      {
        id: 'living-minimal',
        label: 'Floating Minimal Salon',
        pricePerSqFt: 1300,
        details: 'Premium micro-cement walls, built-in floating platform seating, architectural cove lighting.',
        premiumMaterial: 'Honed Limestone Slate'
      },
      {
        id: 'living-heritage',
        label: 'Heritage Colonial Great Room',
        pricePerSqFt: 2200,
        details: 'Double molding plaster crafts, solid teak flooring trims, acoustic wall fabric panels.',
        premiumMaterial: 'Classic Arabescato Marble'
      }
    ]
  },
  {
    id: 'gourmet-kitchen',
    name: 'Gourmet Kitchen Architectural Layout',
    description: 'Concealed storage doors, heavy dual-islands, premium automated drawers, and luxury venting.',
    options: [
      {
        id: 'kitchen-monolith',
        label: 'Continuous Quartzite Monolith',
        pricePerSqFt: 2500,
        details: 'Seamless miter-folded island countertop, motorized handleless pantry, glass climate cellar.',
        premiumMaterial: 'Calacatta Gold Quartzite'
      },
      {
        id: 'kitchen-stealth',
        label: 'Obsidian Matte Stealth Space',
        pricePerSqFt: 1900,
        details: 'Anodized black doors, integrated ceramic work surface, custom venting extraction.',
        premiumMaterial: 'Matte Charcoal Porcelain'
      }
    ]
  },
  {
    id: 'master-suite',
    name: 'Master Suite Sanctuary',
    description: 'Custom acoustic bed headings, integrated luxury walk-in wardrobes, and elegant spa washrooms.',
    options: [
      {
        id: 'suite-presidential',
        label: 'Supreme Imperial Chamber',
        pricePerSqFt: 2100,
        details: 'Double leather headboard padding, fully customized tinted glass walk-in wardrobe, integrated vanity.',
        premiumMaterial: 'Imported Alcantara & Tinted Glass'
      },
      {
        id: 'suite-quiet',
        label: 'Silent Oak Wellness Suite',
        pricePerSqFt: 1550,
        details: 'Diffused light backboards, acoustic solid wood timber wall layers, natural plaster trims.',
        premiumMaterial: 'Earthy Plank Oak'
      }
    ]
  },
  {
    id: 'home-intelligence',
    name: 'Intelligent Automation Systems',
    description: 'Cove light tuning matrices, invisible acoustic speakers, climate integrations.',
    options: [
      {
        id: 'smart-absolute',
        label: 'Absolute Smart Grid (Lutron + B&W)',
        pricePerSqFt: 600,
        details: 'Full adaptive scene switches, absolute invisible audio ceilings, climate sensor zones.',
        premiumMaterial: 'Tunable Smart Lighting LED'
      },
      {
        id: 'smart-essential',
        label: 'Sleek Aesthetic Control Plus',
        pricePerSqFt: 350,
        details: 'Motorized drape systems, smart voice integration hubs, integrated dimming dials.',
        premiumMaterial: 'Smart Dimmer Nodes'
      }
    ]
  }
];

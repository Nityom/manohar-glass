export const navigation = [
  ['Home', '#home'],
  ['Gallery', '#gallery'],
  ['Collections', '#collections'],
  ['Craftsmanship', '#craftsmanship'],
  ['About', '#about'],
  ['Contact', '#contact'],
] as const;

export const collections = [
  {
    id: 'decorative-glass', title: 'Decorative Glass', image: 'decorative', alt: 'Bronze-framed fluted glass partitions in a stone corridor',
    text: 'Let light through while giving a room its own character, from softly etched patterns to custom printed surfaces.',
    services: ['Etching Work', 'Decorative Mandir Glass', 'Digital Printing (UV)'],
  },
  {
    id: 'reflections', title: 'Reflections', image: 'mirror', alt: 'An asymmetrical designer mirror above a travertine vanity',
    text: 'Custom mirrors shaped and finished to bring more light, depth and definition to a room.',
    services: ['Designer Mirrors', 'Custom Decorative Mirrors'],
  },
  {
    id: 'strength-precision', title: 'Strength & Precision', image: 'precision', alt: 'A clear glass balustrade on a contemporary staircase',
    text: 'Toughened glass cut and fitted for partitions, doors and other everyday applications.',
    services: ['Toughened Glass', 'Toughened Glass Fitting'],
  },
  {
    id: 'interior-hardware', title: 'Interior Hardware', image: 'hardware', alt: 'Brushed bronze shower fittings mounted to a glass enclosure',
    text: 'The fittings that make cabinetry, kitchen accessories and bathroom glass work together.',
    services: ['Furniture Hardware Fitting', 'Kitchen Accessories', 'Bathroom Accessories'],
  },
  {
    id: 'windows-openings', title: 'Windows & Openings', image: 'windows', alt: 'A charcoal-framed corner window overlooking a garden',
    text: 'Aluminium and UPVC windows sized for your opening and suited to the way you use the space.',
    services: ['Aluminium Windows', 'UPVC Windows'],
  },
] as const;

export const finishes = [
  { name: 'Clear', title: 'Clear glass', text: 'Clean transmission and sharp, polished edges keep the view uninterrupted.', color: '#edf7f4', roughness: .045, transmission: 1, metalness: 0, dispersion: .1 },
  { name: 'Frosted', title: 'Frosted glass', text: 'A softened surface lets daylight through and brings privacy to the space beyond.', color: '#ecf0e9', roughness: .47, transmission: .89, metalness: 0, dispersion: .03 },
  { name: 'Etched', title: 'Etched glass', text: 'Fine engraved lines catch the light while quieter areas preserve transparency.', color: '#e6f2e7', roughness: .18, transmission: .98, metalness: 0, dispersion: .05 },
  { name: 'Smoked', title: 'Smoked glass', text: 'A neutral charcoal tint adds depth and softens the view through the glass.', color: '#625e58', roughness: .1, transmission: .92, metalness: 0, dispersion: .08 },
  { name: 'Textured', title: 'Textured glass', text: 'Raised flutes scatter reflections and give the panel a rhythm that changes with the angle.', color: '#d7e9e4', roughness: .15, transmission: .98, metalness: 0, dispersion: .1 },
  { name: 'UV Printed', title: 'UV printed glass', text: 'Colour and pattern sit on the glass surface, leaving selected areas transparent.', color: '#e8d6ad', roughness: .14, transmission: .91, metalness: 0, dispersion: .05 },
  { name: 'Mirror', title: 'Mirror finish', text: 'A reflective backing returns an image of the room and redirects light into it.', color: '#e8e9e5', roughness: .055, transmission: 0, metalness: 1, dispersion: 0 },
] as const;

export const craft = [
  { name: 'Cutting', image: 'cutting', alt: 'A gloved hand guiding a glass sheet through a glassworking machine', text: 'Each sheet is cut to the dimensions and shape the design requires.' },
  { name: 'Edging & Polishing', image: 'edges', alt: 'Close-up of layered polished glass edges', text: 'Edges are refined and polished for a clean finish and a comfortable feel.' },
  { name: 'Designing & Finishing', image: 'etched', alt: 'Light filtering through curved lines in an etched glass partition', text: 'Etching, surface treatments and UV printing bring the chosen pattern to the glass.' },
  { name: 'Fitting & Installation', image: 'hardware', alt: 'A bronze hinge securing a precision-fitted glass panel', text: 'Glass and fittings are aligned and finished to suit the opening and the way it will be used.' },
] as const;

export const gallery = [
  { title: 'Etched Partitions', image: 'etched', alt: 'Etched lines on a frosted glass room divider' },
  { title: 'Designer Mirrors', image: 'mirror-detail', alt: 'Sculptural oval mirror on dark architectural plaster' },
  { title: 'UV Printed Glass', image: 'printed', alt: 'Printed botanical pattern on a dark kitchen glass backsplash' },
  { title: 'Glass Shower Fittings', image: 'shower', alt: 'Clear shower screen with minimal fittings in a limestone bathroom' },
  { title: 'Decorative Glass', image: 'louvres', alt: 'Layered tinted glass louvres with light streaming through them' },
  { title: 'Aluminium & UPVC Windows', image: 'windows', alt: 'Dark-framed living room corner window looking out to a garden' },
] as const;

export const email = 'mohanglassdecor1999@gmail.com';
export const whatsApp = 'https://wa.me/919422141442';
export const showroom = 'Near Gandhi Hospital, Bachelor Road, Wardha, Maharashtra';
export const workshop = 'Near Lingi Mandir, Dhantoli Chowk, Wardha, Maharashtra';

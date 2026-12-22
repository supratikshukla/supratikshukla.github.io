/* Everything you are likely to edit lives here.
   Add a website: copy a line, change it, and drop a 640x400 picture in /thumbs.
   The 3D street and the shop windows are both built from this list. */

const SITE_ROOT = 'https://supratik-work.netlify.app/';

const KINDS = {
  food: 'Food and drink',
  stay: 'Health and travel',
  space: 'Design and property',
  goods: 'Luxury goods',
  tech: 'Tech and services'
};

/* name, what it is, folder on the site, accent colour, wall colour, kind, rooftop ornament (optional) */
const WEBSITES = [
  ['FORGE Athletic Club', 'Athletic training', '01-gym-ironforge', '#e5342b', '#26262b', 'stay', 'dumbbell'],
  ['Kaffa & Co. Roasters', 'Coffee roastery', '02-cafe-brewhaus', '#7a4e2d', '#f3ead9', 'food', 'cup'],
  ['The Aurelius Villa & Suites', 'Lake Como hotel', '03-hotel-aurelius', '#b98f4e', '#3a342a', 'stay'],
  ['NEXUS Architectural Properties', 'Modernist real estate', '04-realestate-nexus', '#2b2b2b', '#ffffff', 'space'],
  ['EMBER Gastronomie', 'Woodfire restaurant', '05-restaurant-ember', '#d3561d', '#2a211c', 'food', 'flame'],
  ['Serenova Wellness Retreat', 'Thermal spa', '06-spa-serenova', '#7c9a74', '#eef0e2', 'stay'],
  ['Prescott & Partners', 'Commercial law firm', '07-lawfirm-prescott', '#c49a4a', '#1d2b49', 'tech', 'columns'],
  ['Lumen Photography Studio', 'Editorial photography', '08-photography-lumen', '#f2b632', '#2b2b2b', 'space', 'camera'],
  ['VELOX Runtime Platform', 'GPU inference platform', '09-techstartup-velox', '#3b6cff', '#17181d', 'tech', 'antenna'],
  ['MAISON NOIR', 'Tailoring house', '10-fashion-maisonnoir', '#3b332c', '#efe9df', 'goods'],
  ['PearlSmile Dental Care', 'Cosmetic dentistry', '11-dental-pearlsmile', '#0e7bf5', '#e6f3ff', 'stay', 'tooth'],
  ['Arkos Architecture Studio', 'Sustainable architecture', '12-architecture-arkos', '#e8312a', '#e9e5dc', 'space'],
  ['Wanderlux Bespoke Travel', 'Private expeditions', '13-travel-wanderlux', '#12bfb2', '#12384a', 'stay', 'balloon'],
  ['Crescendo Music Academy', 'Music conservatory', '14-music-crescendo', '#8b5cf6', '#251a3d', 'tech', 'bars'],
  ['PawHaven Veterinary Hospital', 'Vet and pet spa', '15-petcare-pawhaven', '#f97316', '#fff0df', 'stay', 'dog'],
  ['Apex Motors Hypercars', 'Hypercar atelier', '16-automotive-apex', '#c4122e', '#1d1a1c', 'goods', 'car'],
  ['VALKYRIE Esports Arena', 'Esports organisation', '17-gaming-valkyrie', '#12c853', '#14211a', 'tech', 'antenna'],
  ['Chocolat & Co. Pâtisserie', 'Parisian pâtisserie', '18-bakery-chocolat', '#c58a78', '#fdf0ea', 'food', 'cake'],
  ['PRISM 3D Design Studio', 'WebGL design agency', '19-agency-prism', '#d6248f', '#26142b', 'space', 'prism'],
  ['NOVA Autonomous Wealth', 'Private neo-bank', '20-fintech-nova', '#0cc98a', '#10231f', 'tech', 'coin'],
  ['ORION Spaceports', 'Orbital launch vehicles', '21-space-orion', '#38bdf8', '#1b2130', 'tech', 'rocket'],
  ['VESPER Genève', 'Swiss watchmaker', '22-horology-vesper', '#a67c3a', '#2c271f', 'goods', 'clock'],
  ['Atelier Nord', 'Interior design', '23-interior-atelier', '#a8937a', '#f1ede4', 'space'],
  ['Islay Reserve Casks', 'Single cask whisky', '24-distillery-islay', '#b8742a', '#2b241b', 'food', 'barrel'],
  ['Nautica Monaco', 'Superyacht brokerage', '25-yachting-monaco', '#1e9be0', '#16233a', 'stay', 'boat'],
  ['Kinesis Dynamics', 'Humanoid robotics', '26-robotics-kinesis', '#22b455', '#1a201c', 'tech', 'robot'],
  ['Aethel Optics Wetzlar', 'Lenses and rangefinders', '27-optics-leica', '#e11d48', '#f4f4f4', 'goods', 'camera'],
  ['Galerie Von Berg', 'Contemporary sculpture', '28-artgallery-moma', '#7d7d86', '#fafafa', 'space', 'statue'],
  ["Maison L'Hiver", 'Botanical perfumery', '29-perfumery-botanica', '#8f8a5e', '#f2eee2', 'goods', 'bottle'],
  ['Kronos Acoustics', 'Valve hi-fi', '30-audio-soundstage', '#e0a030', '#1c1a18', 'goods', 'horn']
];

/* name, role, ground colour of its little island */
const NETWORKS = [
  ['ArialMC', 'Owner', 'grass'],
  ['AnimeMC', 'Owner', 'blossom'],
  ['Mythical Network', 'Owner', 'violet'],
  ['Arctic Network', 'Founder', 'snow'],
  ['Amplified Network', 'Manager', 'grass'],
  ['Naivedya Hometown', 'Manager', 'wheat'],
  ['FlameMC', 'Manager and developer', 'lava'],
  ['SparkMC', 'Developer', 'honey'],
  ['HarvestMC', 'Senior moderator', 'wheat'],
  ['Fire Network', 'Senior moderator', 'lava'],
  ['Minepuff', 'Moderator', 'blossom'],
  ['GoofyMC', 'Moderator', 'grass'],
  ['FrozenMC', 'Moderator', 'snow'],
  ['FrostPvP', 'Helper', 'snow'],
  ['InfernalMC', 'Helper', 'lava'],
  ['CandleMC', 'Helper', 'honey'],
  ['BeePvP', 'Helper', 'honey'],
  ['GlobalMC', 'Helper', 'grass'],
  ['Global Tierlist', 'Helper', 'stone'],
  ['SpaceXMC', 'Staff', 'stone'],
  ['Cubix Host', 'Staff', 'violet'],
  ['StoneMC', 'Staff', 'stone']
];

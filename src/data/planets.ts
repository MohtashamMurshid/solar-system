export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export interface PlanetDetail {
  overview: string;
  facts: { label: string; value: string }[];
  timeline: TimelineEvent[];
}

export interface Planet {
  id: string;
  name: string;
  distance: string;
  color: string;
  radius: number;
  description: string;
  detail: PlanetDetail;
}

/**
 * Ordered from outermost (Pluto) to innermost (Mercury).
 * This is the UI order used for the sidebar and active index.
 */
export const PLANETS: Planet[] = [
  {
    id: 'pluto',
    name: 'PLUTO',
    distance: '39.5 AU',
    color: '#8B7355',
    radius: 30,
    description:
      'ONCE CONSIDERED THE NINTH PLANET, PLUTO IS A DWARF PLANET IN THE KUIPER BELT. IT HAS A COMPLEX SURFACE WITH MOUNTAINS OF WATER ICE.',
    detail: {
      overview:
        'Pluto is a complex and mysterious world with towering mountains made of water ice, vast frozen plains of nitrogen ice, and a thin atmosphere that expands and collapses as it moves closer to and farther from the Sun. Discovered in 1930, Pluto was considered the ninth planet for 76 years before being reclassified as a dwarf planet. Its largest moon, Charon, is so big relative to Pluto that the two are sometimes referred to as a double planet system. The heart-shaped region on its surface, informally named Tombaugh Regio, captured the world\'s imagination when revealed by the New Horizons spacecraft in 2015.',
      facts: [
        { label: 'Diameter', value: '2,377 km' },
        { label: 'Orbital Period', value: '248 years' },
        { label: 'Surface Temp', value: '-230°C' },
        { label: 'Moons', value: '5' },
        { label: 'Type', value: 'Dwarf Planet' },
        { label: 'Day Length', value: '6.4 Earth days' },
      ],
      timeline: [
        { year: '1930', title: 'Discovery', description: 'Clyde Tombaugh discovers Pluto at the Lowell Observatory in Arizona, marking the first discovery of a trans-Neptunian object.' },
        { year: '1978', title: 'Charon Found', description: 'James Christy discovers Pluto\'s largest moon, Charon, revealing the dwarf planet is part of a binary system.' },
        { year: '1988', title: 'Atmosphere Detected', description: 'Stellar occultation observations confirm Pluto has a thin nitrogen atmosphere.' },
        { year: '2006', title: 'Reclassification', description: 'The International Astronomical Union reclassifies Pluto as a dwarf planet, sparking widespread debate.' },
        { year: '2015', title: 'New Horizons Flyby', description: 'NASA\'s New Horizons spacecraft makes its closest approach, revealing Pluto\'s heart-shaped plains and ice mountains in stunning detail.' },
      ],
    },
  },
  {
    id: 'neptune',
    name: 'NEPTUNE',
    distance: '30.06 AU',
    color: '#274687',
    radius: 30,
    description:
      'DARK, COLD, AND WHIPPED BY SUPERSONIC WINDS, ICE GIANT NEPTUNE IS THE EIGHTH AND MOST DISTANT PLANET IN OUR SOLAR SYSTEM.',
    detail: {
      overview:
        'Neptune is the windiest planet in the solar system, with jet streams reaching speeds of 2,100 km/h — faster than the speed of sound on Earth. This deep blue ice giant is invisible to the naked eye and was the first planet found through mathematical prediction rather than direct observation. Its largest moon, Triton, orbits in the opposite direction of Neptune\'s rotation, suggesting it was captured from the Kuiper Belt. Neptune\'s magnetic field is oddly tilted 47 degrees from its rotational axis and offset from its center, creating a wildly asymmetric magnetosphere.',
      facts: [
        { label: 'Diameter', value: '49,528 km' },
        { label: 'Orbital Period', value: '165 years' },
        { label: 'Surface Temp', value: '-214°C' },
        { label: 'Moons', value: '16' },
        { label: 'Rings', value: '5 main rings' },
        { label: 'Day Length', value: '16.1 hours' },
      ],
      timeline: [
        { year: '1846', title: 'Discovery', description: 'Johann Galle observes Neptune based on predictions by Urbain Le Verrier and John Couch Adams — the first planet found by mathematics.' },
        { year: '1846', title: 'Triton Discovered', description: 'Just 17 days after Neptune\'s discovery, William Lassell finds Triton, its largest moon.' },
        { year: '1984', title: 'Rings Confirmed', description: 'Ground-based stellar occultation observations confirm the presence of ring arcs around Neptune.' },
        { year: '1989', title: 'Voyager 2 Flyby', description: 'Voyager 2 makes its closest approach, revealing the Great Dark Spot, supersonic winds, and geysers on Triton.' },
        { year: '2011', title: 'First Full Orbit', description: 'Neptune completes its first full orbit since its discovery in 1846.' },
      ],
    },
  },
  {
    id: 'uranus',
    name: 'URANUS',
    distance: '19.18 AU',
    color: '#82b3d1',
    radius: 30,
    description:
      'URANUS IS THE SEVENTH PLANET FROM THE SUN. IT HAS THE THIRD-LARGEST PLANETARY RADIUS AND FOURTH-LARGEST PLANETARY MASS.',
    detail: {
      overview:
        'Uranus is the strangest planet in our solar system. Tilted on its side at 98 degrees, it essentially rolls around the Sun like a ball. This extreme axial tilt means its poles experience 42 years of continuous sunlight followed by 42 years of darkness. Its pale cyan color comes from methane in its atmosphere, which absorbs red light. Unlike the other gas giants, Uranus radiates very little heat — its interior is remarkably cold. The planet has a faint ring system and 27 known moons, all named after characters from the works of Shakespeare and Alexander Pope.',
      facts: [
        { label: 'Diameter', value: '51,118 km' },
        { label: 'Orbital Period', value: '84 years' },
        { label: 'Surface Temp', value: '-224°C' },
        { label: 'Moons', value: '27' },
        { label: 'Axial Tilt', value: '97.8°' },
        { label: 'Day Length', value: '17.2 hours' },
      ],
      timeline: [
        { year: '1781', title: 'Discovery', description: 'William Herschel discovers Uranus with a telescope — the first planet found in modern times, doubling the known size of the solar system.' },
        { year: '1787', title: 'First Moons', description: 'Herschel discovers Titania and Oberon, the two largest moons of Uranus.' },
        { year: '1977', title: 'Rings Discovered', description: 'James Elliot and colleagues discover the ring system of Uranus during a stellar occultation observation.' },
        { year: '1986', title: 'Voyager 2 Flyby', description: 'Voyager 2 flies within 81,500 km of Uranus, discovering 10 new moons and two new rings.' },
        { year: '2024', title: 'Flagship Mission Proposed', description: 'The planetary science decadal survey recommends a Uranus orbiter and probe as the highest-priority flagship mission.' },
      ],
    },
  },
  {
    id: 'saturn',
    name: 'SATURN',
    distance: '9.539 AU',
    color: '#e3cb8f',
    radius: 30,
    description:
      'ADORNED WITH A DAZZLING, COMPLEX SYSTEM OF ICY RINGS, SATURN IS UNIQUE IN OUR SOLAR SYSTEM. IT IS THE SECOND-LARGEST PLANET.',
    detail: {
      overview:
        'Saturn is the jewel of the solar system, instantly recognizable by its magnificent ring system that spans 282,000 km but is only about 10 meters thick in most places. Despite being the second-largest planet, Saturn is the least dense — it would float in water if you could find a bathtub large enough. Its atmosphere features a persistent hexagonal storm at the north pole, a six-sided jet stream with no known parallel in the solar system. Saturn\'s moon Titan has lakes of liquid methane and a thick nitrogen atmosphere, while tiny Enceladus shoots geysers of water ice from a subsurface ocean, making both prime targets in the search for extraterrestrial life.',
      facts: [
        { label: 'Diameter', value: '120,536 km' },
        { label: 'Orbital Period', value: '29.4 years' },
        { label: 'Surface Temp', value: '-178°C' },
        { label: 'Moons', value: '146' },
        { label: 'Ring Span', value: '282,000 km' },
        { label: 'Day Length', value: '10.7 hours' },
      ],
      timeline: [
        { year: '1610', title: 'First Observed', description: 'Galileo Galilei observes Saturn through a telescope but mistakes its rings for "ears" or companion bodies.' },
        { year: '1655', title: 'Titan & Rings', description: 'Christiaan Huygens discovers Saturn\'s largest moon Titan and correctly identifies the ring structure.' },
        { year: '1979', title: 'Pioneer 11 Flyby', description: 'Pioneer 11 becomes the first spacecraft to visit Saturn, discovering the F ring and the moon Epimetheus.' },
        { year: '2004', title: 'Cassini Arrives', description: 'The Cassini spacecraft enters Saturn orbit, beginning a 13-year mission of unprecedented discovery.' },
        { year: '2005', title: 'Huygens on Titan', description: 'The Huygens probe lands on Titan — the most distant landing ever achieved — revealing a world of methane lakes and rivers.' },
        { year: '2017', title: 'Grand Finale', description: 'Cassini dives between Saturn and its rings 22 times before deliberately plunging into the atmosphere, ending its historic mission.' },
      ],
    },
  },
  {
    id: 'jupiter',
    name: 'JUPITER',
    distance: '5.203 AU',
    color: '#c99b75',
    radius: 30,
    description:
      "JUPITER IS MORE THAN TWICE AS MASSIVE THAN THE OTHER PLANETS OF OUR SOLAR SYSTEM COMBINED. THE GIANT PLANET'S GREAT RED SPOT IS A CENTURIES-OLD STORM.",
    detail: {
      overview:
        'Jupiter is the king of planets — a gas giant so massive it contains more matter than all other planets combined. Its Great Red Spot is a storm larger than Earth that has been raging for at least 400 years, though it has been gradually shrinking over the past century. Jupiter acts as a cosmic vacuum cleaner, its immense gravity capturing or deflecting asteroids and comets that might otherwise threaten the inner solar system. The planet has a faint ring system and at least 95 known moons, including the four large Galilean moons: volcanic Io, icy Europa with its subsurface ocean, massive Ganymede (larger than Mercury), and heavily cratered Callisto.',
      facts: [
        { label: 'Diameter', value: '142,984 km' },
        { label: 'Orbital Period', value: '11.9 years' },
        { label: 'Surface Temp', value: '-110°C' },
        { label: 'Moons', value: '95' },
        { label: 'Mass', value: '318× Earth' },
        { label: 'Day Length', value: '9.9 hours' },
      ],
      timeline: [
        { year: '1610', title: 'Galilean Moons', description: 'Galileo discovers Io, Europa, Ganymede, and Callisto — proof that not everything orbits Earth, revolutionizing astronomy.' },
        { year: '1831', title: 'Great Red Spot Documented', description: 'Samuel Heinrich Schwabe makes early detailed observations of the Great Red Spot, a storm larger than Earth.' },
        { year: '1973', title: 'Pioneer 10 Flyby', description: 'Pioneer 10 becomes the first spacecraft to traverse the asteroid belt and fly past Jupiter.' },
        { year: '1979', title: 'Voyager Encounters', description: 'Voyager 1 and 2 reveal Jupiter\'s ring system, volcanic eruptions on Io, and the complexity of its atmosphere.' },
        { year: '1995', title: 'Galileo Orbiter', description: 'The Galileo spacecraft enters Jupiter orbit and deploys an atmospheric probe, studying the system for 8 years.' },
        { year: '2016', title: 'Juno Arrives', description: 'NASA\'s Juno spacecraft enters polar orbit to study Jupiter\'s interior, magnetic field, and polar cyclones.' },
      ],
    },
  },
  {
    id: 'mars',
    name: 'MARS',
    distance: '1.524 AU',
    color: '#c1440e',
    radius: 30,
    description:
      'MARS IS A DUSTY, COLD, DESERT WORLD WITH A VERY THIN ATMOSPHERE. THERE IS STRONG EVIDENCE MARS WAS - BILLIONS OF YEARS AGO - WETTER AND WARMER.',
    detail: {
      overview:
        'Mars, the Red Planet, has captivated human imagination for centuries. Its rusty color comes from iron oxide (rust) dust that covers its surface and fills its thin atmosphere. Mars is home to the solar system\'s tallest volcano, Olympus Mons (21 km high, nearly three times the height of Everest), and the deepest canyon, Valles Marineris (stretching 4,000 km). Evidence of ancient river valleys, lake beds, and mineral deposits that only form in water strongly suggest Mars once had a warmer, wetter past. Today, water ice exists at the poles and beneath the surface, fueling hopes that microbial life might once have — or might still — exist there.',
      facts: [
        { label: 'Diameter', value: '6,792 km' },
        { label: 'Orbital Period', value: '687 days' },
        { label: 'Surface Temp', value: '-60°C avg' },
        { label: 'Moons', value: '2' },
        { label: 'Gravity', value: '0.38× Earth' },
        { label: 'Day Length', value: '24h 37m' },
      ],
      timeline: [
        { year: '1877', title: 'Moons Discovered', description: 'Asaph Hall discovers Mars\'s two tiny moons, Phobos and Deimos, at the US Naval Observatory.' },
        { year: '1965', title: 'Mariner 4 Flyby', description: 'Mariner 4 captures the first close-up photographs of another planet, revealing a cratered, seemingly barren Mars.' },
        { year: '1971', title: 'First Orbiter', description: 'Mariner 9 becomes the first spacecraft to orbit another planet, mapping 85% of Mars\'s surface.' },
        { year: '1997', title: 'Sojourner Rover', description: 'Pathfinder lands on Mars with the Sojourner rover — the first wheeled vehicle on another planet.' },
        { year: '2012', title: 'Curiosity Lands', description: 'The Curiosity rover lands in Gale Crater and finds evidence that Mars once had conditions suitable for microbial life.' },
        { year: '2021', title: 'Ingenuity Flies', description: 'The Ingenuity helicopter achieves the first powered controlled flight on another planet, opening a new era of Mars exploration.' },
      ],
    },
  },
  {
    id: 'earth',
    name: 'EARTH',
    distance: '1 AU',
    color: '#4b759e',
    radius: 30,
    description:
      "OUR HOME PLANET IS THE ONLY PLACE WE KNOW OF SO FAR THAT'S INHABITED BY LIVING THINGS. IT'S ALSO THE ONLY PLANET IN OUR SOLAR SYSTEM WITH LIQUID WATER ON THE SURFACE.",
    detail: {
      overview:
        'Earth is the only world known to harbor life. Our planet\'s perfect position in the habitable zone, its magnetic field shielding us from solar radiation, a thick atmosphere retaining warmth, and vast oceans covering 71% of its surface create conditions uniquely suited for life as we know it. Earth\'s Moon stabilizes our axial tilt, giving us relatively stable seasons over millions of years. Plate tectonics recycle carbon and regulate our climate over geological timescales. From space, Earth appears as a pale blue dot — a fragile oasis of life in the cosmic void, home to millions of species and 8 billion humans.',
      facts: [
        { label: 'Diameter', value: '12,756 km' },
        { label: 'Orbital Period', value: '365.25 days' },
        { label: 'Surface Temp', value: '15°C avg' },
        { label: 'Moons', value: '1' },
        { label: 'Water Coverage', value: '71%' },
        { label: 'Age', value: '4.54 billion years' },
      ],
      timeline: [
        { year: '4.5 Bya', title: 'Formation', description: 'Earth forms from the solar nebula. A Mars-sized body collides with the proto-Earth, ejecting debris that coalesces into the Moon.' },
        { year: '3.8 Bya', title: 'First Life', description: 'The earliest evidence of microbial life appears in the form of stromatolites and chemical signatures in ancient rocks.' },
        { year: '541 Mya', title: 'Cambrian Explosion', description: 'A dramatic burst of evolution produces most major animal groups in a geologically short period.' },
        { year: '1969', title: 'Seen from the Moon', description: 'Apollo 11 astronauts photograph Earthrise from the Moon, profoundly changing humanity\'s perspective of our home.' },
        { year: '1990', title: 'Pale Blue Dot', description: 'Voyager 1 photographs Earth from 6 billion km away — Carl Sagan\'s "pale blue dot" becomes an icon of our cosmic place.' },
        { year: '2015', title: 'DSCOVR Launched', description: 'NASA\'s DSCOVR spacecraft reaches L1, providing continuous full-disc images of Earth\'s sunlit side.' },
      ],
    },
  },
  {
    id: 'venus',
    name: 'VENUS',
    distance: '0.723 AU',
    color: '#e89c51',
    radius: 30,
    description:
      'NAMED FOR THE ROMAN GODDESS OF LOVE AND BEAUTY. IN ANCIENT TIMES, VENUS WAS OFTEN THOUGHT TO BE TWO DIFFERENT STARS, THE EVENING STAR AND THE MORNING STAR.',
    detail: {
      overview:
        'Venus is Earth\'s twisted twin — similar in size and mass but a nightmarish world of extreme heat and crushing pressure. Its thick carbon dioxide atmosphere traps heat so efficiently that surface temperatures reach 475°C, hotter than Mercury despite being farther from the Sun. Atmospheric pressure is 90 times that of Earth, equivalent to being 900 meters underwater. Sulfuric acid clouds shroud the planet in perpetual overcast. Venus rotates backwards compared to most planets, and so slowly that a day on Venus (243 Earth days) is longer than its year (225 Earth days). Despite its hellish conditions, scientists have recently detected phosphine in Venus\'s upper atmosphere, reigniting debate about the possibility of aerial microbial life.',
      facts: [
        { label: 'Diameter', value: '12,104 km' },
        { label: 'Orbital Period', value: '225 days' },
        { label: 'Surface Temp', value: '475°C' },
        { label: 'Moons', value: '0' },
        { label: 'Pressure', value: '90× Earth' },
        { label: 'Day Length', value: '243 Earth days' },
      ],
      timeline: [
        { year: '1610', title: 'Phases Observed', description: 'Galileo observes the phases of Venus through a telescope, providing evidence for the heliocentric model of the solar system.' },
        { year: '1761', title: 'Atmosphere Detected', description: 'Mikhail Lomonosov observes the transit of Venus across the Sun and deduces that Venus has an atmosphere.' },
        { year: '1962', title: 'Mariner 2 Flyby', description: 'Mariner 2 becomes the first successful interplanetary spacecraft, confirming Venus\'s extreme surface temperatures.' },
        { year: '1970', title: 'First Surface Landing', description: 'The Soviet Venera 7 becomes the first spacecraft to successfully land on another planet and transmit data from the surface.' },
        { year: '1990', title: 'Magellan Mapping', description: 'NASA\'s Magellan spacecraft uses radar to map 98% of Venus\'s surface through its thick clouds.' },
        { year: '2020', title: 'Phosphine Detection', description: 'Astronomers announce the detection of phosphine in Venus\'s atmosphere, sparking intense debate about potential signs of life.' },
      ],
    },
  },
  {
    id: 'mercury',
    name: 'MERCURY',
    distance: '0.39 AU',
    color: '#888888',
    radius: 30,
    description:
      "THE SMALLEST PLANET IN OUR SOLAR SYSTEM AND NEAREST TO THE SUN, MERCURY IS ONLY SLIGHTLY LARGER THAN EARTH'S MOON.",
    detail: {
      overview:
        'Mercury is a world of extremes. As the closest planet to the Sun, its dayside temperatures soar to 430°C while its nightside plummets to -180°C — the greatest temperature swing of any planet. Despite its proximity to the Sun, Mercury is not the hottest planet (Venus holds that title thanks to its greenhouse effect). Mercury has virtually no atmosphere, just a thin "exosphere" of atoms blasted off its surface by solar wind and micrometeoroids. Its heavily cratered surface resembles our Moon, scarred by billions of years of impacts. Surprisingly, radar observations have revealed water ice hiding in permanently shadowed craters at its poles — one of many mysteries that make Mercury far more interesting than its barren appearance suggests.',
      facts: [
        { label: 'Diameter', value: '4,880 km' },
        { label: 'Orbital Period', value: '88 days' },
        { label: 'Surface Temp', value: '-180 to 430°C' },
        { label: 'Moons', value: '0' },
        { label: 'Core', value: '85% of radius' },
        { label: 'Day Length', value: '59 Earth days' },
      ],
      timeline: [
        { year: '265 BC', title: 'Ancient Observations', description: 'Timocharis makes the first recorded telescopic observation of Mercury from Alexandria.' },
        { year: '1631', title: 'First Transit', description: 'Pierre Gassendi observes Mercury\'s transit across the Sun, as predicted by Kepler.' },
        { year: '1974', title: 'Mariner 10 Flyby', description: 'Mariner 10 becomes the first spacecraft to visit Mercury, photographing about 45% of its surface during three flybys.' },
        { year: '2011', title: 'MESSENGER Orbits', description: 'MESSENGER becomes the first spacecraft to orbit Mercury, discovering water ice in polar craters and mapping the entire surface.' },
        { year: '2018', title: 'BepiColombo Launches', description: 'A joint ESA/JAXA mission launches toward Mercury to study its magnetic field, surface, and interior in unprecedented detail.' },
      ],
    },
  },
];

/**
 * Scene order is reversed so Mercury (innermost) sits at Z=0
 * and each successive planet is further along the negative Z axis.
 */
export const SCENE_PLANETS = [...PLANETS].reverse();

export const PLANET_SPACING = 400;

const TEXTURES = '/textures/';

export const TEXTURE_URLS: Record<string, string> = {
  mercury: TEXTURES + 'mercurymap.jpg',
  venus: TEXTURES + 'venusmap.jpg',
  earth: TEXTURES + 'earthmap1k.jpg',
  mars: TEXTURES + 'marsmap1k.jpg',
  jupiter: TEXTURES + 'jupitermap.jpg',
  saturn: TEXTURES + 'saturnmap.jpg',
  uranus: TEXTURES + 'uranusmap.jpg',
  neptune: TEXTURES + 'neptunemap.jpg',
  pluto: TEXTURES + 'plutomap1k.jpg',
};

export const BUMP_URLS: Record<string, string> = {
  mercury: TEXTURES + 'mercurybump.jpg',
  venus: TEXTURES + 'venusbump.jpg',
  earth: TEXTURES + 'earthbump1k.jpg',
  mars: TEXTURES + 'marsbump1k.jpg',
  pluto: TEXTURES + 'plutobump1k.jpg',
};

/** Convert a UI-level planet index to the scene-level index. */
export function toSceneIndex(uiIndex: number): number {
  return SCENE_PLANETS.length - 1 - uiIndex;
}

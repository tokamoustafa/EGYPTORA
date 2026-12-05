export interface ArchaeologicalSite {
  id: string;
  number: string;
  name: string;
  location: string;
  period: string;
  category: 'pyramids' | 'temples' | 'nubia';
  shortDescription: string;
  fullHistory: string;
  architecturalHighlight: string;
  scholarlyNote: string;
  image: string;
  imageAlt: string;
}

export interface HistoricalPeriod {
  id: string;
  index: string;
  name: string;
  chronology: string;
  dynasties: string;
  summary: string;
  keyMonuments: string[];
  culturalMilestone: string;
  image: string;
  imageAlt: string;
}

export interface ArchitectureItem {
  id: string;
  index: string;
  title: string;
  eraFocus: string;
  material: string;
  description: string;
  structuralNote: string;
  image: string;
  imageAlt: string;
}

export interface PharaohTreasure {
  id: string;
  title: string;
  roleOrCategory: string;
  era: string;
  summary: string;
  provenanceNote: string;
  image: string;
  imageAlt: string;
}

export interface GalleryItem {
  id: string;
  figureNumber: string;
  title: string;
  category: 'Pyramids' | 'Temples' | 'Statues' | 'Hieroglyphics' | 'Landscapes';
  location: string;
  caption: string;
  image: string;
  imageAlt: string;
}

export interface PhotoshopComparison {
  id: string;
  plateNumber: string;
  title: string;
  location: string;
  techniqueCategory: string;
  techniqueSummary: string;
  workflowSteps: string[];
  originalImage: string;
  editedImage: string;
  originalCaption: string;
  editedCaption: string;
  psdReference: string;
}

export const ARCHAEOLOGICAL_SITES: ArchaeologicalSite[] = [
  {
    id: 'giza-pyramids',
    number: '01',
    name: 'Great Pyramids of Giza',
    location: 'Giza Plateau, Greater Cairo',
    period: 'Old Kingdom · Fourth Dynasty (c. 2580–2510 BCE)',
    category: 'pyramids',
    shortDescription:
      'Monumental limestone funerary complexes built for Pharaohs Khufu, Khafre, and Menkaure on the western edge of the Nile Delta.',
    fullHistory:
      'Constructed during the Fourth Dynasty of the Old Kingdom, the Giza pyramid complex stands as the oldest of the Seven Wonders of the Ancient World and the sole surviving structure. The Great Pyramid of Khufu originally rose to approximately 146.6 meters using an estimated 2.3 million limestone and granite blocks.',
    architecturalHighlight:
      'Cased originally in polished white Tura limestone with precision-fitted granite burial chambers and internal relieving vaults.',
    scholarlyNote:
      'Exact construction ramp geometry remains an active subject of archaeological research; dates follow standard Egyptological radiocarbon and dynastic consensus.',
    image: '/src/assets/images/giza_pyramids_hero_1796470678424.jpg',
    imageAlt: 'The Great Pyramids of Giza rising across the desert plateau at golden hour',
  },
  {
    id: 'great-sphinx',
    number: '02',
    name: 'Great Sphinx of Giza',
    location: 'Giza Plateau, Greater Cairo',
    period: 'Old Kingdom · Fourth Dynasty (c. 2558–2532 BCE)',
    category: 'pyramids',
    shortDescription:
      'A colossal monolithic limestone sculpture combining a recumbent lion body with a royal headdress portrait.',
    fullHistory:
      'Carved directly from the natural limestone bedrock of the Giza plateau, the Great Sphinx measures roughly 73 meters in length and 20 meters in height. It guards the eastern approach to the pyramid complex along a ceremonial causeway.',
    architecturalHighlight:
      'Monolithic bedrock carving supplemented in antiquity by limestone masonry casing blocks along the paws and flanks.',
    scholarlyNote:
      'Most Egyptologists attribute the monument to Pharaoh Khafre based on stratigraphic context and proximity to his valley temple, though no contemporary dedicatory inscription survives.',
    image: '/src/assets/images/crops/giza_horizon.jpg',
    imageAlt: 'Monumental limestone structures across the western horizon of the Giza Plateau',
  },
  {
    id: 'karnak-temple',
    number: '03',
    name: 'Karnak Temple',
    location: 'Luxor (Ancient Thebes), East Bank',
    period: 'Middle Kingdom to Greco-Roman Period (c. 2000 BCE–1st c. CE)',
    category: 'temples',
    shortDescription:
      'The largest religious complex of Ancient Egypt, centered on the Precinct of Amun-Ra and its forest of 134 sandstone columns.',
    fullHistory:
      'Expanded continuously over nearly two millennia by more than thirty pharaohs, Karnak served as the principal cult center of the Theban Triad—Amun, Mut, and Khonsu. Successive rulers added pylons, obelisks, sacred lakes, and colossal halls along two intersecting processional axes.',
    architecturalHighlight:
      'The Great Hypostyle Hall spans 5,000 square meters with 134 massive sandstone columns rising up to 21 meters in the central nave.',
    scholarlyNote:
      'Construction phases span multiple dynasties; foundation layers from the Middle Kingdom lie beneath New Kingdom stone paving.',
    image: '/src/assets/images/karnak_temple_hypostyle_1796470679151.jpg',
    imageAlt: 'Sunbeams cutting between carved hieroglyphic sandstone columns inside Karnak Temple',
  },
  {
    id: 'luxor-temple',
    number: '04',
    name: 'Luxor Temple',
    location: 'Luxor, East Bank',
    period: 'New Kingdom · Eighteenth–Nineteenth Dynasties (c. 1400 BCE)',
    category: 'temples',
    shortDescription:
      'A ceremonial limestone sanctuary dedicated to the rejuvenation of kingship during the annual Opet Festival.',
    fullHistory:
      'Unlike temples dedicated primarily to a single deity, Luxor Temple celebrated the divine renewal of the living ruler’s royal ka. Initiated largely under Amenhotep III and expanded by Tutankhamun, Horemheb, and Ramesses II, it linked directly to Karnak via a three-kilometer Avenue of Sphinxes.',
    architecturalHighlight:
      'Monumental First Pylon flanked by seated colossi of Ramesses II and a surviving pink granite obelisk.',
    scholarlyNote:
      'Later Roman and medieval additions within the outer courts demonstrate continuous sacred use across millennia.',
    image: '/src/assets/images/luxor_temple_colonnade_1796470681177.jpg',
    imageAlt: 'Luxor Temple sandstone pylon, obelisk, and avenue of sphinxes at twilight',
  },
  {
    id: 'valley-of-the-kings',
    number: '05',
    name: 'Valley of the Kings',
    location: 'Theban Necropolis, West Bank of Luxor',
    period: 'New Kingdom · Eighteenth–Twentieth Dynasties (c. 1539–1075 BCE)',
    category: 'pyramids',
    shortDescription:
      'A secluded desert canyon beneath the natural peak of al-Qurn housing over sixty rock-cut royal and noble tombs.',
    fullHistory:
      'Abandoning conspicuous pyramids, New Kingdom rulers excavated deep subterranean corridors directly into the Theban limestone hills. Tomb walls were plastered and painted with funerary texts—such as the Book of Gates and the Amduat—to guide the ruler’s nocturnal transformation.',
    architecturalHighlight:
      'Long descending rock-cut axes terminating in pillared burial halls and astronomical vaulted ceilings.',
    scholarlyNote:
      'Over 63 numbered tombs have been documented to date; excavations and geophysical surveys in the Western Valley remain ongoing.',
    image: '/src/assets/images/crops/deir_el_bahari_terraces.jpg',
    imageAlt: 'Theban limestone cliffs and monumental desert terrain on the West Bank of Luxor',
  },
  {
    id: 'abu-simbel',
    number: '06',
    name: 'Abu Simbel Temples',
    location: 'Lower Nubia, Lake Nasser',
    period: 'New Kingdom · Nineteenth Dynasty (c. 1264 BCE)',
    category: 'nubia',
    shortDescription:
      'Two rock-cut sanctuaries carved into Nubian sandstone cliffs under Ramesses II, relocated intact in the 1960s.',
    fullHistory:
      'Hewn directly out of the mountain face along the southern frontier, the Great Temple honors Ramesses II alongside Ra-Horakhty, Amun, and Ptah, while the adjacent temple honors Queen Nefertari and Hathor. Between 1964 and 1968, an international UNESCO engineering mission dismantled and reassembled both monuments 65 meters higher to preserve them above Lake Nasser.',
    architecturalHighlight:
      'Four 20-meter seated colossi of Ramesses II framing a sanctuary axis aligned to illuminate inner statues twice annually.',
    scholarlyNote:
      'Exact dedication year varies slightly across reconstructions of Ramesses II’s regnal chronology (c. 1264–1244 BCE).',
    image: '/src/assets/images/abu_simbel_facade_1796470680439.jpg',
    imageAlt: 'Four colossal seated statues of Ramesses II carved into the cliff at Abu Simbel',
  },
  {
    id: 'philae-temple',
    number: '07',
    name: 'Philae Temple',
    location: 'Agilkia Island, Aswan',
    period: 'Late Period to Greco-Roman Period (c. 380 BCE–6th c. CE)',
    category: 'nubia',
    shortDescription:
      'The island sanctuary of the goddess Isis, famed for its delicate Ptolemaic colonnades and the last dated hieroglyphic inscription.',
    fullHistory:
      'Dedicated primarily to Isis, Osiris, and Horus, the Temple of Philae thrived from the Thirtieth Dynasty through Roman rule. The Graffito of Esmet-Akhom carved here in 394 CE stands as the latest known dated Egyptian hieroglyphic inscription. Like Abu Simbel, the entire complex was relocated stone by stone to nearby Agilkia Island in the 1970s.',
    architecturalHighlight:
      'Graceful colonnaded forecourt, Trajan’s Kiosk, and deeply carved Ptolemaic relief sequences.',
    scholarlyNote:
      'Original submerged island foundations date back to Nectanebo I, with most standing halls completed under the Ptolemies.',
    image: '/src/assets/images/crops/avenue_sphinxes.jpg',
    imageAlt: 'Sandstone ceremonial sanctuary approach and carved stone monuments',
  },
  {
    id: 'saqqara-necropolis',
    number: '08',
    name: 'Saqqara Necropolis',
    location: 'Memphis Region, Giza Governorate',
    period: 'Early Dynastic through Late Period (c. 3000–332 BCE)',
    category: 'pyramids',
    shortDescription:
      'The vast ancient burial ground of Memphis, home to Djoser’s Step Pyramid—history’s earliest monumental stone building.',
    fullHistory:
      'Designed around 2670 BCE by the royal architect Imhotep for King Djoser of the Third Dynasty, the Step Pyramid transformed mudbrick mastaba architecture into cut limestone tiers. Across three millennia, Saqqara accumulated royal pyramids, the Serapeum catacombs, and richly carved Old Kingdom tombs.',
    architecturalHighlight:
      'Six-tiered limestone Step Pyramid surrounded by a niched enclosure wall and fluted stone colonnade.',
    scholarlyNote:
      'Saqqara continues to yield major discoveries each excavation season across previously unexcavated shafts.',
    image: '/src/assets/images/crops/hypostyle_capitals.jpg',
    imageAlt: 'Towering stone columns and ancient Egyptian architectural masonry',
  },
  {
    id: 'temple-of-hatshepsut',
    number: '09',
    name: 'Temple of Hatshepsut',
    location: 'Deir el-Bahari, West Bank of Luxor',
    period: 'New Kingdom · Eighteenth Dynasty (c. 1479–1458 BCE)',
    category: 'temples',
    shortDescription:
      'A three-tiered limestone mortuary temple integrated seamlessly beneath sheer Theban cliffs.',
    fullHistory:
      'Commissioned by Queen-Pharaoh Hatshepsut and overseen by her steward Senenmut, Djeser-Djeseru ("Holy of Holies") rises in three broad colonnaded terraces joined by central ramps. Painted limestone reliefs record her naval expedition to the Land of Punt and her divine birth narrative.',
    architecturalHighlight:
      'Symmetric porticoes with proto-Doric chamfered columns echoing the vertical geometry of the natural cliff face.',
    scholarlyNote:
      'Several reliefs and statues suffered deliberate erasure decades after Hatshepsut’s reign, later reconstructed by archaeological conservation teams.',
    image: '/src/assets/images/hatshepsut_temple_cliffs_1796470681406.jpg',
    imageAlt: 'Terraced colonnades of the Mortuary Temple of Hatshepsut set against limestone cliffs',
  },
  {
    id: 'edfu-temple',
    number: '10',
    name: 'Edfu Temple',
    location: 'Edfu, Upper Egypt',
    period: 'Greco-Roman Period · Ptolemaic Kingdom (237–57 BCE)',
    category: 'temples',
    shortDescription:
      'Egypt’s best-preserved ancient cult temple, dedicated to the falcon god Horus of Behdet.',
    fullHistory:
      'Built over 180 years from the reign of Ptolemy III Euergetes to Ptolemy XII Neos Dionysos, the Temple of Horus at Edfu remained buried beneath desert sand and mudbrick dwellings for centuries, preserving its sandstone roof, towering pylon, and interior ritual inscriptions in remarkable condition.',
    architecturalHighlight:
      'Intact 36-meter entrance pylon, colonnaded courtyard, hypostyle halls, and granite naos shrine.',
    scholarlyNote:
      'Construction dates (237–57 BCE) are unusually precise thanks to extensive Ptolemaic foundation texts carved directly onto the enclosure walls.',
    image: '/src/assets/images/crops/ramesses_colossi.jpg',
    imageAlt: 'Monumental carved sandstone temple facade and royal sculptural architecture',
  },
];

export const HISTORICAL_PERIODS: HistoricalPeriod[] = [
  {
    id: 'early-dynastic',
    index: '01',
    name: 'Early Dynastic Period',
    chronology: 'c. 3100–2686 BCE',
    dynasties: 'First & Second Dynasties',
    summary:
      'The unification of Upper and Lower Egypt established centralized kingship at Memphis, codified early hieroglyphic writing, and introduced monumental mudbrick royal tombs at Abydos and Saqqara.',
    keyMonuments: ['Royal Tombs of Abydos', 'Early Mastabas at Saqqara', 'Narmer Palette'],
    culturalMilestone: 'Consolidation of the Dual Crown and early administrative state.',
    image: '/src/assets/images/crops/stele_hieroglyphs.jpg',
    imageAlt: 'Carved stone stele featuring early Egyptian royal and hieroglyphic iconography',
  },
  {
    id: 'old-kingdom',
    index: '02',
    name: 'Old Kingdom',
    chronology: 'c. 2686–2181 BCE',
    dynasties: 'Third – Sixth Dynasties',
    summary:
      'Known as the Age of the Pyramids, this era witnessed rapid breakthroughs in dressed limestone engineering, centralized royal administration, and the carving of the Pyramid Texts.',
    keyMonuments: ['Step Pyramid of Djoser', 'Great Pyramids of Giza', 'Great Sphinx'],
    culturalMilestone: 'Transition from mudbrick mastabas to monumental ashlar stone pyramids.',
    image: '/src/assets/images/giza_pyramids_hero_1796470678424.jpg',
    imageAlt: 'Pyramids of the Old Kingdom rising across the Giza Plateau',
  },
  {
    id: 'middle-kingdom',
    index: '03',
    name: 'Middle Kingdom',
    chronology: 'c. 2055–1650 BCE',
    dynasties: 'Eleventh – Fourteenth Dynasties',
    summary:
      'Following reunification under Mentuhotep II at Thebes, Egypt entered a classical renaissance in literature, introspective royal portraiture, and frontier fortification into Nubia.',
    keyMonuments: ['Mortuary Complex of Mentuhotep II', 'White Chapel at Karnak', 'Faiyum Hydraulic Works'],
    culturalMilestone: 'Flowering of Middle Egyptian classical prose and refined sculptural realism.',
    image: '/src/assets/images/crops/hypostyle_capitals.jpg',
    imageAlt: 'Carved sandstone temple stonework from Theban sanctuaries',
  },
  {
    id: 'new-kingdom',
    index: '04',
    name: 'New Kingdom',
    chronology: 'c. 1550–1069 BCE',
    dynasties: 'Eighteenth – Twentieth Dynasties',
    summary:
      'Egypt’s imperial golden age saw monumental state temples across Thebes, diplomatic correspondence across the Near East, and rock-cut royal burials in the Valley of the Kings.',
    keyMonuments: ['Karnak & Luxor Temples', 'Temple of Hatshepsut', 'Abu Simbel & Valley of the Kings'],
    culturalMilestone: 'Reigns of Hatshepsut, Akhenaten, Tutankhamun, and Ramesses II.',
    image: '/src/assets/images/hatshepsut_temple_cliffs_1796470681406.jpg',
    imageAlt: 'New Kingdom terraced temple of Hatshepsut at Deir el-Bahari',
  },
  {
    id: 'late-period',
    index: '05',
    name: 'Late Period',
    chronology: 'c. 664–332 BCE',
    dynasties: 'Twenty-Sixth – Thirty-First Dynasties',
    summary:
      'An era marked by deliberate artistic revival of Old and Middle Kingdom styles alongside shifting independence and Persian rule, producing finely polished hard-stone statuary.',
    keyMonuments: ['Saite Tombs at Saqqara', 'Early Foundations of Philae', 'Temples of Hibis'],
    culturalMilestone: 'Archaizing artistic renaissance preserving classical sculptural canons.',
    image: '/src/assets/images/pharaoh_statue_museum_1796470680111.jpg',
    imageAlt: 'Polished dark granite royal bust and carved stone stele',
  },
  {
    id: 'greco-roman',
    index: '06',
    name: 'Greco-Roman Period',
    chronology: '332 BCE–395 CE',
    dynasties: 'Ptolemaic Dynasty & Roman Province',
    summary:
      'After Alexander the Great entered Egypt, Ptolemaic and Roman rulers patronized immense sandstone temples in Upper Egypt that preserved traditional iconography alongside Mediterranean scholarship.',
    keyMonuments: ['Edfu Temple of Horus', 'Philae Temple of Isis', 'Dendera & Kom Ombo'],
    culturalMilestone: 'Trilingual decrees such as the Rosetta Stone and intact Ptolemaic sanctuaries.',
    image: '/src/assets/images/luxor_temple_colonnade_1796470681177.jpg',
    imageAlt: 'Monumental stone colonnades and ceremonial sanctuary court',
  },
];

export const ARCHITECTURE_ITEMS: ArchitectureItem[] = [
  {
    id: 'arch-pyramids',
    index: '01',
    title: 'Pyramids',
    eraFocus: 'Old & Middle Kingdoms',
    material: 'Tura Limestone, Red Granite & Mudbrick Cores',
    description:
      'Engineered as solar stairways and eternal royal monuments, pyramids evolved from stepped tiers at Saqqara to smooth-sided geometric forms aligned with cardinal directions.',
    structuralNote: 'Corbelled galleries and granite relieving chambers distributed colossal stone loads.',
    image: '/src/assets/images/giza_pyramids_hero_1796470678424.jpg',
    imageAlt: 'Geometric profile of the Great Pyramids of Giza',
  },
  {
    id: 'arch-temples',
    index: '02',
    title: 'Cult & Mortuary Temples',
    eraFocus: 'New Kingdom – Ptolemaic Era',
    material: 'Nubian & Gebel el-Silsila Sandstone',
    description:
      'Organized along an axial progression from sunlit open courtyards through dense hypostyle halls into darkened inner sanctuaries, temples mirrored the cosmos at creation.',
    structuralNote: 'Post-and-lintel stone architraves crowned by papyrus and lotus capitals.',
    image: '/src/assets/images/karnak_temple_hypostyle_1796470679151.jpg',
    imageAlt: 'Sandstone columns and stone architraves in Karnak Hypostyle Hall',
  },
  {
    id: 'arch-obelisks',
    index: '03',
    title: 'Monolithic Obelisks',
    eraFocus: 'Middle & New Kingdoms',
    material: 'Aswan Pink Granite',
    description:
      'Quarried as single shafts of rose granite and crowned with electrum-sheathed pyramidions, paired obelisks stood before temple pylons as petrified rays of the sun.',
    structuralNote: 'Quarried using dolerite pounders and raised onto stone pedestals via sand ramps.',
    image: '/src/assets/images/luxor_temple_colonnade_1796470681177.jpg',
    imageAlt: 'Standing pink granite obelisk before the pylon of Luxor Temple',
  },
  {
    id: 'arch-tombs',
    index: '04',
    title: 'Rock-Cut Royal Tombs',
    eraFocus: 'New Kingdom',
    material: 'Excavated Theban Limestone & Gypsum Plaster',
    description:
      'Deep subterranean corridors carved directly into desert cliffs protected royal burials while creating painted architectural chambers for funerary liturgy.',
    structuralNote: 'Chiseled along natural geological strata and reinforced with rock-cut pillars.',
    image: '/src/assets/images/hatshepsut_temple_cliffs_1796470681406.jpg',
    imageAlt: 'Sheer Theban limestone cliffs housing royal funerary complexes',
  },
  {
    id: 'arch-statues',
    index: '05',
    title: 'Monumental Statues',
    eraFocus: 'Old Kingdom – New Kingdom',
    material: 'Granodiorite, Quartzite, Limestone & Sandstone',
    description:
      'Integrated directly into temple facades and rock cliffs, colossal royal figures projected enduring cosmic stability through strict proportional canon grids.',
    structuralNote: 'Engaged back-pillars anchored heavy stone statues against lateral fracture.',
    image: '/src/assets/images/abu_simbel_facade_1796470680439.jpg',
    imageAlt: 'Colossal seated royal statues carved into the sandstone mountain at Abu Simbel',
  },
  {
    id: 'arch-hieroglyphs',
    index: '06',
    title: 'Hieroglyphic Inscriptions',
    eraFocus: 'All Dynastic & Greco-Roman Eras',
    material: 'Sunken & Raised Relief in Stone with Mineral Pigments',
    description:
      'Combining phonetic signs, ideograms, and determinatives, monumental reliefs transformed architectural surfaces into permanent historical, ritual, and biographical records.',
    structuralNote: 'Deeply incised sunk relief resisted harsh desert sunlight on exterior walls.',
    image: '/src/assets/images/crops/stele_hieroglyphs.jpg',
    imageAlt: 'Close detail of incised hieroglyphic registers on an ancient stone stele',
  },
];

export const PHARAOHS_AND_TREASURES: PharaohTreasure[] = [
  {
    id: 'tutankhamun',
    title: 'Tutankhamun',
    roleOrCategory: 'Eighteenth Dynasty Ruler · c. 1332–1323 BCE',
    era: 'New Kingdom',
    summary:
      'Ascending the throne as a child following the Amarna period, Tutankhamun restored traditional cults at Memphis and Thebes. His nearly intact tomb (KV62), uncovered in 1922 by Howard Carter, revealed over 5,000 funerary objects.',
    provenanceNote: 'Burial treasures housed in the Grand Egyptian Museum, Giza.',
    image: '/src/assets/images/pharaoh_statue_museum_1796470680111.jpg',
    imageAlt: 'Royal pharaonic sculpture in museum gallery lighting',
  },
  {
    id: 'ramses-ii',
    title: 'Ramesses II',
    roleOrCategory: 'Nineteenth Dynasty Ruler · c. 1279–1213 BCE',
    era: 'New Kingdom',
    summary:
      'One of Ancient Egypt’s longest-reigning monarchs, Ramesses II oversaw unprecedented building campaigns from Pi-Ramesses in the Delta to Abu Simbel in Nubia and concluded one of history’s earliest recorded peace treaties with the Hittite Empire.',
    provenanceNote: 'Monumental programs visible at Karnak, Luxor, Ramesseum, and Abu Simbel.',
    image: '/src/assets/images/crops/ramesses_colossi.jpg',
    imageAlt: 'Monumental rock-cut statues of Ramesses II at Abu Simbel',
  },
  {
    id: 'hatshepsut',
    title: 'Hatshepsut',
    roleOrCategory: 'Eighteenth Dynasty Female Pharaoh · c. 1479–1458 BCE',
    era: 'New Kingdom',
    summary:
      'Ruling as full pharaoh with royal titulary, Hatshepsut fostered a prosperous era of Red Sea trade, erected twin granite obelisks at Karnak, and commissioned the terraced mortuary temple at Deir el-Bahari.',
    provenanceNote: 'Architectural legacy preserved at Deir el-Bahari and Karnak.',
    image: '/src/assets/images/hatshepsut_temple_cliffs_1796470681406.jpg',
    imageAlt: 'Mortuary Temple of Hatshepsut built beneath the cliffs of Deir el-Bahari',
  },
  {
    id: 'akhenaten',
    title: 'Akhenaten',
    roleOrCategory: 'Eighteenth Dynasty Ruler · c. 1353–1336 BCE',
    era: 'New Kingdom (Amarna Period)',
    summary:
      'Originally named Amenhotep IV, Akhenaten established a new capital at Akhetaten (modern Amarna) and elevated the solar disk Aten, prompting a brief, expressive departure from traditional artistic proportions.',
    provenanceNote: 'Amarna period reliefs and boundary stelae excavated in Middle Egypt and Karnak.',
    image: '/src/assets/images/crops/stele_hieroglyphs.jpg',
    imageAlt: 'Carved stone stele documenting royal religious offerings and hieroglyphic texts',
  },
  {
    id: 'golden-artifacts',
    title: 'Royal Funerary Craftsmanship',
    roleOrCategory: 'Artifact Typology · Gold, Lapis Lazuli & Carnelian',
    era: 'Middle & New Kingdoms',
    summary:
      'Egyptian goldsmiths revered gold as the imperishable "flesh of the gods," combining hammered sheet gold, cloisonné inlays of semi-precious stones, and intricate granulation for royal collars, pectorals, and coffins.',
    provenanceNote: 'Notable assemblages recovered from KV62 (Thebes), Dahshur, and Tanis.',
    image: '/src/assets/images/karnak_temple_hypostyle_1796470679151.jpg',
    imageAlt: 'Warm sunlit sandstone temple gallery evoking sacred royal heritage',
  },
  {
    id: 'royal-statuary',
    title: 'Royal Statues & Stone Stelae',
    roleOrCategory: 'Artifact Typology · Granodiorite & Basalt',
    era: 'Old Kingdom – Late Period',
    summary:
      'Carved from hard stone transported hundreds of kilometers from Aswan and Wadi Hammamat, royal statues served as enduring vessels for the ruler’s spirit while inscribed stelae recorded royal decrees and temple endowments.',
    provenanceNote: 'Preserved in national collections across Cairo, Giza, and Luxor.',
    image: '/src/assets/images/crops/avenue_sphinxes.jpg',
    imageAlt: 'Processional stone rams and royal temple sculptures at Luxor',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    figureNumber: 'Fig. 01',
    title: 'Giza Plateau at Golden Hour',
    category: 'Pyramids',
    location: 'Giza, Greater Cairo',
    caption: 'The pyramids of Khufu, Khafre, and Menkaure aligned along the western desert escarpment.',
    image: '/src/assets/images/giza_pyramids_hero_1796470678424.jpg',
    imageAlt: 'Wide landscape view of the three Great Pyramids of Giza',
  },
  {
    id: 'gal-2',
    figureNumber: 'Fig. 02',
    title: 'Great Hypostyle Hall Sunbeams',
    category: 'Temples',
    location: 'Karnak, Luxor',
    caption: 'Afternoon light filtering through clerestory stone grilles onto carved papyrus columns.',
    image: '/src/assets/images/karnak_temple_hypostyle_1796470679151.jpg',
    imageAlt: 'Shafts of sunlight inside the Great Hypostyle Hall at Karnak',
  },
  {
    id: 'gal-3',
    figureNumber: 'Fig. 03',
    title: 'Great Temple of Ramesses II',
    category: 'Statues',
    location: 'Abu Simbel, Aswan',
    caption: 'Four colossal seated figures carved into solid Nubian sandstone overlooking Lake Nasser.',
    image: '/src/assets/images/abu_simbel_facade_1796470680439.jpg',
    imageAlt: 'Monumental rock-cut facade of Abu Simbel Temple',
  },
  {
    id: 'gal-4',
    figureNumber: 'Fig. 04',
    title: 'Dark Granite Royal Bust & Stele',
    category: 'Statues',
    location: 'Museum Collection, Egypt',
    caption: 'Royal nemes headdress sculpture paired with a finely incised limestone offering stele.',
    image: '/src/assets/images/pharaoh_statue_museum_1796470680111.jpg',
    imageAlt: 'Ancient Egyptian dark granite pharaoh statue and hieroglyphic stele',
  },
  {
    id: 'gal-5',
    figureNumber: 'Fig. 05',
    title: 'Luxor Temple Pylon at Dusk',
    category: 'Temples',
    location: 'Luxor, East Bank',
    caption: 'First Pylon and granite obelisk illuminated above the processional Avenue of Sphinxes.',
    image: '/src/assets/images/luxor_temple_colonnade_1796470681177.jpg',
    imageAlt: 'Illuminated Luxor Temple facade and avenue of sphinxes at dusk',
  },
  {
    id: 'gal-6',
    figureNumber: 'Fig. 06',
    title: 'Terraces of Deir el-Bahari',
    category: 'Landscapes',
    location: 'West Bank, Luxor',
    caption: 'The Mortuary Temple of Hatshepsut framed beneath towering Theban limestone cliffs.',
    image: '/src/assets/images/hatshepsut_temple_cliffs_1796470681406.jpg',
    imageAlt: 'Hatshepsut Temple terraced colonnades beneath limestone cliffs',
  },
  {
    id: 'gal-7',
    figureNumber: 'Fig. 07',
    title: 'Incised Hieroglyphic Registers',
    category: 'Hieroglyphics',
    location: 'Archival Relief Plate',
    caption: 'Detailed stone relief showing offering scenes and vertical columns of classical hieroglyphs.',
    image: '/src/assets/images/crops/stele_hieroglyphs.jpg',
    imageAlt: 'Close-up of carved Egyptian hieroglyphs on a stone stele',
  },
  {
    id: 'gal-8',
    figureNumber: 'Fig. 08',
    title: 'Processional Ram-Headed Sphinxes',
    category: 'Statues',
    location: 'Thebes, Upper Egypt',
    caption: 'Paired stone sphinxes flanking the ceremonial avenue connecting Karnak and Luxor.',
    image: '/src/assets/images/crops/avenue_sphinxes.jpg',
    imageAlt: 'Rows of carved stone sphinxes lining the ancient processional way',
  },
  {
    id: 'gal-9',
    figureNumber: 'Fig. 09',
    title: 'Carved Sandstone Capitals',
    category: 'Hieroglyphics',
    location: 'Karnak Temple Complex',
    caption: 'Towering upper column drums bearing royal cartouches and protective solar motifs.',
    image: '/src/assets/images/crops/hypostyle_capitals.jpg',
    imageAlt: 'Upper sandstone columns and carved hieroglyphic reliefs',
  },
  {
    id: 'gal-10',
    figureNumber: 'Fig. 10',
    title: 'Western Desert Horizon',
    category: 'Landscapes',
    location: 'Giza Necropolis',
    caption: 'Graduated limestone geometry silhouetted across the sunlit Sahara plateau.',
    image: '/src/assets/images/crops/giza_horizon.jpg',
    imageAlt: 'Distant pyramids silhouetted along the desert horizon',
  },
];

export const PHOTOSHOP_COMPARISONS: PhotoshopComparison[] = [
  {
    id: 'ps-01',
    plateNumber: 'IMAGE 01',
    title: 'Great Pyramids of Giza',
    location: 'Giza Plateau',
    techniqueCategory: 'Brightness, Contrast & Surface Sharpening',
    techniqueSummary:
      'Enhanced tonal separation across sunlit limestone courses using Levels/Curves contrast, moderate vibrance recovery, and non-destructive Unsharp Mask detail sharpening.',
    workflowSteps: [
      'Adjustment Layer: Brightness / Contrast (+7 brightness, +20 contrast)',
      'Vibrance / Saturation subtle warm desert recovery (+15%)',
      'Smart Sharpen / Unsharp Mask applied for crisp limestone masonry texture',
    ],
    originalImage: '/src/assets/images/ba/image1_giza_pyramids.jpg',
    editedImage: '/src/assets/images/ba/image1_giza_pyramids_edited.jpg',
    originalCaption: 'Original natural documentary frame',
    editedCaption: 'Edited: enhanced contrast, warmth & stone sharpness',
    psdReference: 'photoshop/image1.psd',
  },
  {
    id: 'ps-02',
    plateNumber: 'IMAGE 02',
    title: 'Karnak Temple Hypostyle Hall',
    location: 'Luxor, East Bank',
    techniqueCategory: 'Color Correction & Dynamic Lighting',
    techniqueSummary:
      'Balanced deep interior shadows and golden shafts of sunlight via Levels white/black-point calibration, gamma lift, and selective warmth correction.',
    workflowSteps: [
      'Levels Adjustment: Black point 5%, White point 95%, Midtone gamma 1.12',
      'Hue/Saturation & Color Balance warming stone highlights',
      'Micro-contrast sharpening on incised hieroglyphic column reliefs',
    ],
    originalImage: '/src/assets/images/ba/image2_karnak_temple.jpg',
    editedImage: '/src/assets/images/ba/image2_karnak_temple_edited.jpg',
    originalCaption: 'Original interior architectural capture',
    editedCaption: 'Edited: corrected tonal range & sunlit warmth',
    psdReference: 'photoshop/image2.psd',
  },
  {
    id: 'ps-03',
    plateNumber: 'IMAGE 03',
    title: 'Abu Simbel Cliff Facade',
    location: 'Lake Nasser, Nubia',
    techniqueCategory: 'Cropping & Composition Enhancement',
    techniqueSummary:
      'Re-composed the wide cliff scene using rule-of-thirds cropping to eliminate peripheral distractions and center visual weight on the four colossal statues of Ramesses II.',
    workflowSteps: [
      'Crop Tool: Re-framed 74% focal crop emphasizing colossal facade',
      'Horizon straightening and visual weight balance',
      'Tonal contrast & sandstone saturation refinement',
    ],
    originalImage: '/src/assets/images/ba/image3_abu_simbel.jpg',
    editedImage: '/src/assets/images/ba/image3_abu_simbel_edited.jpg',
    originalCaption: 'Original wide uncropped cliff frame',
    editedCaption: 'Edited: focused architectural crop & balanced light',
    psdReference: 'photoshop/image3.psd',
  },
  {
    id: 'ps-04',
    plateNumber: 'IMAGE 04',
    title: 'Royal Pharaoh Statue',
    location: 'Museum Collection',
    techniqueCategory: 'Subject Isolation & Background Suppression',
    techniqueSummary:
      'Isolated the black granite royal bust using tight compositional framing and a soft radial dark vignette mask to suppress distracting gallery walls while accentuating carved stone highlights.',
    workflowSteps: [
      'Subject framing & Layer Mask isolation around the granite bust',
      'Radial feathered background darkening vignette for museum spotlight depth',
      'High-pass/Unsharp clarity on carved nemes headdress and collar',
    ],
    originalImage: '/src/assets/images/ba/image4_egyptian_statue.jpg',
    editedImage: '/src/assets/images/ba/image4_egyptian_statue_edited.jpg',
    originalCaption: 'Original full gallery frame with lit background',
    editedCaption: 'Edited: isolated portrait with darkened gallery backdrop',
    psdReference: 'photoshop/image4.psd',
  },
  {
    id: 'ps-05',
    plateNumber: 'IMAGE 05',
    title: 'Luxor Temple Colonnade',
    location: 'Luxor, East Bank',
    techniqueCategory: 'Cinematic Color Grading & Contrast',
    techniqueSummary:
      'Applied split-tone twilight color grading separating cool cobalt evening skies from warm golden sandstone illumination with deepened shadow contrast.',
    workflowSteps: [
      'Curves & Color Grading: Warm gold highlights vs deep twilight blues',
      'Contrast boost (+22) preserving detail in processional sphinxes',
      'Black/white point calibration for exhibition-grade print finish',
    ],
    originalImage: '/src/assets/images/ba/image5_luxor_temple.jpg',
    editedImage: '/src/assets/images/ba/image5_luxor_temple_edited.jpg',
    originalCaption: 'Original dusk photograph',
    editedCaption: 'Edited: twilight color grading & contrast depth',
    psdReference: 'photoshop/image5.psd',
  },
];

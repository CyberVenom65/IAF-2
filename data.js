const ART_LOCATIONS = [
  {
    id: "ajanta",
    name: "Ajanta Caves",
    city: "Aurangabad, Maharashtra",
    lat: 20.5519,
    lng: 75.7033,
    period: "Ancient and Early Medieval",
    movement: "Buddhist Mural Tradition",
    years: "2nd century BCE - 6th century CE",
    description:
      "Ajanta's rock-cut monasteries preserve some of South Asia's most important surviving mural cycles, showcasing fluid linework, spiritual narratives, and courtly detail.",
    movementContext:
      "Ajanta shaped visual storytelling in Buddhist art across the Deccan and beyond, influencing iconography and painted narrative methods.",
    artistsWorks: [
      "Anonymous atelier painters under Satavahana and Vakataka patronage",
      "Jataka tale murals including scenes of Bodhisattva compassion",
      "Painted ceilings and shrine walls integrating ornament with narrative"
    ],
    history:
      "Its rediscovery in the 19th century transformed modern understanding of Indian painting traditions, proving the depth of pre-modern mural practice.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Cave_26%2C_Ajanta.jpg/1280px-Cave_26%2C_Ajanta.jpg",
    imageCredit: "Wikimedia Commons"
  },
  {
    id: "ellora",
    name: "Ellora",
    city: "Chhatrapati Sambhajinagar, Maharashtra",
    lat: 20.0268,
    lng: 75.179,
    period: "Early Medieval",
    movement: "Rock-Cut Multi-Faith Monumental Art",
    years: "6th - 10th century CE",
    description:
      "Ellora's Hindu, Buddhist, and Jain caves demonstrate shared artisan networks and extraordinary sculptural planning.",
    movementContext:
      "The site reveals how sacred architecture and sculpture evolved through patronage competition and dialogue between traditions.",
    artistsWorks: [
      "Kailasa Temple (Cave 16), monolithic excavation",
      "Narrative reliefs from Shaiva and Vaishnava mythology",
      "Jain cave sculptures emphasizing refined detail"
    ],
    history:
      "Ellora marks a peak in engineering-led religious art, where carving from top-down created integrated architecture-sculpture ensembles.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Courtyard_and_Mahabharata_Reliefs_at_the_Kailasa_Temple%2C_Ellora_01.jpg/1280px-Courtyard_and_Mahabharata_Reliefs_at_the_Kailasa_Temple%2C_Ellora_01.jpg",
    imageCredit: "Wikimedia Commons"
  },
  {
    id: "jaipur",
    name: "Jaipur",
    city: "Jaipur, Rajasthan",
    lat: 26.9124,
    lng: 75.7873,
    period: "Early Modern",
    movement: "Rajput and Jaipur Miniature Painting",
    years: "17th - 19th century",
    description:
      "Jaipur developed a courtly miniature practice balancing Mughal influence with regional aesthetics, especially in portraiture and devotional themes.",
    movementContext:
      "Workshops connected patronage, manuscript production, and pigment trade, helping codify northern painting conventions.",
    artistsWorks: [
      "Court atelier manuscripts and portraits",
      "Krishna and Ragamala themed miniatures",
      "Astronomical and ceremonial visual documentation"
    ],
    history:
      "Miniatures from Jaipur circulated through royal gift exchange, extending stylistic influence into other Rajput courts.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/Jaipur_03-2016_20_City_Palace_complex.jpg/1280px-Jaipur_03-2016_20_City_Palace_complex.jpg",
    imageCredit: "Wikimedia Commons"
  },
  {
    id: "thanjavur",
    name: "Thanjavur",
    city: "Thanjavur, Tamil Nadu",
    lat: 10.7867,
    lng: 79.1378,
    period: "Medieval to Early Modern",
    movement: "Chola Bronzes and Tanjore Painting",
    years: "9th - 19th century",
    description:
      "Thanjavur links the Chola bronze legacy with later gilded Tanjore panel painting, both rooted in temple-centered devotional culture.",
    movementContext:
      "The region demonstrates continuity between sculptural ritual art and painted icon production for households and shrines.",
    artistsWorks: [
      "Nataraja bronzes from the Chola sphere",
      "Tanjore paintings with gold foil and relief work",
      "Temple mural and icon workshop lineages"
    ],
    history:
      "This south Indian node is key to understanding bhakti aesthetics expressed through movement, ornament, and ritual use.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Brihadisvara_Temple_during_Maha_Shivaratri-WUS03611_%28edit%29.jpg/1280px-Brihadisvara_Temple_during_Maha_Shivaratri-WUS03611_%28edit%29.jpg",
    imageCredit: "Wikimedia Commons"
  },
  {
    id: "hampi",
    name: "Hampi",
    city: "Vijayanagara region, Karnataka",
    lat: 15.335,
    lng: 76.46,
    period: "Late Medieval",
    movement: "Vijayanagara Temple Sculpture and Murals",
    years: "14th - 16th century",
    description:
      "Hampi's sacred and royal complexes preserve a visual language of imperial ambition, ritual performance, and dense narrative carving.",
    movementContext:
      "Vijayanagara aesthetics bridged older southern forms with innovations in temple planning, public ritual imagery, and court spectacle.",
    artistsWorks: [
      "Sculptural programs at Virupaksha and Vittala temples",
      "Mural remains in temple interiors",
      "Iconographic cycles tied to royal patronage"
    ],
    history:
      "After the 1565 defeat at Talikota, many artists dispersed, carrying Vijayanagara idioms into Nayaka and Deccan contexts.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/b/bb/Stone_Chariot_at_Hampi%2C_Karnataka.jpg",
    imageCredit: "Wikimedia Commons"
  },
  {
    id: "kolkata",
    name: "Kolkata",
    city: "Kolkata, West Bengal",
    lat: 22.5726,
    lng: 88.3639,
    period: "Colonial and Modern",
    movement: "Bengal School and Kalighat Painting",
    years: "19th - 20th century",
    description:
      "Kolkata hosted both bazaar-based Kalighat painting and institutional nationalist modernism through the Bengal School.",
    movementContext:
      "Artists negotiated colonial academism, indigenous revival, and print culture in shaping modern Indian visual identity.",
    artistsWorks: [
      "Abanindranath Tagore's wash technique and historical subjects",
      "Nandalal Bose's pedagogical and mural practice",
      "Kalighat pats with social satire and devotional motifs"
    ],
    history:
      "As a colonial capital and print center, Kolkata became foundational to debates on tradition, modernity, and nation in art.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/Dancing_Bhairava_in_the_Indian_Museum%2C_Kolkata_02.jpg/1280px-Dancing_Bhairava_in_the_Indian_Museum%2C_Kolkata_02.jpg",
    imageCredit: "Wikimedia Commons"
  },
  {
    id: "santiniketan",
    name: "Santiniketan",
    city: "Birbhum, West Bengal",
    lat: 23.6773,
    lng: 87.6846,
    period: "Modern",
    movement: "Santiniketan School",
    years: "20th century",
    description:
      "Santiniketan fostered interdisciplinary, craft-sensitive modernism that rethought the relationship between art, environment, and community.",
    movementContext:
      "Kala Bhavana encouraged experimentation with murals, printmaking, pedagogy, and pan-Asian aesthetic exchange.",
    artistsWorks: [
      "Nandalal Bose's wall works and pedagogy",
      "Benode Behari Mukherjee's murals",
      "Ramkinkar Baij's modernist sculpture"
    ],
    history:
      "Rabindranath Tagore's educational vision turned Santiniketan into a major modern art laboratory beyond colonial metropolitan centers.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Santali_Wikipedia_Workshop_at_Visva-Bharati_University%2C_Santiniketan.jpg/1280px-Santali_Wikipedia_Workshop_at_Visva-Bharati_University%2C_Santiniketan.jpg",
    imageCredit: "Wikimedia Commons"
  },
  {
    id: "mumbai",
    name: "Mumbai",
    city: "Mumbai, Maharashtra",
    lat: 19.076,
    lng: 72.8777,
    period: "Post-Independence Modern",
    movement: "Progressive Artists' Group",
    years: "1947 onward",
    description:
      "Mumbai became a decisive site for post-independence modernism through artists who fused international languages with subcontinental histories.",
    movementContext:
      "Urban galleries, film culture, and cosmopolitan debate made the city central to twentieth-century experimentation.",
    artistsWorks: [
      "F.N. Souza's expressionist figuration",
      "M.F. Husain's narrative modernism",
      "S.H. Raza's geometric and metaphysical abstractions"
    ],
    history:
      "The Progressive Artists' Group challenged colonial academism and revivalist orthodoxies, resetting the terms of modern Indian art.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Panoramic_view_of_Taj_Palace_Hotel_and_Taj_Tower_with_the_iconic_Gateway_of_India_in_the_background.jpg/1280px-Panoramic_view_of_Taj_Palace_Hotel_and_Taj_Tower_with_the_iconic_Gateway_of_India_in_the_background.jpg",
    imageCredit: "Wikimedia Commons"
  },
  {
    id: "baroda",
    name: "Vadodara (Baroda)",
    city: "Vadodara, Gujarat",
    lat: 22.3072,
    lng: 73.1812,
    period: "Late Modern and Contemporary",
    movement: "Baroda School",
    years: "1960s onward",
    description:
      "Vadodara's Faculty of Fine Arts became an influential center for narrative figuration, critical pedagogy, and material experimentation.",
    movementContext:
      "The Baroda context linked studio practice with social critique, print culture, and art-historical scholarship.",
    artistsWorks: [
      "Gulam Mohammed Sheikh's narrative canvases",
      "Bhupen Khakhar's everyday figuration",
      "Nasreen Mohamedi's rigorous abstraction"
    ],
    history:
      "Baroda helped decentralize art discourse from older metros and nurtured generations of artists and curators.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/Laxmi_Vilas_Palace_-_Vadodara.jpg/1280px-Laxmi_Vilas_Palace_-_Vadodara.jpg",
    imageCredit: "Wikimedia Commons"
  },
  {
    id: "raghurajpur",
    name: "Raghurajpur",
    city: "Puri district, Odisha",
    lat: 19.8944,
    lng: 85.8335,
    period: "Early Modern to Contemporary",
    movement: "Pattachitra and Ritual Scroll Painting",
    years: "16th century onward",
    description:
      "Raghurajpur remains a living heritage village for Pattachitra, where painting, performance, and temple traditions intersect.",
    movementContext:
      "The style is tied to Jagannath cultic circuits, with codified iconography and natural pigments passed through family workshops.",
    artistsWorks: [
      "Cloth and palm-leaf Pattachitra painting",
      "Narrative scrolls for devotional storytelling",
      "Associated crafts such as talapatra engraving"
    ],
    history:
      "This location highlights continuity and adaptation in artisanal lineages within contemporary cultural tourism.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Pattachitra_artist_at_work_in_Odisha%2C_India.jpg/1280px-Pattachitra_artist_at_work_in_Odisha%2C_India.jpg",
    imageCredit: "Wikimedia Commons"
  },
  {
    id: "kochi",
    name: "Kochi",
    city: "Kochi, Kerala",
    lat: 9.9312,
    lng: 76.2673,
    period: "Contemporary",
    movement: "Kochi-Muziris Biennale Network",
    years: "2012 onward",
    description:
      "Kochi emerged as a major contemporary art platform through biennale circuits connecting local histories to global practices.",
    movementContext:
      "Temporary exhibitions, repurposed heritage spaces, and public programming reshaped how contemporary art reaches wider audiences.",
    artistsWorks: [
      "Site-specific installations in Fort Kochi",
      "Cross-disciplinary works in video, performance, and archive practice",
      "Regional and international artist collaborations"
    ],
    history:
      "The biennale expanded India's contemporary art geography beyond Delhi and Mumbai-centric institutional ecosystems.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Fort_Kochi_-_Fisher_-_1.jpg/1280px-Fort_Kochi_-_Fisher_-_1.jpg",
    imageCredit: "Wikimedia Commons"
  },
  {
    id: "srinagar",
    name: "Srinagar",
    city: "Srinagar, Jammu and Kashmir",
    lat: 34.0837,
    lng: 74.7973,
    period: "Medieval to Contemporary",
    movement: "Kashmiri Papier-Mache and Decorative Arts",
    years: "15th century onward",
    description:
      "Srinagar's artisan traditions exemplify Persianate influence adapted into local decorative vocabularies across objects and architecture.",
    movementContext:
      "Workshops sustained courtly and mercantile demand while preserving techniques of layering, lacquer, and floral arabesque motifs.",
    artistsWorks: [
      "Naqashi-painted papier-mache objects",
      "Wood carving and khatamband ceiling traditions",
      "Hybrid ornamental programs in domestic and sacred spaces"
    ],
    history:
      "Kashmiri arts demonstrate transregional exchange routes linking Central Asia, Iran, and the Himalayan cultural sphere.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Dal_lake_by_Ahanger_HOBO.jpg/1280px-Dal_lake_by_Ahanger_HOBO.jpg",
    imageCredit: "Wikimedia Commons"
  }
];

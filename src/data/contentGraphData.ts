import type { SubjectPageProps } from '../components/common/SubjectPage';

export const RICH_CONTENT_MODULES: Record<string, SubjectPageProps> = {
  preamble: {
    title: 'Preamble to the Constitution of India',
    subtitle: 'Based on Jawaharlal Nehru’s Objective Resolution (13 Dec 1946) — encapsulates the source of authority, nature of the Indian State, and core constitutional values.',
    paper: 'GS-II Polity',
    accent: '#C45D30',
    syllabusPath: '/syllabus/polity',
    subTopics: {
      sovereign: {
        title: 'Nature of the State',
        badge: '5 Core Adjectives',
        details: 'Declares India to be a Sovereign, Socialist, Secular, Democratic, Republic. "Socialist", "Secular", and "Integrity" were inserted by the 42nd Constitutional Amendment Act, 1976.',
        keyPoints: [
          'Sovereign: Complete internal & external independence; free to conduct foreign policy.',
          'Socialist: Democratic socialism (mixed economy & welfare state, not Marxist state socialism).',
          'Secular: Positive secularism — equal respect for all religions (Sarva Dharma Sambhava).',
          'Democratic: Representative parliamentary democracy with Universal Adult Franchise.',
          'Republic: Elected head of state (President), zero hereditary monarchy.',
        ],
        examTip: 'Remember the exact chronological sequence: Sovereign → Socialist → Secular → Democratic → Republic (frequently tested in Prelims!).',
      },
      objectives: {
        title: 'Objectives: Justice, Liberty, Equality, Fraternity',
        badge: 'Ideals & Sources',
        details: 'Defines the socio-economic and political goals guiding legislation, administration, and judicial interpretation across the Republic.',
        keyPoints: [
          'Justice (Social, Economic, Political) — inspired by the Russian Revolution (1917).',
          'Liberty (Thought, Expression, Belief, Faith, Worship) — French Revolution ideal.',
          'Equality (Status and Opportunity) — reinforced by Articles 14–18.',
          'Fraternity (Dignity of Individual + Unity & Integrity of the Nation).',
        ],
        landmarkCasesOrExamples: [
          'Berubari Union (1960): Initially held Preamble is NOT a part of the Constitution.',
          'Kesavananda Bharati (1973): Overruled Berubari — Preamble IS an integral part & amendable without altering Basic Structure.',
          'LIC of India (1995): Reaffirmed Preamble as an integral part of the Constitution.',
        ],
      },
      amendability: {
        title: 'Enforceability & Amendability',
        badge: 'Article 368',
        details: 'The Preamble is non-justiciable (cannot be enforced directly in courts) and is neither a source of power nor a prohibition upon the powers of the legislature. Amended ONLY once (42nd Amendment, 1976).',
        keyPoints: [
          'Date of adoption: 26 November 1949 (Constitution Day).',
          'Date of commencement: 26 January 1950 (Republic Day).',
          'Serves as the key to open the mind of the Constitution-makers during ambiguity.',
        ],
        examTip: 'Prelims trap: "Preamble has legal effect independent of other parts" is FALSE (asked in UPSC Prelims 2020!).',
      },
    },
    flashcards: [
      { front: 'Which 3 words were added to the Preamble by the 42nd Amendment (1976)?', back: 'Socialist, Secular, and Integrity.' },
      { front: 'Which landmark Supreme Court case held the Preamble is an integral part of the Constitution?', back: 'Kesavananda Bharati v. State of Kerala (1973) — reaffirmed in LIC of India (1995).' },
      { front: 'Is the Preamble justiciable in a court of law?', back: 'No. Its provisions are non-enforceable independently, though it guides constitutional interpretation.' },
    ],
    quiz: [
      {
        question: 'Which of the following is the correct order of adjectives in the Indian Preamble?',
        options: [
          'Sovereign, Secular, Socialist, Democratic, Republic',
          'Sovereign, Socialist, Secular, Democratic, Republic',
          'Sovereign, Democratic, Socialist, Secular, Republic',
          'Democratic, Sovereign, Socialist, Secular, Republic',
        ],
        correctIndex: 1,
        explanation: 'The exact wording reads: "SOVEREIGN SOCIALIST SECULAR DEMOCRATIC REPUBLIC".',
      },
      {
        question: 'The ideal of Justice (Social, Economic and Political) in the Preamble is drawn from:',
        options: ['French Revolution', 'American Constitution', 'Russian Revolution', 'Irish Constitution'],
        correctIndex: 2,
        explanation: 'Social, economic, and political justice were inspired by the Russian Revolution (1917); Liberty, Equality & Fraternity came from the French Revolution.',
      },
    ],
  },
  fr: {
    title: 'Fundamental Rights (Part III)',
    subtitle: 'Articles 12–35 — known as the Magna Carta of India, guaranteeing enforceable civil liberties against arbitrary State action.',
    paper: 'GS-II Polity',
    accent: '#C45D30',
    syllabusPath: '/syllabus/polity',
    subTopics: {
      equality: {
        title: 'Right to Equality (Art 14–18)',
        badge: 'Articles 14–18',
        details: 'Balances Equality before Law (British Rule of Law) with Equal Protection of Laws (US — equals treated equally), enabling affirmative action for marginalized groups.',
        keyPoints: [
          'Art 14: Equality before law & equal protection of laws.',
          'Art 15–16: Non-discrimination & equality of opportunity (enables reservations).',
          'Art 17: Abolition of Untouchability (absolute right).',
          'Art 18: Abolition of titles (Bharat Ratna/Padma awards excluded per Balaji Raghavan).',
        ],
      },
      freedom: {
        title: 'Right to Freedom & Life (Art 19–22)',
        badge: 'Articles 19–22',
        details: 'Guarantees six democratic freedoms (Art 19 — citizens only) and expands Article 21 into a vast repository of human dignity rights.',
        keyPoints: [
          'Art 20: Protection against ex-post facto law, double jeopardy & self-incrimination.',
          'Art 21: Protection of life & personal liberty (NEVER suspended even in Emergency!).',
          'Art 21A: Free & compulsory education (6–14 yrs) — 86th Amendment 2002.',
          'Art 22: Safeguards against arrest, detention & preventive detention.',
        ],
        landmarkCasesOrExamples: [
          'Maneka Gandhi (1978): Introduced "Due Process" fairness into Art 21.',
          'K.S. Puttaswamy (2017): Right to Privacy is intrinsic to Art 21.',
        ],
      },
      remedies: {
        title: 'Constitutional Remedies & 5 Writs',
        badge: 'Article 32 & 226',
        details: 'Dr. B.R. Ambedkar called Article 32 the "Heart and Soul" of the Constitution because it empowers citizens to directly approach the Supreme Court for enforcement of FRs.',
        keyPoints: [
          'Habeas Corpus: Produce the detained person before the court.',
          'Mandamus: Command a public official to perform a legal duty.',
          'Prohibition & Certiorari: Prevent or quash excess jurisdiction by lower courts.',
          'Quo Warranto: Challenge illegal usurpation of a public office.',
        ],
        examTip: 'High Courts (Art 226) enjoy wider writ jurisdiction than the Supreme Court (Art 32) because they can issue writs for ordinary legal rights too.',
      },
    },
    flashcards: [
      { front: 'Which Fundamental Rights are available ONLY to Indian citizens?', back: 'Articles 15, 16, 19, 29, and 30.' },
      { front: 'Which two Articles can NEVER be suspended during a National Emergency?', back: 'Articles 20 and 21 (44th Constitutional Amendment Act, 1978).' },
    ],
    quiz: [
      {
        question: 'Which writ literally means "by what authority"?',
        options: ['Mandamus', 'Certiorari', 'Quo Warranto', 'Habeas Corpus'],
        correctIndex: 2,
        explanation: 'Quo Warranto checks the legality of a person’s claim to a public office.',
      },
    ],
  },
  dpsp: {
    title: 'Directive Principles of State Policy (Part IV)',
    subtitle: 'Articles 36–51 — borrowed from the Irish Constitution, laying down non-justiciable socio-economic ideals to build a Welfare State.',
    paper: 'GS-II Polity',
    accent: '#C45D30',
    syllabusPath: '/syllabus/polity',
    subTopics: {
      socialistic: {
        title: 'Socialistic Principles',
        badge: 'Art 38, 39, 39A, 41–43A, 47',
        details: 'Aim to minimize income inequalities, ensure livelihood, equal pay for equal work, free legal aid (39A), humane work conditions, and worker participation in management (43A).',
        keyPoints: [
          'Art 39(b) & (c): Equitable distribution of resources & prevent concentration of wealth.',
          'Art 39A: Equal justice & free legal aid (42nd Amendment, led to NALSA).',
        ],
      },
      gandhian: {
        title: 'Gandhian Principles',
        badge: 'Art 40, 43, 43B, 46–48',
        details: 'Reflect Mahatma Gandhi’s vision of village self-reliance (Gram Swaraj), cottage industries, cooperative societies (43B — 97th Amendment), and prohibition.',
        keyPoints: [
          'Art 40: Organization of Village Panchayats (implemented via 73rd Amendment!).',
          'Art 43B: Promotion of cooperative societies.',
        ],
      },
      liberal: {
        title: 'Liberal-Intellectual Principles',
        badge: 'Art 44, 45, 48A, 49–51',
        details: 'Promote Uniform Civil Code (Art 44), early childhood care (Art 45), environment & wildlife protection (Art 48A), separation of judiciary from executive (Art 50), and international peace (Art 51).',
        landmarkCasesOrExamples: [
          'Minerva Mills (1980): Constitution is founded on the bedrock of balance between FR (Part III) and DPSP (Part IV).',
        ],
      },
    },
    flashcards: [
      { front: 'Which Article directs the State to promote a Uniform Civil Code?', back: 'Article 44 (Liberal-Intellectual DPSP).' },
      { front: 'Which case established harmony between Fundamental Rights and DPSP?', back: 'Minerva Mills v. Union of India (1980).' },
    ],
    quiz: [
      {
        question: 'Protection and improvement of environment & wildlife is enshrined in which DPSP Article?',
        options: ['Article 40', 'Article 44', 'Article 48A', 'Article 51'],
        correctIndex: 2,
        explanation: 'Article 48A (added by the 42nd Amendment, 1976) directs the State to protect and improve the environment and safeguard forests and wildlife.',
      },
    ],
  },
  soil: {
    title: 'Soil Types of India (ICAR Classification)',
    subtitle: 'Eight ICAR soil groups driven by parent rock, relief, climate, vegetation, and time — shaping India’s cropping patterns.',
    paper: 'GS-I Geography',
    accent: '#1E3A6D',
    syllabusPath: '/syllabus/geography',
    subTopics: {
      alluvial: {
        title: 'Alluvial Soil (~43% Area)',
        badge: 'Indo-Gangetic Plains',
        details: 'Most widespread and fertile soil formed by silt deposited by Himalayan rivers. Divided into Bhangar (old, kankar nodules) and Khadar (new, annually renewed).',
        keyPoints: ['Rich in Potash & Lime; deficient in Nitrogen, Phosphorus & Humus.', 'Supports Rice, Wheat, Sugarcane, Jute & Pulses.'],
      },
      black: {
        title: 'Black / Regur Soil (~15% Area)',
        badge: 'Deccan Basaltic Trap',
        details: 'Derived from volcanic basaltic lava across Maharashtra, Gujarat, MP, and Karnataka. Known as "self-ploughing" soil due to swelling when wet and deep cracking when dry.',
        keyPoints: ['High moisture retention — ideal for Cotton, Soybean & Sugarcane.', 'Rich in Calcium, Magnesium, Iron & Potash; poor in N & P.'],
      },
      laterite: {
        title: 'Red & Laterite Soils',
        badge: 'Peninsular & High-Rain Belts',
        details: 'Red soil gets its hue from iron oxide diffusion in crystalline rocks. Laterite forms via intense leaching under high temperature and heavy rainfall (Western Ghats, Meghalaya).',
        keyPoints: ['Laterite suits Tea, Coffee, Cashew & Rubber; used as building bricks.'],
      },
    },
    flashcards: [
      { front: 'Why is Black Cotton Soil called "self-ploughing"?', back: 'Its clay content swells when wet and shrinks/develops wide cracks when dry, naturally aerating the soil.' },
    ],
    quiz: [
      {
        question: 'Which soil type is formed primarily by intense leaching in areas of high temperature and heavy rainfall?',
        options: ['Alluvial Soil', 'Black Soil', 'Laterite Soil', 'Arid Soil'],
        correctIndex: 2,
        explanation: 'Laterite soils result from intense leaching of lime and silica under tropical monsoon heat and heavy rainfall.',
      },
    ],
  },
  vegetation: {
    title: 'Natural Vegetation of India',
    subtitle: 'Five major forest biomes shaped by rainfall (>200 cm down to <50 cm) and Himalayan altitude gradients.',
    paper: 'GS-I Geography',
    accent: '#1E3A6D',
    syllabusPath: '/syllabus/geography',
    subTopics: {
      evergreen: {
        title: 'Tropical Evergreen & Semi-Evergreen',
        badge: '>200 cm Rainfall',
        details: 'Found in Western Ghats, Andaman & Nicobar, and Northeast India. Multi-layered canopy with no definite leaf-shedding season.',
        keyPoints: ['Species: Rosewood, Mahogany, Ebony, Cinchona.'],
      },
      deciduous: {
        title: 'Tropical Deciduous (Monsoon Forests)',
        badge: '70–200 cm • Largest Cover',
        details: 'Most widespread forest type in India (~65% cover). Trees shed leaves in the dry summer season to conserve moisture.',
        keyPoints: ['Moist (100–200 cm): Teak, Sal, Bamboo, Sandalwood.', 'Dry (70–100 cm): Tendu, Palas, Khair, Amaltas.'],
      },
      mangrove: {
        title: 'Littoral & Mangrove Forests',
        badge: 'Coastal Deltas',
        details: 'Salt-tolerant tidal ecosystems (Sundarbans, Bhitarkanika, Pichavaram, Gulf of Kutch) featuring breathing roots (pneumatophores) and vivipary.',
        keyPoints: ['Vital Blue Carbon sinks & cyclone surge buffers (MISHTI scheme).'],
      },
    },
    flashcards: [
      { front: 'Which forest type covers the largest geographical area in India?', back: 'Tropical Deciduous (Monsoon) Forests.' },
    ],
    quiz: [
      {
        question: 'Pneumatophores (breathing roots) are a characteristic adaptation of:',
        options: ['Alpine Tundra', 'Mangrove Forests', 'Tropical Thorn Forests', 'Moist Deciduous Forests'],
        correctIndex: 1,
        explanation: 'Mangroves grow in waterlogged saline mud with low oxygen, so specialized pneumatophore roots protrude upward to breathe.',
      },
    ],
  },
  growth: {
    title: 'Economic Growth, GDP & Development',
    subtitle: 'Understanding national income accounting (GDP/GVA), inflation metrics (CPI vs WPI), inclusive growth, and multidimensional poverty.',
    paper: 'GS-III Economy',
    accent: '#C68B1E',
    syllabusPath: '/syllabus/economy',
    subTopics: {
      gdp: {
        title: 'GDP, GNP & GVA',
        badge: 'National Accounts',
        details: 'GDP measures final goods & services within domestic borders; GVA measures production-side value added at basic prices (`GDP = GVA + Product Taxes - Subsidies`).',
        keyPoints: ['Real GDP strips out inflation using the GDP Deflator.', 'Services sector accounts for ~55% of India’s GVA.'],
      },
      inflation: {
        title: 'CPI vs WPI & Inflation Targeting',
        badge: '4% ± 2% Target',
        details: 'CPI Combined (retail prices including services, food ~45.86%) is tracked by RBI’s MPC for flexible inflation targeting. WPI covers wholesale goods only.',
        keyPoints: ['Demand-pull vs Cost-push inflation.', 'Stagflation = high inflation + stagnant growth + high unemployment.'],
      },
    },
    flashcards: [
      { front: 'Which inflation index does the RBI Monetary Policy Committee officially target?', back: 'CPI Combined (Consumer Price Index), at 4% ± 2%.' },
    ],
    quiz: [
      {
        question: 'Which of the following is included in CPI but NOT in WPI in India?',
        options: ['Crude Oil', 'Manufactured Goods', 'Services', 'Minerals'],
        correctIndex: 2,
        explanation: 'WPI only tracks prices of goods in wholesale markets, whereas CPI includes services like housing, education, and healthcare.',
      },
    ],
  },
  laws: {
    title: 'Environmental Laws & Institutions in India',
    subtitle: 'Statutory spine of environmental protection: WPA 1972, EPA 1986, Biodiversity Act 2002, Forest Rights Act 2006, and NGT 2010.',
    paper: 'GS-III Environment',
    accent: '#1B7A4E',
    syllabusPath: '/syllabus/environment',
    subTopics: {
      wpa: {
        title: 'Wildlife Protection Act, 1972',
        badge: 'WPA 1972 (Amended 2022)',
        details: 'Provides legal protection to flora/fauna and establishes National Parks, Wildlife Sanctuaries, Conservation Reserves, and NTCA (Project Tiger).',
        keyPoints: ['2022 Amendment streamlined Schedules (6 → 4) and aligned with CITES.', 'GEAC is constituted under EPA 1986 (NOT WPA 1972!).'],
      },
      epa: {
        title: 'Environment Protection Act, 1986',
        badge: 'Umbrella Legislation',
        details: 'Enacted post-Bhopal Gas Tragedy under Article 253 (implementing Stockholm Conference commitments). Powers EIA, CRZ, E-Waste, Plastic & GEAC rules.',
        keyPoints: ['Central Government can shut down polluting industries directly.'],
      },
      ngt: {
        title: 'NGT Act 2010 & FRA 2006',
        badge: 'Justice & Tribal Rights',
        details: 'National Green Tribunal (NGT) ensures speedy environmental justice (guided by natural justice, 6-month disposal target). Forest Rights Act (2006) recognizes Gram Sabha & tribal rights.',
        keyPoints: ['NGT does NOT hear cases under the Wildlife Protection Act 1972 or Forest Rights Act 2006!'],
      },
    },
    flashcards: [
      { front: 'Under which Act was the Genetic Engineering Appraisal Committee (GEAC) created?', back: 'Environment (Protection) Act, 1986.' },
    ],
    quiz: [
      {
        question: 'Which of the following Acts is OUTSIDE the jurisdiction of the National Green Tribunal (NGT)?',
        options: ['Water Act 1974', 'Air Act 1981', 'Wildlife Protection Act 1972', 'Biological Diversity Act 2002'],
        correctIndex: 2,
        explanation: 'NGT has jurisdiction over 7 scheduled Acts including Water, Air, EPA 1986, and Biodiversity Act — NOT the Wildlife Protection Act 1972 or Indian Forest Act.',
      },
    ],
  },
};

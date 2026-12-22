import type { FullSubject } from './upscTypes.js';

export const SYLLABUS_PART_3: FullSubject[] = [
  {
    slug: 'indian-society',
    name: 'Indian Society',
    paper: 'GS-I',
    examStage: 'Mains',
    totalMarks: '75–105 Marks (GS-I)',
    weightage: '30–40% of GS-I',
    color: '#D9534F',
    description:
      'Salient features of Indian Society, Diversity, Caste/Class, Role of Women, Population & Demographic Dividend, Urbanization, Globalization, Social Empowerment, Communalism, Regionalism & Secularism.',
    topics: [
      {
        title: 'Diversity, Caste, Secularism & Social Cohesion',
        overview:
          'Unity in diversity, Indian vs Western secularism (*Sarva Dharma Sambhava*), transformation of caste system, communalism, and regionalism challenges.',
        detailedNotes: `### 1. Indian Secularism vs Western Secularism
- **Western:** Strict wall of separation (*negative neutrality*).
- **Indian:** **Principled distance** (*positive secularism* — equal respect for all faiths, State can reform discriminatory religious practices, e.g., Art 17/25).

### 2. Women, Urbanization & Globalization
Examines **feminization of agriculture**, unpaid care work, SHGs & 106th Amendment (Nari Shakti Vandan Adhiniyam), **Smart Cities & urban slums**, and **glocalization** (cultural hybridization vs homogenization).`,
        mastery: 50,
        upscRelevance: 'Very High',
        upscTrend: '30–40% of GS-I Mains marks come from Indian Society — answer with constitutional articles, data & sociological thinkers.',
        subtopics: [
          { name: 'Indian Secularism & Diversity', articles: 'Art 25–28', description: 'Linguistic, ethnic, religious pluralism; principled distance model.' },
          { name: 'Women, Urbanization & Globalization', articles: 'SDG-5 / SDG-11', description: 'Demographic dividend, gig economy, nuclearization of families, smart cities.' },
        ],
        keyFacts: ['India’s median age is ~28–29 years, offering a golden Demographic Dividend window until ~2045.', '106th Amendment reserves 1/3 of seats in Lok Sabha & State Assemblies for women.'],
        resources: ['NCERT Class 11 & 12 Sociology', 'UNFPA & Census / NFHS-5 Highlights'],
        visuals: 'https://picsum.photos/seed/indian-society-diversity/960/440',
        images: [{ url: 'https://picsum.photos/seed/indian-society-diversity/960/440', caption: 'Pluralistic democracy, women’s empowerment, and rapid urbanization in contemporary India.' }],
        diagrams: [
          {
            title: 'GS Paper I Marks Split (250 Marks)',
            type: 'pie',
            description: 'Historical marks distribution across GS Paper I Mains subjects.',
            unit: 'Marks',
            data: [
              { name: 'Indian Society', value: 90 },
              { name: 'Geography', value: 85 },
              { name: 'Art & Culture', value: 30 },
              { name: 'Modern History', value: 30 },
              { name: 'World History', value: 15 },
            ],
          },
        ],
        pyqFocus: ['How globalization affects Indian family & elderly care', 'Indian vs Western secularism'],
        sourceUrl: 'https://censusindia.gov.in/',
      },
    ],
  },
  {
    slug: 'governance',
    name: 'Governance & Social Justice',
    paper: 'GS-II',
    examStage: 'Mains',
    totalMarks: '70–95 Marks (GS-II)',
    weightage: '30–38% of GS-II',
    color: '#0D6EFD',
    description:
      'Government policies & interventions, e-Governance, Citizen Charters, RTI, Transparency & Accountability, Role of Civil Services, NGOs/SHGs, Welfare Schemes, Health, Education & Human Resources.',
    topics: [
      {
        title: 'e-Governance, Transparency & Social Welfare',
        overview:
          'Good governance pillars (World Bank/UNDP), RTI Act 2005, Citizen Charters, Social Audits, Mission Karmayogi, NEP 2020, Ayushman Bharat, and SHG/NGO development roles.',
        detailedNotes: `### 1. Good Governance Framework
Eight principles: **Participation, Rule of Law, Transparency, Responsiveness, Consensus, Equity, Effectiveness, Accountability**.
Tools: **RTI Act 2005**, **CPGRAMS** grievance redressal, **Sevottam model** for Citizen Charters, **DBT / JAM Trinity** reducing leakages.

### 2. Social Justice & Human Development
- **Health:** Ayushman Bharat (PM-JAY), National Digital Health Mission, out-of-pocket expenditure reduction.
- **Education:** **NEP 2020** (5+3+3+4 structure, foundational literacy, GER target 50% by 2035).`,
        mastery: 45,
        upscRelevance: 'High',
        upscTrend: 'Consistent GS-II Mains questions on civil service reforms, DBT, NGO regulation (FCRA), and health/education outcomes.',
        subtopics: [
          { name: 'RTI, Citizen Charters & Sevottam', articles: 'Accountability', description: 'Social audit (Meghalaya model), Whistleblowers Act, Mission Karmayogi.' },
          { name: 'Health, Education & SHGs', articles: 'NEP 2020 / PM-JAY', description: 'Kudumbashree & NRLM SHGs, demographic human capital, vulnerable sections.' },
        ],
        keyFacts: ['Meghalaya was the first state to enact a dedicated Social Audit law.', 'Direct Benefit Transfer (DBT) has saved significant fiscal leakage via Aadhaar-seeded accounts.'],
        resources: ['2nd ARC 12th Report — Citizen Centric Administration', 'NEP 2020 & Economic Survey Social Sector'],
        visuals: 'https://picsum.photos/seed/digital-governance-india/960/440',
        images: [{ url: 'https://picsum.photos/seed/digital-governance-india/960/440', caption: 'Citizen-centric digital governance, transparency, and inclusive social welfare delivery.' }],
        diagrams: [
          {
            title: 'Sevottam Citizen-Centric Governance Model',
            type: 'flow',
            description: 'Three core pillars of public service delivery excellence.',
            data: [
              { step: '1. Citizen Charter', detail: 'Clear standards, timelines & service commitments' },
              { step: '2. Grievance Redress', detail: 'Accessible, time-bound escalation (CPGRAMS)' },
              { step: '3. Service Capability', detail: 'Digital delivery, staff training (Mission Karmayogi) & audit' },
            ],
          },
        ],
        pyqFocus: ['E-governance limitations in rural India', 'Role of SHGs in women’s empowerment'],
        sourceUrl: 'https://darpg.gov.in/',
      },
    ],
  },
  {
    slug: 'international-relations',
    name: 'International Relations',
    paper: 'GS-II',
    examStage: 'Prelims & Mains',
    totalMarks: '50–65 Marks (GS-II)',
    weightage: '20–25% of GS-II',
    color: '#2B6CB0',
    description:
      'India & Neighborhood First, Bilateral & Regional Groupings (QUAD, BRICS, G20, SCO, ASEAN, BIMSTEC, I2U2), Global Institutions (UN, WTO, IMF, World Bank), and Indian Diaspora.',
    topics: [
      {
        title: 'India’s Foreign Policy, Neighborhood & Global Groupings',
        overview:
          'Strategic autonomy, Neighborhood First, Act East, SAGAR/Indo-Pacific, Global South leadership, UNSC reforms, and major plurilateral groupings.',
        detailedNotes: `### 1. Core Foreign Policy Pillars
- **Neighborhood First & SAGAR** (*Security and Growth for All in the Region*).
- **Act East Policy** (ASEAN centrality, connectivity, Indo-Pacific).
- **Multi-alignment & Strategic Autonomy:** Balancing ties across **QUAD** (US, Japan, Australia, India), **BRICS+**, **SCO**, **G20** (African Union inducted during India’s 2023 Presidency!), and **Voice of Global South**.

### 2. International Institutions
**UN Reforms** (G4 push for permanent UNSC seat), **WTO Dispute Settlement** crisis, **IMF/World Bank** quota reforms, **IMEC** (India-Middle East-Europe Economic Corridor).`,
        mastery: 50,
        upscRelevance: 'Very High',
        upscTrend: 'High Prelims weightage on international groupings/indices + 4–5 Mains GS-II questions every year.',
        subtopics: [
          { name: 'India & Neighborhood', articles: 'South Asia', description: 'Relations with Bangladesh, Sri Lanka, Nepal, Bhutan, Maldives, China & Pakistan.' },
          { name: 'QUAD, BRICS, G20, SCO & ASEAN', articles: 'Plurilaterals', description: 'Indo-Pacific strategy, IMEC corridor, INSTC, Global South diplomacy.' },
        ],
        keyFacts: ['India is NOT a member of APEC or NATO, but is active in G20, BRICS, SCO, QUAD, and BIMSTEC.', 'African Union became a permanent member of G20 at the New Delhi Summit (2023).'],
        resources: ['MEA Annual Report (mea.gov.in)', 'The Hindu / Indian Express IR Editorials', 'Pavneet Singh / Rajiv Sikri'],
        visuals: 'https://picsum.photos/seed/global-diplomacy-summit/960/440',
        images: [{ url: 'https://picsum.photos/seed/global-diplomacy-summit/960/440', caption: 'India’s multi-aligned diplomacy connecting the Indo-Pacific, West Asia, and Global South.' }],
        diagrams: [
          {
            title: 'India’s Concentric Foreign Policy Circles',
            type: 'hierarchy',
            description: 'Strategic engagement tiers from immediate neighbors to global institutions.',
            data: [
              { level: 'Inner Circle', label: 'Neighborhood First', detail: 'South Asia connectivity, water, security & trade' },
              { level: 'Extended Circle', label: 'Indo-Pacific & West Asia', detail: 'ASEAN, GCC, SAGAR, IMEC & INSTC corridors' },
              { level: 'Global Circle', label: 'G20, UN, BRICS, QUAD', detail: 'Strategic autonomy & Voice of the Global South' },
            ],
          },
        ],
        pyqFocus: ['IMEC vs BRI implications', 'India’s role in Global South & UNSC reform'],
        sourceUrl: 'https://www.mea.gov.in/',
      },
    ],
  },
  {
    slug: 'internal-security',
    name: 'Internal Security',
    paper: 'GS-III',
    examStage: 'Mains',
    totalMarks: '40–50 Marks (GS-III)',
    weightage: '16–20% of GS-III',
    color: '#4A5568',
    description:
      'Linkages between development and extremism (LWE/Naxalism), Northeast insurgency, Terrorism, Border Management, Cyber Security & Critical Infrastructure, Money Laundering & Security Forces.',
    topics: [
      {
        title: 'Extremism, Border Management & Cybersecurity',
        overview:
          'SAMADHAN doctrine for LWE, smart border fencing (CIBMS), maritime/coastal security, FATF & PMLA against money laundering, CERT-In, and DPDP Act 2023.',
        detailedNotes: `### 1. Development & Extremism
- **LWE / Naxalism:** Rooted in land alienation, governance deficit & tribal displacement. Tackled via **SAMADHAN** (Smart leadership, Aggressive strategy, Motivation, Actionable intelligence, Dashboard KPIs, Harnessing tech, Action plan, No access to financing).
- **Border Management:** Diverse terrain (LoC, LAC, porous Indo-Nepal/Myanmar borders) → **CIBMS** smart fencing, Vibrant Villages Programme.

### 2. Cybersecurity & Money Laundering
- **Critical Information Infrastructure (NCIIPC)**, **CERT-In**, **Indian Cyber Crime Coordination Centre (I4C)**, **DPDP Act 2023**.
- **PMLA 2002** & **FATF** standards countering terror financing and narco-terrorism.`,
        mastery: 35,
        upscRelevance: 'High',
        upscTrend: 'Predictable 4 questions every Mains GS-III (always 1 on LWE/border, 1 on cyber, 1 on terror financing).',
        subtopics: [
          { name: 'LWE, Insurgency & Terrorism', articles: 'SAMADHAN', description: 'Socio-economic roots, peace accords, UAPA & NIA frameworks.' },
          { name: 'Cyber & Border Security', articles: 'CERT-In / CIBMS', description: 'Ransomware, deepfakes, coastal security architecture, Vibrant Villages.' },
        ],
        keyFacts: ['MHA oversees CAPFs (CRPF, BSF, CISF, ITBP, SSB) & Assam Rifles (operational control with Army).', 'India is a member of FATF (Financial Action Task Force).'],
        resources: ['MHA Annual Report', 'IDSA (idsa.in) Security Briefs', 'Ashok Kumar — Challenges to Internal Security of India'],
        visuals: 'https://picsum.photos/seed/cybersecurity-network-shield/960/440',
        images: [{ url: 'https://picsum.photos/seed/cybersecurity-network-shield/960/440', caption: 'Protecting critical digital infrastructure, smart borders, and financial networks.' }],
        diagrams: [
          {
            title: 'Multi-Layered Internal Security Architecture',
            type: 'flow',
            description: 'Integrated preventive, intelligence, border, and cyber defense layers.',
            data: [
              { step: 'Intelligence', detail: 'IB, R&AW, NATGRID & Multi-Agency Centre (MAC)' },
              { step: 'Border & Coastal', detail: 'BSF, ITBP, SSB, CIBMS & Indian Coast Guard' },
              { step: 'Cyber & Finance', detail: 'CERT-In, NCIIPC, I4C, ED & FIU-IND' },
              { step: 'Development', detail: 'Aspirational Districts & tribal rights eliminating root causes' },
            ],
          },
        ],
        pyqFocus: ['Cyber deterrence & ransomware threats', 'Development deficit and spread of extremism'],
        sourceUrl: 'https://www.mha.gov.in/',
      },
    ],
  },
  {
    slug: 'ethics',
    name: 'Ethics & Integrity',
    paper: 'GS-IV',
    examStage: 'Mains',
    totalMarks: '250 Marks (125 Theory + 125 Case Studies)',
    weightage: '100% of GS-IV',
    color: '#7C3AED',
    description:
      'Ethics & Human Interface, Attitude, Aptitude & Foundational Civil Service Values, Emotional Intelligence, Moral Thinkers (Indian & Western), Probity in Governance, and Ethical Case Studies.',
    topics: [
      {
        title: 'Foundational Values, Thinkers & Probity in Governance',
        overview:
          'Nolan Committee Seven Principles, Emotional Intelligence, Kant/Mill/Aristotle vs Gandhi/Kautilya/Buddha, Code of Conduct vs Code of Ethics, and structured Case Study analysis.',
        detailedNotes: `### 1. Seven Nolan Principles of Public Life
**Selflessness, Integrity, Objectivity, Accountability, Openness, Honesty, Leadership.**
Combined with **Emotional Intelligence (EI)** (Self-awareness, Self-regulation, Motivation, Empathy, Social skills — Daniel Goleman).

### 2. Moral Thinkers & Philosophies
- **Western:** **Aristotle** (Virtue Ethics — Golden Mean), **Kant** (Deontology — Categorical Imperative), **Mill/Bentham** (Utilitarianism — greatest good), **John Rawls** (Veil of Ignorance / Justice as Fairness).
- **Indian:** **Gandhi** (Truth, Ahimsa, Trusteeship, Seven Social Sins), **Buddha** (Eightfold Path, Karuna), **Kautilya** (*Rajadharma*), **Swami Vivekananda** (Practical Vedanta).

### 3. Case Study Framework (125 Marks = 50% of Paper!)
1. Identify **Facts & Ethical Dilemma** (e.g., Efficiency vs Empathy, Law vs Conscience).
2. Map **Stakeholders & Impact**.
3. Evaluate **Options** (merits, demerits, ethical lens).
4. Choose the **Best Balanced Course of Action** backed by constitutional/public service values.`,
        mastery: 40,
        upscRelevance: 'Very High',
        upscTrend: 'Highest ROI paper in Mains — crisp examples + frameworks consistently boost scores to 120–140/250.',
        subtopics: [
          { name: 'Ethics, Attitude & EI', articles: 'Theory (125m)', description: 'Nolan principles, impartiality, empathy, tolerance, emotional intelligence in administration.' },
          { name: 'Moral Thinkers & Probity', articles: 'Philosophers', description: 'Aristotle, Kant, Rawls, Gandhi, Kautilya, Citizen Charters, conflict of interest.' },
          { name: 'Case Studies', articles: '125 Marks (50%)', description: 'Structured stakeholder-option-justification methodology.' },
        ],
        keyFacts: ['GS-IV splits strictly 50/50: 125 Marks Theory + 125 Marks Case Studies.', '2nd ARC 4th Report (Ethics in Governance) is the gold-standard reference.'],
        resources: ['2nd ARC 4th Report — Ethics in Governance', 'Lexicon for Ethics, Integrity & Aptitude', 'Michael Sandel — Justice (Concepts)'],
        visuals: 'https://picsum.photos/seed/ethics-balance-justice/960/440',
        images: [{ url: 'https://picsum.photos/seed/ethics-balance-justice/960/440', caption: 'Balancing constitutional law, empathy, integrity, and public accountability in decision-making.' }],
        diagrams: [
          {
            title: 'GS-IV Case Study Decision Framework',
            type: 'flow',
            description: 'Repeatable 5-step structure for scoring high on Ethics Case Studies (125 Marks).',
            data: [
              { step: '1. Core Dilemma', detail: 'State the exact ethical conflict (e.g., Duty vs Compassion)' },
              { step: '2. Stakeholders', detail: 'Citizens, vulnerable groups, department, public exchequer' },
              { step: '3. Evaluate Options', detail: 'List 3–4 realistic courses of action with pros & cons' },
              { step: '4. Ethical Justification', detail: 'Apply Constitution, Kant, Utilitarianism, Gandhi or Nolan Principles' },
              { step: '5. Long-Term Fix', detail: 'Systemic reform, transparency & grievance safeguard' },
            ],
          },
        ],
        pyqFocus: ['Conflict of interest vs probity', 'Real-life ethical dilemmas of District Magistrates'],
        sourceUrl: 'https://darpg.gov.in/',
      },
    ],
  },
  {
    slug: 'csat-essay',
    name: 'CSAT & Essay',
    paper: 'Prelims-II & Essay',
    examStage: 'Prelims & Mains',
    totalMarks: '200 (CSAT) + 250 (Essay)',
    weightage: '33% Qualifying + 250 Mains',
    color: '#0F766E',
    description:
      'Prelims CSAT Paper II (Reading Comprehension, Logical Reasoning, Quantitative Aptitude, Data Interpretation) and Mains Essay Paper (2 × 125 Marks: Philosophical & Socio-Economic Themes).',
    topics: [
      {
        title: 'CSAT Mastery & Essay Writing Blueprint',
        overview:
          'Qualifying CSAT strategy (minimum 66/200 = 33%) across RC passages, Number System, Permutations & Reasoning, plus the PESTLE multidimensional structure for high-scoring Mains Essays.',
        detailedNotes: `### 1. CSAT Paper II (80 Qs, 200 Marks, Qualifying 33%)
- **Reading Comprehension (~26–28 Qs):** Inference, assumption, corollary, main idea — stick strictly to the passage.
- **Quant & Numeracy (~30–35 Qs):** Number system (divisibility, remainders, unit digits), Percentages, Ratios, Time/Speed/Work, Permutation & Combination.
- **Logical Reasoning (~18–22 Qs):** Syllogisms, seating arrangement, blood relations, calendars, coding.

### 2. Mains Essay Paper (2 Essays × 125 Marks, 1000–1200 words each)
Use the **PESTLE + Temporal** framework: Past → Present → Future across **Political, Economic, Social, Technological, Legal, Environmental, and Ethical** dimensions with smooth transitions, anecdotes, and balanced optimism.`,
        mastery: 50,
        upscRelevance: 'Very High',
        upscTrend: 'CSAT difficulty rose sharply (2022–2024); Essay increasingly features philosophical & abstract quotes.',
        subtopics: [
          { name: 'Reading Comprehension & Logic', articles: '~45 Qs', description: 'Assumptions, inferences, syllogisms, data sufficiency.' },
          { name: 'Quantitative Aptitude', articles: '~35 Qs', description: 'Number system, PnC, probability, percentages, speed-distance.' },
          { name: 'Essay Architecture (PESTLE)', articles: '250 Marks', description: 'Anecdote intro, multidimensional body, coherent transitions, visionary conclusion.' },
        ],
        keyFacts: ['Negative marking in CSAT is −0.833 per wrong answer (+2.5 for correct).', 'Every essay requires 1000–1200 words and strong narrative flow (avoid bullet lists).'],
        resources: ['UPSC Official CSAT PYQs (2015–2024)', 'Toppers’ Essay Copies & Yojana/Kurukshetra'],
        visuals: 'https://picsum.photos/seed/essay-logic-writing/960/440',
        images: [{ url: 'https://picsum.photos/seed/essay-logic-writing/960/440', caption: 'Structured analytical thinking for CSAT reasoning and multidimensional Mains essays.' }],
        diagrams: [
          {
            title: 'CSAT Question Distribution (80 Qs Avg)',
            type: 'pie',
            description: 'Approximate split of Prelims Paper II questions.',
            unit: 'Qs',
            data: [
              { name: 'Quant & Number System', value: 34 },
              { name: 'Reading Comprehension', value: 27 },
              { name: 'Logical Reasoning', value: 19 },
            ],
          },
        ],
        pyqFocus: ['Number system divisibility & remainder theorems', 'Philosophical essay brainstorming'],
        sourceUrl: 'https://upsc.gov.in/',
      },
    ],
  },
  {
    slug: 'geography-optional',
    name: 'Geography Optional',
    paper: 'Optional I & II',
    examStage: 'Mains Optional',
    totalMarks: '500 Marks (2 × 250)',
    weightage: '28% of Written Merit',
    color: '#047857',
    description:
      'Paper I (Principles of Physical & Human Geography, Models & Theories) and Paper II (Geography of India: Physical, Agriculture, Industries, Regional Development & Contemporary Issues).',
    topics: [
      {
        title: 'Paper I: Geomorphology, Climatology & Models',
        overview:
          'Davis vs Penck slope theories, plate tectonics, Köppen/Thornthwaite climates, Von Thunen, Weber, Christaller Central Place Theory, and Mackinder Heartland Theory.',
        detailedNotes: `Covers theoretical foundations across **Physical Geography** (Geomorphology, Climatology, Oceanography, Biogeography, Environmental Geography) and **Human Geography** (Perspectives, Economic, Population & Settlement, Regional Planning, Models & Theories). Draw crisp labelled maps and schematic diagrams in every answer.`,
        mastery: 25,
        upscRelevance: 'High',
        upscTrend: 'Strong overlap with GS-I Geography & GS-III Environment; heavy emphasis on diagrams and Indian case studies.',
        subtopics: [
          { name: 'Physical Geography & Models', articles: 'Paper I Sec A', description: 'Cycle of erosion, air masses, marine deposits, ecosystem conservation.' },
          { name: 'Human & Economic Theories', articles: 'Paper I Sec B', description: 'Von Thunen, Weber industrial location, Christaller, Growth Pole, Limits to Growth.' },
        ],
        keyFacts: ['High overlap (~35%) with GS Paper I & III saves total preparation time.', 'Mandatory map-pointing question in Paper II carries 20 marks.'],
        resources: ['Savindra Singh — Physical Geography', 'Majid Husain — Human Geography & Models'],
        visuals: 'https://picsum.photos/seed/geography-optional-atlas/960/440',
        images: [{ url: 'https://picsum.photos/seed/geography-optional-atlas/960/440', caption: 'Spatial theories, regional planning, and cartographic analysis for Geography Optional.' }],
        diagrams: [
          {
            title: 'Geography Optional Paper Split',
            type: 'bar',
            description: 'Marks structure across Optional Papers I & II.',
            unit: 'Marks',
            data: [
              { name: 'Paper I Physical', value: 125 },
              { name: 'Paper I Human', value: 125 },
              { name: 'Paper II Map/Phys', value: 125 },
              { name: 'Paper II Economy', value: 125 },
            ],
          },
        ],
        pyqFocus: ['Christaller vs Losch theories', 'Regional planning & river linking in India'],
        sourceUrl: 'https://upsc.gov.in/',
      },
    ],
  },
  {
    slug: 'public-administration-optional',
    name: 'Public Administration Optional',
    paper: 'Optional I & II',
    examStage: 'Mains Optional',
    totalMarks: '500 Marks (2 × 250)',
    weightage: '28% of Written Merit',
    color: '#4338CA',
    description:
      'Paper I (Administrative Theory, Thinkers, Behavior, Accountability, Public Policy, Financial Admin) and Paper II (Indian Administration: Constitutional Framework, Civil Services, District & Local Admin).',
    topics: [
      {
        title: 'Administrative Thinkers & Indian Administration',
        overview:
          'Weber’s Bureaucracy, Taylor, Fayol, Elton Mayo, Herbert Simon, Dwight Waldo, NPM & Good Governance linked with Indian civil service reforms, CAG, District Collector, and PRIs.',
        detailedNotes: `PubAd offers **direct synergy with GS-II Governance, GS-IV Ethics, and Essay**. Always interlink Paper I thinkers (e.g., Herbert Simon’s bounded rationality, Riggs’ prismatic society) with real Indian administrative examples in Paper II (e.g., Mission Karmayogi, Aspirational Districts, Sevottam).`,
        mastery: 20,
        upscRelevance: 'High',
        upscTrend: 'Interlinking Paper I theory directly into Paper II Indian case studies yields top marks.',
        subtopics: [
          { name: 'Administrative Theory & Thinkers', articles: 'Paper I', description: 'Classical, Human Relations, Systems, NPM, Public Choice, Accountability.' },
          { name: 'Indian Administration', articles: 'Paper II', description: 'Evolution (Kautilya to British), PMO, Cabinet Secretariat, District Admin, State Finance.' },
        ],
        keyFacts: ['Overlaps strongly with GS-II Polity/Governance & GS-IV Ethics.', 'Concise syllabus ideal for iterative revision.'],
        resources: ['Mohit Bhattacharya — New Horizons of Public Administration', 'Prasad & Prasad — Administrative Thinkers', '2nd ARC Reports'],
        visuals: 'https://picsum.photos/seed/public-admin-optional/960/440',
        images: [{ url: 'https://picsum.photos/seed/public-admin-optional/960/440', caption: 'Linking classical & modern administrative thinkers to Indian public governance.' }],
        diagrams: [
          {
            title: 'Evolution of Public Administration Paradigms',
            type: 'timeline',
            description: 'Core theoretical shifts across Paper I.',
            data: [
              { period: '1887–1930s', label: 'Classical', detail: 'Wilson, Taylor, Fayol, Weber bureaucracy' },
              { period: '1930s–50s', label: 'Human Relations', detail: 'Mayo, Barnard, Simon bounded rationality' },
              { period: '1968–70s', label: 'NPA', detail: 'Minnowbrook I: relevance, equity & values' },
              { period: '1990s–Present', label: 'NPM & Governance', detail: 'Efficiency, citizen charters & digital state' },
            ],
          },
        ],
        pyqFocus: ['Relevance of Weberian bureaucracy today', 'Digital governance & accountability mechanisms'],
        sourceUrl: 'https://upsc.gov.in/',
      },
    ],
  },
  {
    slug: 'history-optional',
    name: 'History Optional',
    paper: 'Optional I & II',
    examStage: 'Mains Optional',
    totalMarks: '500 Marks (2 × 250)',
    weightage: '28% of Written Merit',
    color: '#9A3412',
    description:
      'Paper I (Sources, Ancient & Medieval India + 50-mark Historical Map Question) and Paper II (Modern India 1707–1964 & World History 1700–1991).',
    topics: [
      {
        title: 'Historiography, Maps & Modern/World Synthesis',
        overview:
          'Deep analytical study of primary sources, archaeological sites (mandatory Paper I map question), agrarian structures, debates on feudalism/18th century, freedom struggle, and global revolutions.',
        detailedNotes: `History Optional rewards **historiographical depth** (Marxist, Nationalist, Cambridge, Subaltern interpretations) paired with sharp **map accuracy** on 20 Ancient/Medieval historical sites in Paper I (worth 50 marks!).`,
        mastery: 30,
        upscRelevance: 'High',
        upscTrend: 'High predictability in Paper I maps; strong overlap with GS-I History, Art & Culture, and Essay.',
        subtopics: [
          { name: 'Paper I: Ancient, Medieval & Maps', articles: '250 Marks', description: 'Archaeology, Vedic/Mauryan/Gupta economy, Sultanate/Mughal debates, 20 map sites.' },
          { name: 'Paper II: Modern & World', articles: '250 Marks', description: 'Colonialism, nationalism, Partition, Enlightenment, World Wars, Cold War.' },
        ],
        keyFacts: ['The 20-site map question in Paper I is worth 50 marks (highest scoring section).', 'Historiographical views differentiate average answers from topper scripts.'],
        resources: ['Upinder Singh — Ancient India', 'Satish Chandra — Medieval India', 'Sekhar Bandyopadhyay & Ranjan Chakrabarti'],
        visuals: 'https://picsum.photos/seed/history-optional-scrolls/960/440',
        images: [{ url: 'https://picsum.photos/seed/history-optional-scrolls/960/440', caption: 'Primary sources, archaeological maps, and historiographical debates across four eras.' }],
        diagrams: [
          {
            title: 'History Optional Paper Structure',
            type: 'bar',
            description: 'Distribution of marks across Papers I and II.',
            unit: 'Marks',
            data: [
              { name: 'Paper I Map Q', value: 50 },
              { name: 'Ancient & Medieval', value: 200 },
              { name: 'Modern India', value: 125 },
              { name: 'World History', value: 125 },
            ],
          },
        ],
        pyqFocus: ['Indian Feudalism debate', '18th-century dark age vs regional dynamism'],
        sourceUrl: 'https://upsc.gov.in/',
      },
    ],
  },
];

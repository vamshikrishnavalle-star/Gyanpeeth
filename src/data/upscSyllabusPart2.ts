import type { FullSubject } from './upscTypes.js';

export const SYLLABUS_PART_2: FullSubject[] = [
  {
    slug: 'economy',
    name: 'Economy',
    paper: 'GS-III',
    examStage: 'Prelims & Mains',
    totalMarks: '250 Marks (GS-III)',
    weightage: '13–16% Prelims',
    color: '#C68B1E',
    description:
      'Macroeconomics, National Income, Monetary Policy & RBI, Fiscal Policy & Budgeting, Banking & Capital Markets, Agriculture, Infrastructure, Inclusive Growth, and External Sector (BoP/WTO).',
    topics: [
      {
        title: 'National Income, Growth & Inflation',
        overview:
          'GDP, GNP, NDP, Nominal vs Real GDP, GVA at basic prices, GDP Deflator vs CPI vs WPI, inclusive growth, Multidimensional Poverty Index (MPI), and Human Development Index (HDI).',
        detailedNotes: `### 1. GDP & GVA Accounting
- **GDP (Market Price):** Total value of final goods & services produced within domestic territory (\`GDP = C + I + G + (X - M)\`).
- **GVA (Basic Prices):** Production-side measure (\`GVA + Product Taxes - Product Subsidies = GDP\`). Base year in India: 2011–12 (revision underway).
- **Real vs Nominal GDP:** Real GDP removes inflation via the GDP Deflator.

### 2. Inflation Measures
- **CPI Combined (NSO):** Retail prices (food weight ~45.86%) — used by **RBI for Inflation Targeting (4% ± 2%)**.
- **WPI (Office of Economic Adviser, DPIIT):** Wholesale goods only (excludes services).`,
        mastery: 35,
        upscRelevance: 'Very High',
        upscTrend: 'Conceptual MCQs on GDP vs GVA, Real vs Nominal growth, CPI vs WPI, and Multidimensional Poverty.',
        subtopics: [
          { name: 'GDP, GNP & GVA', articles: 'National Accounts', description: 'Factor cost vs Basic price vs Market price; ICOR & capital formation.' },
          { name: 'Inflation & Unemployment', articles: 'CPI / WPI / PLFS', description: 'Demand-pull vs cost-push, stagflation, Phillips curve, disguised & structural unemployment.' },
        ],
        keyFacts: [
          'Services sector contributes over 54% of India’s Gross Value Added (GVA).',
          'NITI Aayog’s National MPI tracks Health, Education, and Standard of Living across 12 indicators.',
        ],
        resources: ['Economic Survey of India', 'NCERT Class 12 — Introductory Macroeconomics', 'Nitin Singhania / Ramesh Singh Indian Economy'],
        visuals: 'https://picsum.photos/seed/indian-economy-growth/960/440',
        images: [{ url: 'https://picsum.photos/seed/indian-economy-growth/960/440', caption: 'Structural transformation of India’s economy across agriculture, industry, and services.' }],
        diagrams: [
          {
            title: 'India GVA Share by Sector (Approx. %)',
            type: 'pie',
            description: 'Approximate sectoral contribution to India’s Gross Value Added.',
            unit: '%',
            data: [
              { name: 'Services', value: 55 },
              { name: 'Industry & Mfg', value: 27 },
              { name: 'Agriculture & Allied', value: 18 },
            ],
          },
        ],
        pyqFocus: ['Determinants of potential GDP', 'CPI vs WPI differences'],
        sourceUrl: 'https://www.indiabudget.gov.in/',
      },
      {
        title: 'Monetary Policy & Banking System',
        overview:
          'RBI mandate, Monetary Policy Committee (MPC), Liquidity Adjustment Facility (Repo, SDF, MSF, Reverse Repo), CRR, SLR, OMO, NPAs, Basel III norms, and Digital Currency (e-Rupee/CBDC).',
        detailedNotes: `### 1. RBI Monetary Policy Tools
- **Quantitative Tools:** **Repo Rate** (short-term lending to banks against collateral), **SDF** (Standing Deposit Facility — uncollateralized liquidity absorption), **MSF** (penal overnight window), **CRR** (cash with RBI, no interest), **SLR** (liquid assets held by banks), **OMO** (Open Market Operations).
- **MPC (2016 Amendment):** 6 members (3 RBI + 3 Govt nominees); Governor holds casting vote; Flexible Inflation Targeting **4% ± 2% CPI**.

### 2. Banking Reforms & Stability
- **Twin Balance Sheet Problem**, **IBC 2016** (Insolvency & Bankruptcy Code — 180+90 days resolution), **NARCL** (Bad Bank), **Basel III** (Capital Adequacy Ratio & Liquidity Coverage Ratio).`,
        mastery: 45,
        upscRelevance: 'Very High',
        upscTrend: 'Nearly 3–5 Prelims questions every year on RBI rate hikes, liquidity effects, bond yields, and NBFCs.',
        subtopics: [
          { name: 'MPC & Quantitative Tools', articles: 'RBI Act 1934', description: 'Repo, SDF, MSF, Bank Rate, CRR, SLR, Operation Twist, Sterilization.' },
          { name: 'NPAs, IBC & Basel III', articles: 'Banking Health', description: 'Gross vs Net NPA, PCA framework, deposit insurance (DICGC ₹5 lakh), CBDC.' },
        ],
        keyFacts: [
          'Raising the Repo rate contracts money supply, cools inflation, and tends to strengthen the rupee.',
          'RBI is also Banker to the Government and Manager of Public Debt.',
        ],
        resources: ['RBI Annual Report & Monetary Policy Statement', 'Vivek Singh / Mrunal Economy Notes'],
        visuals: 'https://picsum.photos/seed/rbi-banking-finance/960/440',
        images: [{ url: 'https://picsum.photos/seed/rbi-banking-finance/960/440', caption: 'Central banking, inflation targeting, and India’s digital payment architecture (UPI & CBDC).' }],
        diagrams: [
          {
            title: 'Monetary Policy Transmission Chain',
            type: 'flow',
            description: 'How an RBI Repo Rate change propagates into real inflation and GDP.',
            data: [
              { step: '1. RBI Changes Repo Rate', detail: 'Cost of overnight borrowing shifts for commercial banks' },
              { step: '2. Bank Rates Adjust', detail: 'EBLR-linked home, auto & corporate loan rates respond' },
              { step: '3. Credit & Demand Shift', detail: 'Higher rates curb borrowing & cool aggregate demand' },
              { step: '4. Inflation Stabilizes', detail: 'CPI converges toward the 4% ± 2% policy target' },
            ],
          },
        ],
        pyqFocus: ['Effect of expansionary monetary policy (Prelims)', 'Role of Lender of Last Resort & SDF'],
        sourceUrl: 'https://rbi.org.in/',
      },
      {
        title: 'Fiscal Policy, Union Budget & Taxation',
        overview:
          'Revenue vs Capital receipts/expenditure, Fiscal/Revenue/Primary Deficits, FRBM Act targets, Direct vs Indirect taxes (GST), Finance Commission grants, and Public Debt.',
        detailedNotes: `### 1. Budget Components (Article 112 — Annual Financial Statement)
- **Revenue Account:** Recurring items (Tax/Non-tax receipts; Salaries, Interest payments, Subsidies).
- **Capital Account:** Asset-creating/liability-changing items (Borrowings, Disinvestment; Roads, Railways, Defence Capex).

### 2. Key Deficit Indicators
- **Fiscal Deficit:** Total Expenditure − Total Receipts (excl. borrowings).
- **Revenue Deficit:** Revenue Expenditure − Revenue Receipts.
- **Effective Revenue Deficit:** Revenue Deficit − Grants for creation of capital assets.
- **Primary Deficit:** Fiscal Deficit − Interest Payments.

### 3. Taxation & GST (101st Amendment)
**GST** unified indirect taxes under a destination-based value-added tax governed by the **GST Council (Art 279A)**. Direct tax focus: progressive slabs, corporate tax competitiveness, BEPS/Global Minimum Tax.`,
        mastery: 40,
        upscRelevance: 'Very High',
        upscTrend: 'Heavy focus on Revenue vs Capital classification, deficit reduction glide paths, and Capex multiplier.',
        subtopics: [
          { name: 'Budget & Deficit Math', articles: 'Article 112 / FRBM', description: 'Fiscal, Revenue, Primary deficits; Monetization of deficit; Escape clause.' },
          { name: 'GST & Tax Reforms', articles: 'Article 279A', description: 'CGST/SGST/IGST, Inverted Duty Structure, Direct Tax Code reforms.' },
        ],
        keyFacts: [
          'Capital expenditure (roads/rail) has a much higher GDP multiplier (~2.5x) than revenue expenditure.',
          'Interest payments form the single largest component of Union revenue expenditure.',
        ],
        resources: ['Union Budget Highlights (indiabudget.gov.in)', 'PRS Budget Analysis'],
        visuals: 'https://picsum.photos/seed/union-budget-economy/960/440',
        images: [{ url: 'https://picsum.photos/seed/union-budget-economy/960/440', caption: 'Union Budget allocation balancing fiscal consolidation with public capital expenditure.' }],
        diagrams: [
          {
            title: 'Deficit Hierarchy Comparison (Illustrative % of GDP)',
            type: 'bar',
            description: 'Relative magnitude of India’s key fiscal deficit indicators.',
            unit: '% GDP',
            data: [
              { name: 'Fiscal Deficit', value: 4.9 },
              { name: 'Revenue Deficit', value: 1.8 },
              { name: 'Primary Deficit', value: 1.4 },
              { name: 'Eff. Rev. Deficit', value: 0.7 },
            ],
          },
        ],
        pyqFocus: ['Capital vs Revenue expenditure items in Prelims', 'Ways & Means Advances (WMA) & FRBM Act'],
        sourceUrl: 'https://www.indiabudget.gov.in/',
      },
      {
        title: 'Agriculture, MSP & Food Processing',
        overview:
          'Cropping patterns, irrigation, MSP & procurement (FCI/CACP), PDS reforms (NFSA 2013), WTO Amber/Green/Blue Box subsidies, e-NAM, FPOs, and food processing supply chains.',
        detailedNotes: `### 1. Minimum Support Price (MSP) & Procurement
CACP recommends MSP for **22 mandated crops** (plus FRP for sugarcane) considering A2, A2+FL, and C2 cost formulas. **Public Distribution System (PDS)** under **NFSA 2013** covers 67% population (75% rural, 50% urban).

### 2. WTO Agricultural Subsidies
- **Green Box:** Non-trade-distorting (R&D, training) — unlimited.
- **Blue Box:** Production-limiting direct payments.
- **Amber Box:** Trade-distorting (MSP, fertilizer/power subsidies) — capped by *de minimis* (10% for developing countries; Peace Clause protects food security stockholding).`,
        mastery: 38,
        upscRelevance: 'Very High',
        upscTrend: 'Crucial Mains GS-III section (~50 marks every year) plus Prelims questions on MSP crops and WTO boxes.',
        subtopics: [
          { name: 'MSP, CACP & PDS', articles: '22+1 Crops', description: 'A2+FL vs C2 formulas, buffer stocks, One Nation One Ration Card, Shanta Kumar panel.' },
          { name: 'Food Processing & e-Tech', articles: 'PM-KISAN / e-NAM', description: 'Mega Food Parks, Cold Chain, Nano Urea, PM-FME, Drone Didi.' },
        ],
        keyFacts: [
          'Micro-irrigation (drip & sprinkler under PMKSY) raises water-use efficiency by 40–60%.',
          'Agricultural exports focus on rice, marine products, spices, sugar, and buffalo meat.',
        ],
        resources: ['Economic Survey — Agriculture Chapter', 'Ministry of Agriculture Annual Report'],
        visuals: 'https://picsum.photos/seed/india-agriculture-fields/960/440',
        images: [{ url: 'https://picsum.photos/seed/india-agriculture-fields/960/440', caption: 'Modernizing Indian agriculture through micro-irrigation, e-NAM, and food processing.' }],
        diagrams: [
          {
            title: 'Agri Farm-to-Fork Supply Chain',
            type: 'flow',
            description: 'End-to-end value chain linking farmers, markets, storage, and consumers.',
            data: [
              { step: 'Inputs & Credit', detail: 'Seeds, Kisan Credit Card, Soil Health Card, PM-KISAN' },
              { step: 'Production', detail: 'Irrigation (PMKSY), crop diversification, precision farming' },
              { step: 'Storage & Processing', detail: 'Cold chains, FPO silos, Mega Food Parks' },
              { step: 'Market & PDS', detail: 'e-NAM digital mandis, MSP procurement, NFSA distribution' },
            ],
          },
        ],
        pyqFocus: ['WTO Peace Clause & Amber Box subsidies', 'Crop diversification & Zero Budget Natural Farming'],
        sourceUrl: 'https://agricoop.nic.in/',
      },
      {
        title: 'External Sector, Balance of Payments & Infrastructure',
        overview:
          'Balance of Payments (Current vs Capital Account), FDI vs FPI, Exchange Rate (NEER/REER), Forex Reserves, WTO/FTAs, PM GatiShakti, and PPP models (BOT, HAM, EPC).',
        detailedNotes: `### 1. Balance of Payments (BoP)
- **Current Account:** Visible goods trade + Invisible services (IT/BPO exports) + Transfers (remittances — India #1 globally!).
- **Capital Account:** **FDI** (long-term ownership, stable) vs **FPI** (portfolio hot money, volatile), External Commercial Borrowings (ECB), NRI deposits.

### 2. Infrastructure & PPP Models
- **EPC:** Govt funds 100%, private builds.
- **BOT (Toll/Annuity):** Private builds, operates, recovers toll, transfers back.
- **HAM (Hybrid Annuity Model):** 40% Govt funding during construction + 60% private annuity — balances risk.
- **PM GatiShakti:** Integrated GIS master plan connecting Rail, Road, Ports, Airports, and Waterways.`,
        mastery: 32,
        upscRelevance: 'High',
        upscTrend: 'Prelims tests NEER/REER, Current Account Deficit, FDI vs FPI, and Forex Reserve components.',
        subtopics: [
          { name: 'BoP & Exchange Rate', articles: 'CA + KA = 0', description: 'Convertibility (full on Current, partial on Capital), NEER vs REER, depreciation effects.' },
          { name: 'Infrastructure & PPP', articles: 'PM GatiShakti / NIP', description: 'EPC, BOT, HAM, InvITs, National Monetisation Pipeline.' },
        ],
        keyFacts: [
          'Forex Reserves = Foreign Currency Assets + Gold + SDRs (IMF) + Reserve Tranche Position.',
          'Depreciation boosts exports but raises oil/import bills and inflation.',
        ],
        resources: ['Economic Survey — External Sector & Infrastructure', 'RBI BoP Releases'],
        visuals: 'https://picsum.photos/seed/india-ports-trade/960/440',
        images: [{ url: 'https://picsum.photos/seed/india-ports-trade/960/440', caption: 'Maritime trade corridors, ports, and multi-modal logistics under PM GatiShakti.' }],
        diagrams: [
          {
            title: 'Balance of Payments Structure',
            type: 'hierarchy',
            description: 'Dual-account accounting of India’s economic transactions with the world.',
            data: [
              { level: 'Current Account', label: 'Goods, Services & Remittances', detail: 'Merchandise deficit offset by IT services & remittances' },
              { level: 'Capital Account', label: 'FDI, FPI, ECB & Loans', detail: 'Long-term investment + external borrowings' },
              { level: 'Forex Reserves', label: 'RBI Buffer', detail: 'FCA + Gold + SDR + IMF Reserve Tranche' },
            ],
          },
        ],
        pyqFocus: ['REER vs NEER interpretation', 'FDI vs FPI volatility impact'],
        sourceUrl: 'https://commerce.gov.in/',
      },
    ],
  },
  {
    slug: 'environment',
    name: 'Environment',
    paper: 'GS-III',
    examStage: 'Prelims & Mains',
    totalMarks: '250 Marks (GS-III)',
    weightage: '13–15% Prelims',
    color: '#2D8F6F',
    description:
      'Ecology & Ecosystems, Biodiversity & Protected Areas (National Parks, Biosphere Reserves, Ramsar Sites), Climate Change & Global Conventions (UNFCCC, COP, CBD), Pollution, EIA & Disaster Management.',
    topics: [
      {
        title: 'Ecology, Ecosystems & Biogeochemical Cycles',
        overview:
          'Levels of organization, energy flow (10% Lindeman rule), food webs, ecological pyramids, succession (primary/secondary), ecotones, edge effect, and carbon/nitrogen/phosphorus cycles.',
        detailedNotes: `### 1. Energy Flow & Ecological Pyramids
Energy flows **unidirectionally** through trophic levels (~10% transferred up per Lindeman's Law; 90% lost as heat).
- **Pyramid of Energy:** ALWAYS upright.
- **Pyramid of Biomass:** Upright on land, **inverted in oceans** (phytoplankton reproduce fast with low standing biomass).
- **Bioaccumulation vs Biomagnification:** Accumulation inside one organism vs concentration rising up trophic levels (e.g., DDT, Mercury).

### 2. Biogeochemical Cycles
- **Gaseous:** Carbon, Nitrogen (*Rhizobium*, *Nitrobacter*, *Pseudomonas* denitrification), Water.
- **Sedimentary:** Phosphorus, Sulphur (rock weathering — slower cycles).`,
        mastery: 52,
        upscRelevance: 'High',
        upscTrend: 'Reliable Prelims questions on Nitrogen fixation, bio-geochemical cycles, ecological niche, and keystone species.',
        subtopics: [
          { name: 'Food Chains & Pyramids', articles: '10% Law', description: 'Producers, consumers, decomposers, upright vs inverted pyramids.' },
          { name: 'Biogeochemical Cycles', articles: 'C, N, P, S Cycles', description: 'Eutrophication, ocean acidification, nitrogen-fixing bacteria.' },
        ],
        keyFacts: [
          'An ecotone (e.g., mangroves/estuaries) often exhibits higher biodiversity due to the Edge Effect.',
          'Phosphorus cycle lacks a gaseous atmospheric phase.',
        ],
        resources: ['NCERT Class 12 Biology — Last 4 Chapters', 'Shankar IAS Environment'],
        visuals: 'https://picsum.photos/seed/mangrove-ecosystem/960/440',
        images: [{ url: 'https://picsum.photos/seed/mangrove-ecosystem/960/440', caption: 'Coastal mangrove ecotones acting as carbon sinks and storm-surge buffers.' }],
        diagrams: [
          {
            title: 'Lindeman 10% Energy Pyramid (kcal)',
            type: 'bar',
            description: 'Energy available decreases roughly 10× at each higher trophic level.',
            unit: 'kcal',
            data: [
              { name: 'Producers', value: 10000 },
              { name: 'Primary Consumers', value: 1000 },
              { name: 'Secondary Consumers', value: 100 },
              { name: 'Apex Predators', value: 10 },
            ],
          },
        ],
        pyqFocus: ['Biological nitrogen fixation & nitrifying bacteria', 'Eutrophication & algal blooms'],
        sourceUrl: 'https://moef.gov.in/',
      },
      {
        title: 'Biodiversity, Protected Areas & Environmental Acts',
        overview:
          'In-situ vs Ex-situ conservation, Wildlife Protection Act 1972, National Parks, Biosphere Reserves (UNESCO MAB), Tiger Reserves, Project Elephant, Ramsar Wetlands, and Biodiversity Act 2002.',
        detailedNotes: `### 1. Protected Area Network (WPA 1972)
- **National Parks:** Strictest protection; no grazing/forestry; boundaries fixed by State legislature.
- **Wildlife Sanctuaries:** Limited regulated human activities allowed.
- **Biosphere Reserves (18 in India, 12 UNESCO MAB):** Three concentric zones — **Core** (undisturbed), **Buffer** (research/eco-tourism), **Transition** (sustainable human livelihood).

### 2. Flagship Species & Ramsar Wetlands
**Project Tiger (1973)** / NTCA, **Project Elephant (1992)**, **Project Cheetah (Kuno NP)**, **MISHTI** (Mangroves), **Amrit Dharohar** (Wetlands). India leads Asia in **Ramsar Sites** (85+ designated wetlands; *Montreux Record* tracks threatened sites: Keoladeo NP & Loktak Lake).`,
        mastery: 45,
        upscRelevance: 'Very High',
        upscTrend: '3–5 Prelims questions yearly on National Parks, endemic species (IUCN status), Ramsar wetlands, and WPA 1972 amendments.',
        subtopics: [
          { name: 'National Parks & Biosphere Reserves', articles: 'WPA 1972', description: 'Core-Buffer-Transition zoning, Tiger Reserves, Community & Conservation Reserves.' },
          { name: 'Ramsar & Environmental Laws', articles: 'EPA 1986 / FRA 2006', description: 'Biodiversity Act 2002, Forest Rights Act, Coastal Regulation Zone (CRZ), NGT 2010.' },
        ],
        keyFacts: [
          'Nilgiri (1986) was India’s first Biosphere Reserve (spanning TN, Kerala, Karnataka).',
          'Chilika Lake was removed from the Montreux Record after successful ecological restoration.',
        ],
        resources: ['MoEFCC Annual Report', 'ENVIS Wildlife Portal', 'Shankar IAS / PMF IAS Environment'],
        visuals: 'https://picsum.photos/seed/indian-tiger-wildlife/960/440',
        images: [{ url: 'https://picsum.photos/seed/indian-tiger-wildlife/960/440', caption: 'India’s conservation network protecting flagship species and biodiverse hotspots.' }],
        diagrams: [
          {
            title: 'Biosphere Reserve Zonation Model',
            type: 'hierarchy',
            description: 'Concentric UNESCO MAB conservation design reconciling ecology and livelihoods.',
            data: [
              { level: 'Core Zone', label: 'Strictly Protected', detail: 'Zero human interference; natural baseline monitoring' },
              { level: 'Buffer Zone', label: 'Research & Education', detail: 'Scientific study, limited eco-tourism & restoration' },
              { level: 'Transition Zone', label: 'Sustainable Use', detail: 'Local communities, eco-friendly farming & forestry' },
            ],
          },
        ],
        pyqFocus: ['Species habitat & IUCN status matching', 'Biodiversity Hotspots in India (Himalaya, Western Ghats, Indo-Burma, Sundaland)'],
        sourceUrl: 'https://wiienvis.nic.in/',
      },
      {
        title: 'Climate Change, Conventions & India’s Net Zero',
        overview:
          'Greenhouse gases, Paris Agreement (NDCs), UNFCCC COP summits, Loss & Damage Fund, Carbon Markets, Montreal/Kigali Protocol, CBD Kunming-Montreal 30×30, and India’s Panchamrit targets.',
        detailedNotes: `### 1. India’s Panchamrit Targets (COP26 Glasgow)
1. **500 GW** non-fossil energy capacity by 2030.
2. **50%** energy requirement from renewables by 2030.
3. Reduce projected carbon emissions by **1 billion tonnes** by 2030.
4. Cut carbon intensity of GDP by **45%** by 2030 (from 2005 levels).
5. Achieve **Net Zero by 2070**.

### 2. Major Global Agreements
- **Paris Agreement (2015):** Limit warming well below 2°C (aim 1.5°C); nationally determined contributions (NDCs) & CBDR-RC.
- **Kigali Amendment (Montreal Protocol):** Phase down HFCs (potent GHGs).
- **Kunming-Montreal Global Biodiversity Framework:** Protect **30% of land & oceans by 2030**.`,
        mastery: 42,
        upscRelevance: 'Very High',
        upscTrend: 'Frequent questions on COP outcomes, Carbon Credit Trading Scheme, Green Hydrogen, ISA, CDRI, and LiFE Mission.',
        subtopics: [
          { name: 'UNFCCC, Paris & COP Summits', articles: 'CBDR-RC', description: 'Loss & Damage Fund, Article 6 Carbon Markets, NCQG climate finance.' },
          { name: 'India’s Climate Initiatives', articles: 'Net Zero 2070', description: 'International Solar Alliance (ISA), CDRI, National Green Hydrogen Mission, Mission LiFE.' },
        ],
        keyFacts: [
          'International Solar Alliance (ISA) is headquartered in Gurugram, India.',
          'Green Credits Programme incentivizes voluntary pro-environment actions.',
        ],
        resources: ['UNEP Emissions Gap Report', 'IPCC AR6 Synthesis Highlights', 'PIB Climate Releases'],
        visuals: 'https://picsum.photos/seed/solar-renewable-india/960/440',
        images: [{ url: 'https://picsum.photos/seed/solar-renewable-india/960/440', caption: 'Scaling utility solar parks, wind corridors, and green hydrogen toward Net Zero 2070.' }],
        diagrams: [
          {
            title: 'India’s 2030 Non-Fossil & Net Zero Progress Path',
            type: 'bar',
            description: 'Key quantitative milestones under India’s updated NDC & Panchamrit targets.',
            unit: '% / GW',
            data: [
              { name: '2030 Non-Fossil (GW)', value: 500 },
              { name: '2024 Installed (GW)', value: 205 },
              { name: 'RE Share Target (%)', value: 50 },
              { name: 'Intensity Cut (%)', value: 45 },
            ],
          },
        ],
        pyqFocus: ['Montreal Protocol vs Kigali vs Kyoto Protocol', 'Greenwashing & Carbon Border Adjustment Mechanism (CBAM)'],
        sourceUrl: 'https://unfccc.int/',
      },
      {
        title: 'Pollution, EIA & Disaster Management',
        overview:
          'Air quality (NAQI, PM2.5/PM10, BS-VI), water/plastic/e-waste rules, Environmental Impact Assessment (EIA), NDMA (DM Act 2005), Sendai Framework, and urban floods/landslides/heatwaves.',
        detailedNotes: `### 1. Pollution Control Frameworks
- **National Air Quality Index (NAQI):** 8 pollutants (PM10, PM2.5, NO2, SO2, CO, O3, NH3, Pb). **NCAP** targets 40% PM reduction by 2026.
- **Extended Producer Responsibility (EPR):** Mandatory recycling targets for Plastic, E-Waste, Battery, and Tyre rules.
- **EIA Lifecycle:** Screening → Scoping → Public Hearing → Appraisal → Environmental Clearance & Post-Monitoring.

### 2. Disaster Management (DM Act 2005)
Shift from relief-centric to **proactive risk reduction** aligned with the **Sendai Framework (2015–2030)**. Tiered institutions: **NDMA** (PM-chaired) → **SDMA** (CM) → **DDMA** (District Collector) + **NDRF** & **CDRI**.`,
        mastery: 40,
        upscRelevance: 'High',
        upscTrend: 'Mains GS-III asks 1–2 disaster management questions yearly (urban floods, GLOFs, heatwaves, landslides).',
        subtopics: [
          { name: 'Air, Water & Waste Rules', articles: 'NAQI / EPR', description: 'NCAP, BS-VI norms, E-waste & Single-use plastic bans, CPCB/SPCB roles.' },
          { name: 'NDMA & Sendai Framework', articles: 'DM Act 2005', description: 'Preparedness, mitigation, early warning systems (IMD/INCOIS), Build Back Better.' },
        ],
        keyFacts: [
          'CO2 is NOT among the 8 pollutants measured in India’s National Air Quality Index (NAQI).',
          'Sendai Framework sets 7 global targets and 4 priorities for disaster risk reduction.',
        ],
        resources: ['NDMA Guidelines (ndma.gov.in)', 'CPCB Air Quality Bulletins'],
        visuals: 'https://picsum.photos/seed/disaster-resilience-india/960/440',
        images: [{ url: 'https://picsum.photos/seed/disaster-resilience-india/960/440', caption: 'Integrated early-warning systems, EIA compliance, and resilient infrastructure.' }],
        diagrams: [
          {
            title: 'Disaster Management Cycle',
            type: 'flow',
            description: 'Continuous risk-reduction loop adopted under India’s DM Act 2005 & Sendai Framework.',
            data: [
              { step: '1. Prevention & Mitigation', detail: 'Hazard zonation, building codes, mangroves & wetlands' },
              { step: '2. Preparedness', detail: 'Early warning (IMD/INCOIS), mock drills & community training' },
              { step: '3. Response', detail: 'NDRF/SDRF search, rescue, relief & medical triage' },
              { step: '4. Recovery', detail: 'Build Back Better resilient infrastructure & insurance' },
            ],
          },
        ],
        pyqFocus: ['Pollutants included in NAQI', 'Glacial Lake Outburst Floods (GLOF) & Urban Floods'],
        sourceUrl: 'https://ndma.gov.in/',
      },
    ],
  },
  {
    slug: 'science-tech',
    name: 'Science & Tech',
    paper: 'GS-III',
    examStage: 'Prelims & Mains',
    totalMarks: '250 Marks (GS-III)',
    weightage: '8–12% Prelims',
    color: '#6B4FA0',
    description:
      'Space Technology (ISRO), Defence & Missiles, Biotechnology & Health, Emerging Tech (AI, Quantum, 5G/6G, Semiconductors, Blockchain), Cybersecurity, and Nuclear/Renewable Energy.',
    topics: [
      {
        title: 'Space Technology & ISRO Missions',
        overview:
          'Launch vehicles (PSLV, GSLV/LVM3, SSLV, NGLV), orbits (LEO, MEO, GEO, Lagrange points), Chandrayaan-3, Aditya-L1, Gaganyaan, NavIC, and private space ecosystem (IN-SPACe).',
        detailedNotes: `### 1. Launch Vehicles & Orbits
- **PSLV:** 4-stage (Solid-Liquid-Solid-Liquid) workhorse for Polar/Sun-Synchronous Orbits.
- **LVM3 (GSLV Mk-III):** 3-stage with **Cryogenic upper stage (CE-20)** for heavy GTO & lunar/human missions.
- **SSLV:** Quick-turnaround launcher for small LEO satellites.

### 2. Landmark Missions
- **Chandrayaan-3 (2023):** First soft landing near the Lunar South Pole (*Shiv Shakti Point*).
- **Aditya-L1:** Solar observatory at Sun-Earth Lagrange Point **L1** (~1.5 million km away).
- **Gaganyaan:** India’s human spaceflight programme to 400 km LEO.`,
        mastery: 55,
        upscRelevance: 'Very High',
        upscTrend: 'Consistent Prelims MCQs on orbits, cryogenic engines, NavIC, and deep-space telescopes (JWST, XPoSat).',
        subtopics: [
          { name: 'Launch Vehicles & Propulsion', articles: 'PSLV / LVM3 / Cryo', description: 'Solid, liquid, cryogenic, and semi-cryogenic engines; reusable landing (RLV).' },
          { name: 'Flagship ISRO Missions', articles: 'Lunar / Solar / Human', description: 'Chandrayaan-3, Aditya-L1, XPoSat, Gaganyaan, Bharatiya Antariksh Station.' },
        ],
        keyFacts: [
          'NavIC is India’s regional navigation constellation of 7 satellites covering India + 1500 km.',
          'IN-SPACe authorizes private Indian space startups (Skyroot, Agnikul, Pixxel).',
        ],
        resources: ['ISRO Official Website (isro.gov.in)', 'Current Affairs — The Hindu Science Page'],
        visuals: 'https://picsum.photos/seed/isro-space-rocket/960/440',
        images: [{ url: 'https://picsum.photos/seed/isro-space-rocket/960/440', caption: 'Indigenous orbital launch vehicles and deep-space missions driving India’s space economy.' }],
        diagrams: [
          {
            title: 'ISRO Launch Vehicle Payload to LEO (kg)',
            type: 'bar',
            description: 'Approximate Low Earth Orbit lift capability across ISRO launchers.',
            unit: 'kg',
            data: [
              { name: 'SSLV', value: 500 },
              { name: 'PSLV-XL', value: 3800 },
              { name: 'GSLV Mk-II', value: 6000 },
              { name: 'LVM3', value: 10000 },
            ],
          },
        ],
        pyqFocus: ['Lagrange Points & Aditya-L1', 'LEO vs GEO vs Sun-Synchronous Orbit'],
        sourceUrl: 'https://www.isro.gov.in/',
      },
      {
        title: 'Biotechnology, Genetics & Public Health',
        overview:
          'DNA/RNA tech, CRISPR-Cas9 gene editing, GM crops (Bt Cotton, DMH-11), stem cells, mRNA & viral-vector vaccines, antimicrobial resistance (AMR), and Genome India Project.',
        detailedNotes: `### 1. Gene Editing & GM Crops
- **CRISPR-Cas9:** Molecular scissors for targeted DNA edits (applications in sickle-cell anaemia, drought-resilient crops).
- **GM Regulation in India:** Evaluated by **GEAC** (Genetic Engineering Appraisal Committee under MoEFCC, EPA 1986). Only **Bt Cotton** approved for commercial cultivation; **DMH-11 (Mustard)** under judicial/regulatory review.

### 2. Vaccines & AMR
- **mRNA vaccines** deliver genetic instructions for spike protein without live pathogen.
- **AMR (Antimicrobial Resistance):** Overuse of antibiotics creates superbugs — addressed via One Health approach and National Action Plan on AMR.`,
        mastery: 30,
        upscRelevance: 'Very High',
        upscTrend: 'Multiple Prelims questions every year on gene editing, recombinant vaccines, stem cells, and bio-patents.',
        subtopics: [
          { name: 'CRISPR, GM Crops & GEAC', articles: 'Biotech', description: 'Transgenic vs cisgenic, RNAi, CAR-T cell therapy, Genome India.' },
          { name: 'Vaccines, Diseases & AMR', articles: 'Public Health', description: 'mRNA vs inactivated vs viral-vector vaccines; TB elimination & One Health.' },
        ],
        keyFacts: [
          'NexCAR19 is India’s first indigenously developed CAR-T cell cancer therapy.',
          'Three-parent baby technique uses Mitochondrial Replacement Therapy (MRT).',
        ],
        resources: ['DBT / ICMR Press Releases', 'The Hindu Science & Tech Weekly'],
        visuals: 'https://picsum.photos/seed/biotech-dna-lab/960/440',
        images: [{ url: 'https://picsum.photos/seed/biotech-dna-lab/960/440', caption: 'Genomics, CAR-T therapy, and mRNA platforms transforming modern medicine.' }],
        diagrams: [
          {
            title: 'CRISPR-Cas9 Gene Editing Flow',
            type: 'flow',
            description: 'How guided DNA editing corrects mutations or adds desirable crop traits.',
            data: [
              { step: '1. Guide RNA Design', detail: 'Matches exact target DNA sequence in the genome' },
              { step: '2. Cas9 Binding', detail: 'Complex locates PAM site and unwinds target DNA' },
              { step: '3. Precision Cut', detail: 'Creates double-strand break at exact nucleotide locus' },
              { step: '4. Cellular Repair', detail: 'NHEJ knocks out gene or HDR inserts corrected template' },
            ],
          },
        ],
        pyqFocus: ['CAR-T cell therapy & stem cell types', 'GM Mustard (DMH-11) & Bollgard cotton'],
        sourceUrl: 'https://dbtindia.gov.in/',
      },
      {
        title: 'AI, Quantum, Semiconductors & Defence Tech',
        overview:
          'IndiaAI Mission, National Quantum Mission, India Semiconductor Mission, 5G/6G, Blockchain & DPI (UPI/Aadhaar/ONDC), IGMDP missiles (Agni, BrahMos, Prithvi), nuclear triad, and drones.',
        detailedNotes: `### 1. Frontier Digital Technologies
- **IndiaAI Mission:** Building indigenous GPU compute capacity & foundational models for Indian languages.
- **National Quantum Mission:** Qubits (superposition, entanglement), quantum cryptography & QKD.
- **Digital Public Infrastructure (DPI):** Aadhaar (identity) + UPI (payments) + DigiLocker + Account Aggregator + ONDC.

### 2. Defence Indigenisation & Missiles
- **IGMDP (Dr. Kalam):** Prithvi, Agni (ICBM), Trishul, Akash, Nag. **BrahMos:** Supersonic cruise missile (India-Russia JV).
- **Nuclear Triad:** Land (Agni), Air (fighter-delivered), Sea (**INS Arihant** SSBN). **S-400**, **Tejas LCA**, **INS Vikrant** (indigenous carrier).`,
        mastery: 28,
        upscRelevance: 'High',
        upscTrend: 'High focus on Web3/Blockchain, AI regulation, Quantum computing, hypersonics, and DPI diplomacy.',
        subtopics: [
          { name: 'AI, Quantum & Semiconductors', articles: 'Emerging Tech', description: 'LLMs, deepfakes, IndiaAI, National Quantum Mission, fabless vs fab units.' },
          { name: 'Defence & Nuclear Triad', articles: 'Atmanirbhar Defence', description: 'Ballistic vs cruise missiles, hypersonics, stealth, INS Arihant & Vikrant.' },
        ],
        keyFacts: [
          'Ballistic missiles follow parabolic high-altitude trajectories; Cruise missiles fly low & powered inside atmosphere.',
          'Quantum Key Distribution (QKD) detects eavesdropping instantly via quantum physics.',
        ],
        resources: ['DRDO / MeitY Releases', 'IndiaAI & National Quantum Mission Fact Sheets'],
        visuals: 'https://picsum.photos/seed/quantum-ai-chip/960/440',
        images: [{ url: 'https://picsum.photos/seed/quantum-ai-chip/960/440', caption: 'Semiconductor fabrication, sovereign AI compute, and quantum communication networks.' }],
        diagrams: [
          {
            title: 'India’s Nuclear Triad & Defence Layers',
            type: 'hierarchy',
            description: 'Strategic deterrence and indigenous defence platforms across domains.',
            data: [
              { level: 'Land', label: 'Agni-V / Prithvi Missiles', detail: 'Road/rail-mobile ballistic missile deterrence' },
              { level: 'Air', label: 'Tejas LCA / Rafale', detail: 'Multi-role combat aircraft & precision stand-off arms' },
              { level: 'Sea', label: 'INS Arihant / INS Vikrant', detail: 'Ballistic missile submarine & indigenous carrier' },
            ],
          },
        ],
        pyqFocus: ['Ballistic vs Cruise missiles', 'Applications of Web 3.0 & Quantum Computing'],
        sourceUrl: 'https://www.meity.gov.in/',
      },
      {
        title: 'Energy, Nuclear Power & IPR',
        overview:
          'India’s 3-Stage Nuclear Power Programme (Uranium → Plutonium → Thorium), fusion (ITER/Tokamak), Green Hydrogen, Ethanol blending (E20), Small Modular Reactors (SMRs), and Patents/TRIPS.',
        detailedNotes: `### 1. India’s Three-Stage Nuclear Programme (Homi Bhabha)
1. **Stage 1 (PHWR):** Natural Uranium → Electricity + **Plutonium-239**.
2. **Stage 2 (FBR — Kalpakkam PFBR):** Pu-239 + U-238/Thorium → Electricity + **Uranium-233**.
3. **Stage 3 (AHWR):** **Thorium-232** + U-233 (abundant monazite sands in Kerala/Odisha!).

### 2. Intellectual Property Rights (IPR)
Patents (20 yrs, Indian Patents Act 1970 — **Section 3(d)** prevents evergreening of pharma drugs!), Copyright, Trademarks, **Geographical Indications (GI Tags)**, Compulsory Licensing.`,
        mastery: 32,
        upscRelevance: 'High',
        upscTrend: 'Frequently tested in Mains GS-III & Prelims (Thorium, green hydrogen types, GI tags, patent evergreening).',
        subtopics: [
          { name: '3-Stage Nuclear & Clean Energy', articles: 'Thorium / Green H2', description: 'PHWR, Fast Breeder, AHWR, Tokamak fusion, Green vs Blue vs Grey Hydrogen.' },
          { name: 'IPR, Patents & GI Tags', articles: 'TRIPS / Sec 3(d)', description: 'Evergreening prevention (Novartis case), compulsory licensing, GI registry.' },
        ],
        keyFacts: [
          'Green Hydrogen is produced by water electrolysis powered strictly by renewable electricity.',
          'India holds ~25% of global thorium reserves in coastal monazite sands.',
        ],
        resources: ['Department of Atomic Energy', 'Ministry of New & Renewable Energy (MNRE)'],
        visuals: 'https://picsum.photos/seed/clean-energy-nuclear/960/440',
        images: [{ url: 'https://picsum.photos/seed/clean-energy-nuclear/960/440', caption: 'Clean baseload power: India’s three-stage nuclear vision and green hydrogen transition.' }],
        diagrams: [
          {
            title: 'India’s 3-Stage Nuclear Fuel Cycle',
            type: 'flow',
            description: 'Homi Bhabha’s closed-cycle roadmap from scarce uranium to abundant thorium.',
            data: [
              { step: 'Stage 1: PHWR', detail: 'Natural Uranium fuel → Power + Pu-239 byproduct' },
              { step: 'Stage 2: Fast Breeder (FBR)', detail: 'Pu-239 + Thorium blanket → breeds U-233' },
              { step: 'Stage 3: AHWR', detail: 'Thorium + U-233 → long-term self-reliant clean energy' },
            ],
          },
        ],
        pyqFocus: ['India’s 3-stage nuclear programme & heavy water', 'Section 3(d) of Patents Act & evergreening'],
        sourceUrl: 'https://dae.gov.in/',
      },
    ],
  },
];

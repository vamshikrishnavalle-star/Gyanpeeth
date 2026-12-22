import type { FullSubject } from './upscTypes.js';

export const SYLLABUS_PART_1: FullSubject[] = [
  {
    slug: 'history',
    name: 'History',
    paper: 'GS-I',
    examStage: 'Prelims & Mains',
    totalMarks: '250 Marks (GS-I)',
    weightage: '15–18% Prelims',
    color: '#C45D30',
    description:
      'Complete Indian Heritage & Culture, Ancient, Medieval, Modern Freedom Struggle, Post-Independence Consolidation, and World History.',
    topics: [
      {
        title: 'Ancient India',
        overview:
          'Traces Indian civilization from prehistoric stone ages and the urban Indus Valley Civilization through the Vedic Age, Mahajanapadas, Buddhism & Jainism, Mauryan Empire, Post-Mauryan dynasties, Sangam Age, and the Gupta Golden Age.',
        detailedNotes: `### 1. Prehistory & Indus Valley Civilization (3300–1300 BCE)
India's urban story begins with the **Mature Harappan phase (2600–1900 BCE)**. Key hallmarks include citadel and lower town division, grid-pattern roads intersecting at right angles, covered burnt-brick drainage, standardized weights (ratios of 16), steatite seals with pictographic script (still undeciphered), and maritime trade with Mesopotamia (referred to as *Meluha*).

### 2. Vedic Age (1500–500 BCE)
- **Early Vedic (Rigvedic):** Pastoral, semi-nomadic, tribal assemblies (*Sabha, Samiti, Vidatha*), egalitarian status for women, nature worship (Indra, Agni, Varuna).
- **Later Vedic:** Shift to Gangetic plains, iron technology (*Shyama Ayas*), settled agriculture, hereditary varna system, *Ashvamedha/Rajasuya* sacrifices, and emergence of Upanishadic philosophy.

### 3. Mahajanapadas, Buddhism & Jainism (6th Century BCE)
Sixteen Mahajanapadas emerged (*Magadha* rose supreme due to iron ore in Rajgir, fertile alluvial plains, and elephant forces). Heterodox sects (*Shramana* tradition) challenged Vedic orthodoxy:
- **Buddhism:** Four Noble Truths, Eightfold Path, Middle Way (*Majjhima Patipada*), Councils (Rajgir, Vaishali, Pataliputra, Kashmir).
- **Jainism:** Five Vows (*Mahavratas*), *Anekantavada* (many-sidedness), *Syadvada* (conditioned predication), *Triratnas*.

### 4. Mauryan & Post-Mauryan Era (322 BCE–300 CE)
- **Mauryas:** Centralized bureaucracy detailed in Kautilya's *Arthashastra* and Megasthenes' *Indica*; Ashoka's *Dhamma* propagated through Major/Minor Rock and Pillar Edicts (James Prinsep deciphered Brahmi in 1837).
- **Post-Mauryan:** Indo-Greeks, Shakas, Parthians, Kushanas (Kanishka, Gandhara & Mathura schools of art), Satavahanas, and the South Indian **Sangam Age** (Cheras, Cholas, Pandyas).

### 5. Gupta Empire & Harsha (320–647 CE)
Known for classical Sanskrit literature (Kalidasa), advances in astronomy/mathematics (Aryabhata, Varahamihira), metallurgy (Mehrauli Iron Pillar), cave art (Ajanta), and Nalanda University. Administration became more decentralized with *samanta* land grants.`,
        mastery: 60,
        upscRelevance: 'Very High',
        upscTrend: 'Heavy focus on Harappan site features, Buddhist/Jain philosophical terms, Ashokan edicts, Gupta administrative officers, and Sangam ports.',
        subtopics: [
          {
            name: 'Indus Valley Civilization',
            articles: 'c. 3300–1300 BCE',
            description: 'Harappa, Mohenjo-daro, Dholavira (UNESCO), Lothal dockyard, Kalibangan ploughed fields, Rakhigarhi.',
            keyPoints: ['Burnt-brick grid planning & underground drainage', 'No definitive evidence of large palaces or iron', 'Trade seals found in Sumer/Mesopotamia'],
          },
          {
            name: 'Vedic Society & Literature',
            articles: 'c. 1500–500 BCE',
            description: 'Four Vedas, Brahmanas, Aranyakas, Upanishads; shift from pastoral to agrarian iron-age economy.',
            keyPoints: ['Satyameva Jayate from Mundaka Upanishad', 'Painted Grey Ware (PGW) associated with Later Vedic'],
          },
          {
            name: 'Buddhism & Jainism',
            articles: 'c. 6th–3rd Century BCE',
            description: 'Heterodox Shramana movements, Buddhist councils, Hinayana vs Mahayana, Digambara vs Svetambara.',
            keyPoints: ['Bodhisattva ideal central to Mahayana', 'Jainism emphasizes extreme Ahimsa & Aparigraha'],
          },
          {
            name: 'Mauryan Administration',
            articles: '322–185 BCE',
            description: 'Centralized state under Chandragupta, Bindusara, and Ashoka; rock/pillar edicts and Dhamma Mahamattas.',
            keyPoints: ['Saptanga theory of state in Arthashastra', 'Edicts written in Prakrit (Brahmi/Kharosthi), Greek & Aramaic'],
          },
          {
            name: 'Gupta Golden Age & Sangam Era',
            articles: '300 BCE–550 CE',
            description: 'Classical literature, science, temple beginnings, land grants (Agrahara), and Tamil Sangam anthologies.',
            keyPoints: ['Fa-Hien visited during Chandragupta II', 'Arikamedu & Muziris were major Indo-Roman trade ports'],
          },
        ],
        keyFacts: [
          'Dholavira (Gujarat) had unique 3-part town division and massive stone water reservoirs.',
          'Ashoka’s Major Rock Edict XIII describes the Kalinga War and shift toward Dhamma.',
          'Gandhara art used grey schist with Hellenistic influence; Mathura used spotted red sandstone.',
          'Srenis (guilds) acted as both trade unions and banking institutions in Ancient India.',
        ],
        resources: [
          'RS Sharma — India’s Ancient Past (Old NCERT)',
          'NCERT Class 12 — Themes in Indian History Part I',
          'Upinder Singh — A History of Ancient and Early Medieval India',
          'Tamil Nadu Class 11 History Textbook',
        ],
        visuals: 'https://picsum.photos/seed/ancient-india-heritage/960/440',
        images: [
          { url: 'https://picsum.photos/seed/ancient-india-heritage/960/440', caption: 'Ancient Indian urban planning, rock-cut architecture, and classical sculpture traditions.' },
          { url: 'https://picsum.photos/seed/indus-valley-civilization/960/440', caption: 'Indus Valley drainage systems and burnt-brick citadel architecture (Harappa, Mohenjo-daro, Dholavira).' },
        ],
        diagrams: [
          {
            title: 'Chronology of Ancient India',
            type: 'timeline',
            description: 'Major historical phases from the Indus Valley Civilization to the post-Gupta period.',
            data: [
              { period: '3300–1300 BCE', label: 'Indus Valley', detail: 'Urban civilization, Lothal, Dholavira' },
              { period: '1500–500 BCE', label: 'Vedic Age', detail: 'Rigveda to Upanishads & iron use' },
              { period: '600–322 BCE', label: 'Mahajanapadas', detail: 'Magadha, Buddhism & Jainism' },
              { period: '322–185 BCE', label: 'Mauryas', detail: 'Pan-Indian empire & Ashokan Edicts' },
              { period: '320–550 CE', label: 'Guptas', detail: 'Classical science, art & Sanskrit' },
            ],
          },
          {
            title: 'Ancient India Prelims Question Weightage (Last 10 Years Avg)',
            type: 'bar',
            description: 'Relative share of Ancient India MCQ themes in UPSC Prelims.',
            unit: '%',
            data: [
              { name: 'Buddhism/Jainism', value: 28 },
              { name: 'IVC & Vedic', value: 20 },
              { name: 'Mauryas & Edicts', value: 22 },
              { name: 'Guptas & Science', value: 16 },
              { name: 'Sangam Era', value: 14 },
            ],
          },
        ],
        pyqFocus: [
          'Water harvesting systems at Dholavira (Prelims 2021)',
          'Philosophical concepts: Souls are not only the property of animal and plant life — Jainism (Prelims 2023)',
          'Ports of ancient India: Korkai, Poompuhar, Muchiri (Prelims 2023)',
        ],
        sourceUrl: 'https://upsc.gov.in/',
      },
      {
        title: 'Medieval India',
        overview:
          'Covers early medieval tripartite struggle, Imperial Cholas, Delhi Sultanate (1206–1526), Vijayanagara & Bahmani kingdoms, Bhakti & Sufi movements, the Mughal Empire (1526–1707), and the rise of the Marathas.',
        detailedNotes: `### 1. Early Medieval India & Imperial Cholas (750–1200 CE)
The **Tripartite Struggle** over Kannauj involved Palas (Bengal), Pratiharas (NW India), and Rashtrakutas (Deccan). In South India, the **Cholas** perfected local self-government (*Ur* and *Sabha* assemblies documented in the Uttaramerur inscription), naval expeditions across Southeast Asia, bronze *Nataraja* sculptures, and Dravidian temples (Brihadisvara, Thanjavur).

### 2. Delhi Sultanate (1206–1526 CE)
Five dynasties: Mamluk (Slave), Khalji, Tughlaq, Sayyid, and Lodi.
- **Alauddin Khalji:** Market control regulations (*Diwan-i-Riyasat*), *Dagh* (branding horses) and *Chehra* (descriptive roll).
- **Muhammad bin Tughlaq:** Token currency, capital shift to Daulatabad, *Diwan-i-Kohi* (agriculture dept).
- **Iqta System:** Land revenue assignments to nobles (*Muqtis/Iqtadars*), centralizing military finance.

### 3. Vijayanagara & Bahmani Kingdoms
Founded by Harihara & Bukka (1336) on the Tungabhadra river; peaked under **Krishnadevaraya** (Tuluva dynasty, *Amuktamalyada*, *Ashtadiggajas*). The **Nayankara system** granted military land tenure. Defeated in the Battle of Talikota (1565).

### 4. Bhakti & Sufi Movements
- **Bhakti:** *Saguna* (Tulsidas, Mirabai, Chaitanya) vs *Nirguna* (Kabir, Guru Nanak, Ravidas); South Indian *Alvars* (Vaishnava) & *Nayanars* (Shaiva).
- **Sufi:** *Chishti* (Khwaja Moinuddin Chishti, Nizamuddin Auliya — embraced *sama* and avoided royal patronage), *Suhrawardi*, *Naqshbandi*.

### 5. Mughal Empire & Marathas (1526–1800)
- **Akbar:** *Mansabdari* (*Zat* rank & *Sawar* cavalry), *Dahsala* land revenue (Todar Mal), *Sulh-i-kul* (universal peace), *Ibadat Khana*.
- **Architecture & Painting:** Pietra dura, double dome, miniature painting (Hamzanama, Jahangir's naturalist art).
- **Shivaji & Marathas:** *Ashtapradhan* council, *Chauth* (1/4 revenue) and *Sardeshmukhi* (1/10).`,
        mastery: 50,
        upscRelevance: 'High',
        upscTrend: 'Frequent questions on administrative terms (Fanam, Kulah-Daran, Araghatta, Mirasidar), Bhakti saints, foreign travellers, and Vijayanagara architecture.',
        subtopics: [
          {
            name: 'Imperial Cholas & Local Governance',
            articles: '850–1279 CE',
            description: 'Uttaramerur inscription village committees, Chola bronze art, maritime trade in Indian Ocean.',
            keyPoints: ['Variyam committees elected by Kudavolai lottery system', 'Brihadisvara Temple built by Rajaraja I'],
          },
          {
            name: 'Delhi Sultanate & Iqta System',
            articles: '1206–1526 CE',
            description: 'Five dynasties, Alauddin Khalji reforms, Tughlaq experiments, and Indo-Islamic arch-and-dome architecture.',
            keyPoints: ['Amir Khusrau pioneered Hindavi poetry & qawwali', 'Firoz Shah Tughlaq built canals & Diwan-i-Khairat'],
          },
          {
            name: 'Vijayanagara & Bahmani Empires',
            articles: '1336–1646 CE',
            description: 'Hampi UNESCO site, Krishnadevaraya’s golden age, foreign accounts (Niccolo Conti, Abdur Razzaq, Domingo Paes).',
            keyPoints: ['Kalyana Mandapas & Mahanavami Dibba', 'Amara-nayaka military command system'],
          },
          {
            name: 'Bhakti & Sufi Traditions',
            articles: '7th–17th Century',
            description: 'Vernacular devotional poetry challenging caste hierarchy and bridging syncretic cultures.',
            keyPoints: ['Ramanuja (Vishishtadvaita), Shankara (Advaita)', 'Sufi Khanqahs served as centers of social welfare'],
          },
          {
            name: 'Mughal Administration & Culture',
            articles: '1526–1707 CE',
            description: 'Mansabdari, Jagirdari, Zabti/Dahsala land revenue, painting schools, and regional Maratha/Sikh resistance.',
            keyPoints: ['Zat indicated personal rank/salary; Sawar indicated cavalry', 'Aurangzeb faced Jats, Satnamis, Sikhs, and Marathas'],
          },
        ],
        keyFacts: [
          'The term "Araghatta" refers to the Persian wheel used for lifting irrigation water.',
          'Akbar abolished Jizya in 1564 and founded the translation bureau (Maktab Khana).',
          'Ibn Battuta (Morocco) visited during Muhammad bin Tughlaq and wrote Rihla.',
        ],
        resources: [
          'Satish Chandra — History of Medieval India (Old NCERT)',
          'NCERT Class 12 — Themes in Indian History Part II',
          'Tamil Nadu Class 11 History (Chola & Vijayanagara chapters)',
        ],
        visuals: 'https://picsum.photos/seed/medieval-india-forts/960/440',
        images: [
          { url: 'https://picsum.photos/seed/medieval-india-forts/960/440', caption: 'Indo-Islamic domes, arches, sandstone forts, and Deccan palace complexes.' },
          { url: 'https://picsum.photos/seed/mughal-architecture-india/960/440', caption: 'Charbagh gardens and Pietra Dura inlay craftsmanship of the Mughal period.' },
        ],
        diagrams: [
          {
            title: 'Mughal & Sultanate Administrative Hierarchy',
            type: 'hierarchy',
            description: 'Centralized revenue and military command flowing from the Emperor/Sultan down to village Parganas.',
            data: [
              { level: 'Center', label: 'Emperor / Sultan', detail: 'Diwan-i-Wizarat, Mir Bakshi, Sadr' },
              { level: 'Province (Suba)', label: 'Subahdar / Governor', detail: 'Diwan (finance), Bakshi (army)' },
              { level: 'District (Sarkar)', label: 'Faujdar & Amalguzar', detail: 'Law/order & revenue collection' },
              { level: 'Local (Pargana)', label: 'Shiqdar & Patwari', detail: 'Village records & policing' },
            ],
          },
        ],
        pyqFocus: [
          'Meaning of medieval terms: Fanam, Kulah-Daran, Banjaras',
          'Chronology of foreign travellers visiting India (Domingo Paes, Bernier, Tavernier)',
          'Bhakti saints contemporary with Babur / Akbar',
        ],
        sourceUrl: 'https://upsc.gov.in/',
      },
      {
        title: 'Modern India',
        overview:
          'From the decline of the Mughals and advent of Europeans through British expansion, economic drain, socio-religious reforms, the Revolt of 1857, INC formation, Gandhian mass movements, revolutionary nationalism, and Independence (1947).',
        detailedNotes: `### 1. British Expansion & Economic Impact (1757–1857)
Key battles: **Plassey (1757)**, **Buxar (1764 — Diwani rights)**, Anglo-Mysore, Anglo-Maratha, and Anglo-Sikh wars. Three land revenue systems devastated Indian peasantry: **Permanent Settlement** (Bengal/Cornwallis, 1793), **Ryotwari** (Madras/Munro, 1820), and **Mahalwari** (NW Provinces/Mackenzie, 1822). Dadabhai Naoroji exposed the *Drain of Wealth* theory.

### 2. Revolt of 1857 & Socio-Religious Reforms
Immediate trigger: greased cartridges; underlying causes: Doctrine of Lapse, economic ruin, military discrimination. Resulted in the **GOI Act 1858** (Company rule ended; Crown/Viceroy began).
Reformers: **Raja Ram Mohan Roy** (Brahmo Samaj, Sati abolition 1829), **Ishwar Chandra Vidyasagar** (Widow Remarriage Act 1856), **Jyotirao Phule** (Satyashodhak Samaj), **Dayananda Saraswati** (Arya Samaj), **Dr. B.R. Ambedkar** (Bahishkrit Hitakarini Sabha).

### 3. Indian National Movement: Moderate, Extremist & Gandhian Phases
- **Moderates (1885–1905):** Prayer, petition, protest; economic critique of colonialism.
- **Extremists & Swadeshi (1905–1918):** Anti-Partition of Bengal, Surat Split (1907), Home Rule League (Tilak & Besant), Lucknow Pact (1916).
- **Gandhian Era (1915–1947):** Champaran (1917), Ahmedabad Mill Strike & Kheda (1918), Rowlatt Satyagraha & Jallianwala Bagh (1919), Non-Cooperation (1920–22), Civil Disobedience / Dandi March (1930), Gandhi-Irwin Pact & Poona Pact (1932), Quit India (1942).

### 4. Constitutional Milestones (1773–1947)
Regulating Act 1773 → Charter Acts (1813, 1833, 1853) → Indian Councils Acts (1861, 1892, **1909 Separate Electorates**) → **GOI Act 1919 (Dyarchy in provinces)** → **GOI Act 1935 (Provincial Autonomy & Federal List)** → Cripps Mission (1942) → Cabinet Mission Plan (1946) → Indian Independence Act (1947).`,
        mastery: 70,
        upscRelevance: 'Very High',
        upscTrend: 'Highest-yield History section in both Prelims and Mains; focus on Acts, reform organizations, peasant/tribal revolts, and 1930–1947 timelines.',
        subtopics: [
          {
            name: 'British Land Revenue & Economic Drain',
            articles: '1757–1857',
            description: 'Permanent Settlement, Ryotwari, Mahalwari, de-industrialization, commercialization of agriculture.',
            keyPoints: ['Dadabhai Naoroji: Poverty and Un-British Rule in India', 'R.C. Dutt: Economic History of India'],
          },
          {
            name: 'Socio-Religious Reform Movements',
            articles: '19th–20th Century',
            description: 'Brahmo Samaj, Prarthana Samaj, Arya Samaj, Aligarh, Self-Respect, and Temple Entry movements.',
            keyPoints: ['Raja Ram Mohan Roy called Father of Indian Renaissance', 'Narayana Guru: One Caste, One Religion, One God'],
          },
          {
            name: 'Gandhian Mass Movements',
            articles: '1917–1942',
            description: 'Truth & Ahimsa mobilized peasants, women, students, and workers into a nationwide anti-imperialist front.',
            keyPoints: ['Lahore Session 1929 adopted Purna Swaraj', 'Do or Die slogan launched Quit India Movement (1942)'],
          },
          {
            name: 'Constitutional Acts & Freedom',
            articles: '1909–1947',
            description: 'Evolution from Crown rule through dyarchy, provincial autonomy, Cabinet Mission, and Independence.',
            keyPoints: ['GOI Act 1935 introduced Reserve Bank of India & Federal Court', '1946 Cabinet Mission formed the Constituent Assembly'],
          },
        ],
        keyFacts: [
          'The Ilbert Bill (1883) controversy sparked political mobilization leading to INC formation (1885).',
          'Wood’s Despatch (1854) is known as the Magna Carta of English Education in India.',
          'Subhas Chandra Bose formed the Provisional Government of Azad Hind in Singapore (1943).',
        ],
        resources: [
          'Rajiv Ahir — A Brief History of Modern India (Spectrum)',
          'Bipan Chandra — India’s Struggle for Independence',
          'Sekhar Bandyopadhyay — From Plassey to Partition',
          'NCERT Class 12 — Themes in Indian History Part III',
        ],
        visuals: 'https://picsum.photos/seed/modern-india-freedom/960/440',
        images: [
          { url: 'https://picsum.photos/seed/modern-india-freedom/960/440', caption: 'India’s freedom struggle, socio-religious reforms, and constitutional awakening.' },
        ],
        diagrams: [
          {
            title: 'Freedom Struggle & Constitutional Timeline (1857–1947)',
            type: 'timeline',
            description: 'Turning points from the First War of Independence to the Indian Independence Act.',
            data: [
              { period: '1857–58', label: 'Revolt & Crown Rule', detail: 'GOI Act 1858 ended EIC' },
              { period: '1885', label: 'INC Founded', detail: 'Moderate phase begins' },
              { period: '1905–19', label: 'Swadeshi & 1919 Act', detail: 'Bengal Partition, Dyarchy' },
              { period: '1920–35', label: 'NCM, CDM & 1935 Act', detail: 'Dandi March, Provincial Autonomy' },
              { period: '1942–47', label: 'Quit India → Freedom', detail: 'Cabinet Mission & Independence' },
            ],
          },
        ],
        pyqFocus: [
          'Provisions of Charter Act 1813/1833 & GOI Act 1919/1935',
          'Chronology of Quit India, Cripps Mission, INA trials, RIN Mutiny',
          'Tribal uprisings: Santhal (1855), Munda (Ulgulan, 1899), Moplah (1921)',
        ],
        sourceUrl: 'https://upsc.gov.in/',
      },
      {
        title: 'Art & Culture',
        overview:
          'Covers Indian temple & cave architecture (Nagara, Dravida, Vesara), classical dances & music (Hindustani & Carnatic), paintings, literature, philosophies (Six Orthodox & Heterodox schools), and UNESCO Heritage Sites.',
        detailedNotes: `### 1. Architecture
- **Rock-Cut Caves:** Barabar (Mauryan), Ajanta (Buddhist murals), Ellora (Buddhist, Hindu, Jain — Kailasanatha monolithic temple), Elephanta.
- **Temple Styles:** **Nagara** (North — curvilinear *Shikhara*, no boundary wall, *Panchayatana*), **Dravida** (South — *Vimana* pyramid, *Gopuram* gateway, enclosure wall, water tank), **Vesara** (Deccan hybrid — Chalukyas/Hoysalas).
- **Indo-Islamic:** Use of arches, domes, *arabesque*, *calligraphy*, *pietra dura*, and *charbagh*.

### 2. Performing & Visual Arts
- **8 Classical Dances:** Bharatanatyam (TN), Kathak (North), Kathakali (Kerala), Mohiniyattam (Kerala), Kuchipudi (AP), Odissi (Odisha), Manipuri (Manipur), Sattriya (Assam).
- **Music:** Hindustani (gharana system, Dhrupad/Khayal) vs Carnatic (kriti, Trinity: Tyagaraja, Muthuswami Dikshitar, Syama Sastri).
- **Paintings:** Ajanta frescoes, Mughal miniatures, Rajput (Kangra, Bundi), Madhubani, Warli, Pattachitra.

### 3. Indian Philosophy (Darshanas)
- **Six Orthodox (Astika):** Samkhya, Yoga, Nyaya, Vaisheshika, Mimamsa, Vedanta.
- **Three Heterodox (Nastika):** Buddhism, Jainism, Charvaka (Lokayata materialism).`,
        mastery: 45,
        upscRelevance: 'High',
        upscTrend: 'Consistent Prelims questions on UNESCO sites, temple sculptures, cave paintings, and literary authors.',
        subtopics: [
          { name: 'Temple & Cave Architecture', articles: 'Nagara / Dravida / Vesara', description: 'Structural anatomy, rock-cut viharas/chaityas, and Hoysala star-shaped temples.' },
          { name: 'Classical Dances & Music', articles: '8 Classical Forms', description: 'Natya Shastra principles, Abhinaya, Hindustani vs Carnatic distinctions.' },
          { name: 'Schools of Indian Philosophy', articles: 'Astika & Nastika', description: 'Dualism of Samkhya, logic of Nyaya, Advaita vs Vishishtadvaita vs Dvaita.' },
        ],
        keyFacts: [
          'Hoysala temples (Belur, Halebidu, Somanathapura) and Santiniketan were added to UNESCO Heritage List in 2023.',
          'Bharata Muni’s Natya Shastra is the foundational treatise of Indian performing arts.',
          'Moidams (Assam) was inscribed as India’s 43rd UNESCO World Heritage Site in 2024.',
        ],
        resources: [
          'NCERT Class 11 — An Introduction to Indian Art',
          'Nitin Singhania — Indian Art and Culture',
          'CCRT Official Portal (ccrtindia.gov.in)',
        ],
        visuals: 'https://picsum.photos/seed/indian-temple-art/960/440',
        images: [
          { url: 'https://picsum.photos/seed/indian-temple-art/960/440', caption: 'Classical Indian temple carvings, gopurams, and UNESCO architectural heritage.' },
        ],
        diagrams: [
          {
            title: 'Comparison of Indian Temple Styles',
            type: 'flow',
            description: 'Three major regional traditions of classical temple architecture across India.',
            data: [
              { step: 'Nagara (North)', detail: 'Curvilinear Rekha-prasada Shikhara, raised platform, no outer boundary wall' },
              { step: 'Vesara (Deccan)', detail: 'Hybrid plan combining Nagara & Dravida features (Chalukyas, Hoysalas)' },
              { step: 'Dravida (South)', detail: 'Stepped pyramidal Vimana, towering Gopuram gates, enclosed compound & tank' },
            ],
          },
        ],
        pyqFocus: ['UNESCO World Heritage sites & GI-tagged crafts', 'Ajanta vs Ellora comparison', 'Literary works of Kalidasa, Vishakhadatta, Banabhatta'],
        sourceUrl: 'https://ccrtindia.gov.in/',
      },
      {
        title: 'World History',
        overview:
          'Mains GS-I focus covering Industrial Revolution, American & French Revolutions, World Wars I & II, redrawing of national boundaries, Communism/Fascism/Nazism, Cold War, and Decolonization in Asia & Africa.',
        detailedNotes: `### 1. Industrial Revolution & Enlightenment (1750–1850)
Started in Britain (coal, iron, naval power, capital from colonies, Enclosure Movement). Transformed agrarian feudalism into industrial capitalism, urbanization, labor movements, and imperialism.

### 2. World Wars & Interwar Crisis (1914–1945)
- **WWI:** MAIN causes (Militarism, Alliances, Imperialism, Nationalism), Treaty of Versailles (1919), League of Nations failure.
- **WWII:** Rise of totalitarianism (Mussolini's Fascism, Hitler's Nazism), Policy of Appeasement, formation of UN (1945), Bretton Woods (IMF, World Bank).

### 3. Cold War & Decolonization (1945–1991)
Ideological rivalry between US (capitalism, NATO) and USSR (socialism, Warsaw Pact). India championed the **Non-Aligned Movement (NAM — Bandung 1955)**. Decolonization swept Asia (India, Indonesia, Vietnam) and Africa ("Wind of Change").`,
        mastery: 80,
        upscRelevance: 'Medium',
        upscTrend: 'Primarily tested in Mains GS-I (1–2 analytical questions per year on decolonization, industrial shifts, or world wars).',
        subtopics: [
          { name: 'Industrial Revolution', articles: '1760–1840', description: 'Mechanization, steam power, global colonial raw-material networks.' },
          { name: 'World Wars I & II', articles: '1914–1945', description: 'Imperial rivalries, Treaty of Versailles, UN & Bretton Woods institutions.' },
          { name: 'Cold War & Decolonization', articles: '1945–1991', description: 'Bipolar rivalry, proxy wars, NAM, and African/Asian independence movements.' },
        ],
        keyFacts: [
          'The Non-Aligned Movement was formally launched at Belgrade in 1961 (Nehru, Tito, Nasser).',
          'Decolonization accelerated after the Suez Crisis (1956) weakened European colonial prestige.',
        ],
        resources: ['Norman Lowe — Mastering Modern World History', 'Arjun Dev — History of the World', 'NCERT Class 9 & 10 India and the Contemporary World'],
        visuals: 'https://picsum.photos/seed/world-history-archive/960/440',
        images: [{ url: 'https://picsum.photos/seed/world-history-archive/960/440', caption: 'Global turning points: Industrialization, World Wars, and post-1945 decolonization.' }],
        diagrams: [
          {
            title: 'Modern World History Sequence',
            type: 'timeline',
            description: 'Core global events shaping contemporary geopolitics.',
            data: [
              { period: '1760–1840', label: 'Industrial Rev.', detail: 'Britain to Europe & Japan' },
              { period: '1914–1918', label: 'World War I', detail: 'Treaty of Versailles & League' },
              { period: '1939–1945', label: 'World War II', detail: 'UN & Bretton Woods created' },
              { period: '1947–1991', label: 'Cold War & NAM', detail: 'Decolonization & bipolarity' },
            ],
          },
        ],
        pyqFocus: ['Why Industrial Revolution began in England', 'Impact of decolonization in West Asia & Africa'],
        sourceUrl: 'https://upsc.gov.in/',
      },
      {
        title: 'Post-Independence India',
        overview:
          'Integration of 565 princely states, linguistic reorganization of states, Green & White Revolutions, Five-Year Plans, non-aligned foreign policy, and Emergency (1975–77).',
        detailedNotes: `### 1. Integration & Reorganization
Sardar Patel & V.P. Menon integrated 565 princely states (special cases: Junagadh, Hyderabad, Jammu & Kashmir). The **Fazl Ali Commission** led to the **States Reorganisation Act 1956** (14 states, 6 UTs) following Potti Sreeramulu's fast for Andhra.

### 2. Socio-Economic Consolidation
- **Green Revolution:** M.S. Swaminathan, HYV wheat/rice seeds, MSP & irrigation (Punjab, Haryana, West UP).
- **White Revolution:** Verghese Kurien, *Operation Flood*, Amul cooperative model.
- **Land Reforms:** Abolition of Zamindari, tenancy reforms, land ceiling, Bhoodan/Gramdan.`,
        mastery: 55,
        upscRelevance: 'Medium',
        upscTrend: 'Mains GS-I questions linking post-1947 integration, science institutions, and economic reforms.',
        subtopics: [
          { name: 'Princely State Integration', articles: '1947–1950', description: 'Instrument of Accession, Standstill Agreement, Operation Polo.' },
          { name: 'Linguistic Reorganization', articles: 'SRC 1956', description: 'Dhar Commission, JVP Committee, Fazl Ali Commission.' },
          { name: 'Green & White Revolutions', articles: '1960s–70s', description: 'Food self-sufficiency & dairy cooperative empowerment.' },
        ],
        keyFacts: [
          'Andhra State (1953) was the first state carved out on a linguistic basis.',
          'Operation Flood made India the world’s largest milk producer.',
        ],
        resources: ['NCERT Class 12 — Politics in India Since Independence', 'Bipan Chandra — India Since Independence'],
        visuals: 'https://picsum.photos/seed/post-independence-india/960/440',
        images: [{ url: 'https://picsum.photos/seed/post-independence-india/960/440', caption: 'Building modern Indian institutions, dams, cooperatives, and democratic federalism.' }],
        diagrams: [
          {
            title: 'Post-Independence Nation Building Flow',
            type: 'flow',
            description: 'Sequential consolidation milestones after 1947.',
            data: [
              { step: '1. Integration (1947–49)', detail: '565 Princely States unified into Indian Union' },
              { step: '2. Constitution (1950)', detail: 'Democratic Republic & Universal Adult Franchise' },
              { step: '3. Reorganization (1956)', detail: 'Linguistic states strengthened national unity' },
              { step: '4. Food & Industry (1960s)', detail: 'Green/White Revolutions, ISRO, IITs & PSUs' },
            ],
          },
        ],
        pyqFocus: ['Linguistic reorganization and national unity', 'Comparison of land reforms across states'],
        sourceUrl: 'https://upsc.gov.in/',
      },
    ],
  },
  {
    slug: 'geography',
    name: 'Geography',
    paper: 'GS-I',
    examStage: 'Prelims & Mains',
    totalMarks: '250 Marks (GS-I)',
    weightage: '12–15% Prelims',
    color: '#1B7A4E',
    description:
      'Physical Geography (Geomorphology, Climatology, Oceanography), Indian Physiography, Drainage & River Systems, Monsoon, Soils, Natural Vegetation, and Human & Economic Geography.',
    topics: [
      {
        title: 'Indian Drainage & River Systems',
        overview:
          'Comprehensive analysis of Himalayan perennial drainage (Indus, Ganga, Brahmaputra) vs Peninsular drainage (East-flowing Godavari, Krishna, Cauvery, Mahanadi & West-flowing Narmada, Tapi).',
        detailedNotes: `### 1. Himalayan Rivers (Perennial & Antecedent)
Fed by both **glacier snowmelt and monsoon rain**, carving V-shaped gorges in mountains and building vast alluvial plains/deltas (Sundarbans).
- **Indus System:** Originates near Bokhar Chu glacier (Tibet). Left-bank tributaries: Jhelum, Chenab, Ravi, Beas, Sutlej (*Panjnad*). **Indus Waters Treaty (1960)** allocates Indus, Jhelum, Chenab to Pakistan; Ravi, Beas, Sutlej to India.
- **Ganga System:** Bhagirathi (Gangotri) + Alaknanda (Satopanth) meet at **Devprayag**. Major tributaries: Yamuna, Ramganga, Gomti, Ghaghara, Gandak, Kosi, Son.
- **Brahmaputra System:** Originates as *Tsangpo* (Angsi glacier), enters Arunachal via Namcha Barwa syntaxial bend as *Dihang*, forms **Majuli** (largest river island).

### 2. Peninsular Rivers (Seasonal & Consequent)
- **East-Flowing (Bay of Bengal deltas):** Mahanadi, **Godavari** (*Dakshin Ganga*, 1465 km), Krishna (1400 km), Cauvery (805 km — receives both SW & NE monsoon).
- **West-Flowing (Arabian Sea estuaries):** **Narmada** (1312 km) & **Tapi** flow through structural **rift valleys** between Vindhya, Satpura, and Ajanta ranges.`,
        mastery: 62,
        upscRelevance: 'Very High',
        upscTrend: 'Frequently tested via tributary matching, National Parks located along rivers, and rift-valley/estuary vs delta distinctions.',
        subtopics: [
          { name: 'Indus River Basin', articles: '3180 km total', description: 'Glacial origin, Panjnad tributaries, Indus Waters Treaty 1960.' },
          { name: 'Ganga & Brahmaputra Basins', articles: '2525 km / 2900 km', description: 'Panch Prayag confluences, Sundarbans delta, Majuli island.' },
          { name: 'Peninsular East & West Rivers', articles: 'Godavari, Krishna, Narmada', description: 'Deltas on East Coast vs Rift-valley estuaries on West Coast.' },
        ],
        keyFacts: [
          'Devprayag: Alaknanda + Bhagirathi = Ganga.',
          'Narmada originates at Amarkantak Plateau (radial drainage pattern).',
          'Cauvery is perennial among southern rivers because it receives both SW and NE monsoons.',
        ],
        resources: ['NCERT Class 11 — India: Physical Environment', 'Oxford Student Atlas (Map Practice)'],
        visuals: 'https://picsum.photos/seed/india-rivers-himalaya/960/440',
        images: [{ url: 'https://picsum.photos/seed/india-rivers-himalaya/960/440', caption: 'Himalayan and Peninsular river drainage networks shaping India’s plains and deltas.' }],
        diagrams: [
          {
            title: 'Major Indian Rivers — Total Length (km)',
            type: 'bar',
            description: 'Comparison of major Himalayan and Peninsular river lengths.',
            unit: 'km',
            data: [
              { name: 'Indus', value: 3180 },
              { name: 'Brahmaputra', value: 2900 },
              { name: 'Ganga', value: 2525 },
              { name: 'Godavari', value: 1465 },
              { name: 'Krishna', value: 1400 },
              { name: 'Narmada', value: 1312 },
              { name: 'Cauvery', value: 805 },
            ],
          },
        ],
        pyqFocus: ['Rivers flowing through specific Tiger Reserves / National Parks', 'Panch Prayag & Indus tributary order (North to South)'],
        sourceUrl: 'https://ncert.nic.in/',
      },
      {
        title: 'Geomorphology & Indian Physiography',
        overview:
          'Interior of the Earth, Plate Tectonics, Earthquakes & Volcanoes, Fold/Block Mountains, and India’s six physiographic divisions (Himalayas, Northern Plains, Peninsular Plateau, Desert, Coastal Plains, Islands).',
        detailedNotes: `### 1. Plate Tectonics & Seismic Activity
India’s Indo-Australian Plate collides northward with the Eurasian Plate (~5 cm/year), uplifting the young fold **Himalayas** and creating high seismic risk (Zones IV & V). Boundaries: **Convergent** (subduction/orogeny), **Divergent** (mid-ocean ridges), **Transform** (San Andreas).

### 2. Six Physiographic Divisions of India
1. **Himalayas:** Trans-Himalayas (Karakoram, Ladakh, Zanskar), Greater (Himadri), Lesser (Himachal), Outer (Shiwaliks).
2. **Indo-Gangetic-Brahmaputra Plains:** Bhabar (pebble belt, streams disappear), Terai (marshy), Bhangar (old alluvium), Khadar (new fertile alluvium).
3. **Peninsular Plateau:** Oldest stable Gondwana block; Deccan Trap (basaltic lava), Western Ghats (higher, continuous) vs Eastern Ghats (lower, dissected).
4. **Indian Desert (Thar), Coastal Plains & Islands:** Andaman-Nicobar (volcanic/tectonic, Barren Island) vs Lakshadweep (coral atolls).`,
        mastery: 55,
        upscRelevance: 'High',
        upscTrend: 'Consistent questions on passes, mountain peaks, Western vs Eastern Ghats, and plate boundary phenomena.',
        subtopics: [
          { name: 'Plate Tectonics & Volcanism', articles: 'Endogenic Forces', description: 'Sea-floor spreading, subduction zones, Ring of Fire, hotspot volcanism.' },
          { name: 'Himalayan & Peninsular Structure', articles: '6 Divisions', description: 'Syntaxian bends, Bhabar-Terai-Bhangar-Khadar, Western & Eastern Ghats.' },
        ],
        keyFacts: [
          'Barren Island (Andaman) is India’s only confirmed active volcano.',
          'Ten Degree Channel separates Andaman Islands from Nicobar Islands.',
        ],
        resources: ['NCERT Class 11 — Fundamentals of Physical Geography', 'GC Leong — Certificate Physical and Human Geography'],
        visuals: 'https://picsum.photos/seed/himalaya-mountains-geo/960/440',
        images: [{ url: 'https://picsum.photos/seed/himalaya-mountains-geo/960/440', caption: 'Fold mountain belts of the Himalayas formed by Indo-Eurasian plate convergence.' }],
        diagrams: [
          {
            title: 'Himalayan Foothill Soil Belt Transition',
            type: 'flow',
            description: 'North-to-South geomorphic transition from mountains to alluvial floodplains.',
            data: [
              { step: 'Bhabar', detail: 'Coarse pebbles along foothills; streams percolate underground' },
              { step: 'Terai', detail: 'Marshy re-emergence zone; dense forests & rich wildlife' },
              { step: 'Bhangar', detail: 'Older elevated alluvium with calcareous Kankar nodules' },
              { step: 'Khadar', detail: 'New floodplain alluvium renewed annually — highest fertility' },
            ],
          },
        ],
        pyqFocus: ['Order of mountain passes & ranges North to South', 'Bhabar vs Terai vs Khadar characteristics'],
        sourceUrl: 'https://ncert.nic.in/',
      },
      {
        title: 'Climatology & Indian Monsoon',
        overview:
          'Atmospheric circulation, Coriolis force, jet streams, cyclones, El Niño/La Niña, Indian Ocean Dipole (IOD), and the complete mechanism of Southwest & Northeast Monsoons.',
        detailedNotes: `### 1. Mechanism of the Indian Monsoon
1. **Differential Heating & ITCZ Shift:** Summer heating over the Tibetan Plateau shifts the Inter-Tropical Convergence Zone (ITCZ) northward (~25°N).
2. **Mascarene High & Somali Jet:** Strong high-pressure cell near Madagascar drives moist cross-equatorial trade winds, deflected right by the **Coriolis force** into the SW Monsoon.
3. **Two Branches:** Arabian Sea branch (heavy rain on Western Ghats windward side; Deccan rain-shadow) & Bay of Bengal branch (funnelled by Purvanchal Hills; Mawsynram/Cherrapunji).

### 2. Variability: ENSO & IOD
- **El Niño:** Warming of central/eastern Pacific weakens Walker Circulation → **suppresses Indian monsoon**.
- **La Niña:** Cooling of eastern Pacific → **stronger Indian monsoon**.
- **Positive IOD:** Warmer western Indian Ocean relative to eastern → **enhances monsoon** (can offset El Niño).`,
        mastery: 58,
        upscRelevance: 'Very High',
        upscTrend: 'Questions on Jet streams, Tropical vs Extratropical cyclones, ENSO, IOD, and Western Disturbances.',
        subtopics: [
          { name: 'Global Pressure Belts & Winds', articles: 'Hadley / Ferrel / Polar', description: 'Tri-cellular meridional circulation, trade winds, westerlies, jet streams.' },
          { name: 'SW & Retreating Monsoon', articles: 'June–Dec', description: 'ITCZ, Somali Jet, Mascarene High, Tamil Nadu winter rainfall.' },
          { name: 'Cyclones & Western Disturbances', articles: 'Weather Systems', description: 'Tropical cyclones (warm sea >27°C, Coriolis) vs Temperate frontal cyclones.' },
        ],
        keyFacts: [
          'Tropical cyclones do NOT form within 5° of the equator due to negligible Coriolis force.',
          'Western Disturbances originate over the Mediterranean Sea and bring vital winter rain for Rabi wheat.',
        ],
        resources: ['NCERT Class 11 — Fundamentals of Physical Geography', 'PMF IAS / GC Leong Climatology'],
        visuals: 'https://picsum.photos/seed/monsoon-clouds-india/960/440',
        images: [{ url: 'https://picsum.photos/seed/monsoon-clouds-india/960/440', caption: 'Southwest monsoon clouds delivering over 75% of India’s annual rainfall.' }],
        diagrams: [
          {
            title: 'Southwest Monsoon Mechanism Flow',
            type: 'flow',
            description: 'Step-by-step atmospheric driver chain behind India’s summer monsoon.',
            data: [
              { step: '1. Tibetan Heating', detail: 'Creates intense low-pressure trough & pulls ITCZ north' },
              { step: '2. Mascarene High', detail: 'Pushes cross-equatorial moisture from Southern Indian Ocean' },
              { step: '3. Coriolis Deflection', detail: 'Turns SE trades into SW Monsoon + Somali Jet' },
              { step: '4. Orographic Lift', detail: 'Western Ghats & Himalayas trigger heavy rainfall' },
            ],
          },
        ],
        pyqFocus: ['IOD vs El Niño impact on Indian rainfall', 'Why east coast faces more severe tropical cyclones than west coast'],
        sourceUrl: 'https://mausam.imd.gov.in/',
      },
      {
        title: 'Soils, Natural Vegetation & Resources',
        overview:
          'ICAR classification of Indian soils (Alluvial, Black, Red, Laterite, Arid, Forest), vegetation biomes (Tropical Evergreen to Alpine), and spatial distribution of minerals & energy.',
        detailedNotes: `### 1. Major Indian Soils (ICAR)
- **Alluvial (~43%):** Indo-Gangetic plains; rich in potash, poor in nitrogen/phosphorus.
- **Black / Regur (~15%):** Deccan basaltic trap; self-ploughing, high moisture retention; ideal for cotton.
- **Red & Yellow (~18%):** Iron oxide color; crystalline igneous rocks of southern/eastern India.
- **Laterite:** Intense leaching under high heat & rainfall; tea, coffee, cashew, bauxite.

### 2. Mineral Belts of India
- **North-Eastern Plateau (Chota Nagpur):** Coal (Gondwana), iron ore, mica, manganese, bauxite.
- **South-Western Plateau (Karnataka/Goa):** High-grade hematite iron ore, gold, limestone.
- **North-Western Belt (Rajasthan/Gujarat):** Copper (Khetri), zinc, petroleum, gypsum.`,
        mastery: 50,
        upscRelevance: 'High',
        upscTrend: 'Frequent Prelims questions on Black/Laterite soil properties, critical minerals (Lithium, Rare Earths), and forest types.',
        subtopics: [
          { name: 'Indian Soil Profiles', articles: '8 ICAR Types', description: 'Alluvial, Black, Red, Laterite, Arid, Saline, Peaty, Forest soils.' },
          { name: 'Forest Biomes', articles: 'ISFR Report', description: 'Tropical Evergreen, Moist/Dry Deciduous (largest cover), Thorn, Mangroves, Montane.' },
        ],
        keyFacts: [
          'Tropical Deciduous (Monsoon) forests cover the largest forested area in India.',
          'India has discovered lithium reserves in Reasi (J&K) and pegmatites in Karnataka.',
        ],
        resources: ['NCERT Class 11 — India: Physical Environment', 'India State of Forest Report (ISFR)'],
        visuals: 'https://picsum.photos/seed/western-ghats-forest/960/440',
        images: [{ url: 'https://picsum.photos/seed/western-ghats-forest/960/440', caption: 'Western Ghats evergreen biodiversity and fertile monsoon-fed soil zones.' }],
        diagrams: [
          {
            title: 'Approximate Area Share of Major Indian Soils',
            type: 'pie',
            description: 'Distribution of India’s primary soil groups (ICAR estimates).',
            unit: '%',
            data: [
              { name: 'Alluvial', value: 43 },
              { name: 'Red & Yellow', value: 18 },
              { name: 'Black (Regur)', value: 15 },
              { name: 'Arid / Desert', value: 10 },
              { name: 'Laterite & Others', value: 14 },
            ],
          },
        ],
        pyqFocus: ['Black cotton soil origin & properties', 'Location of coal, iron ore, and rare earth minerals'],
        sourceUrl: 'https://fsi.nic.in/',
      },
      {
        title: 'Oceanography & World Economic Geography',
        overview:
          'Ocean bottom relief, temperature & salinity distribution, major ocean currents (warm vs cold), coral reefs, tides, and global distribution of key industries and resources.',
        detailedNotes: `### 1. Ocean Currents & Climatic Impact
- **Warm Currents:** Gulf Stream, Kuroshio, Brazil, Agulhas — raise coastal temperatures and bring rainfall.
- **Cold Currents:** Humboldt (Peru), Benguela, Canary, Oyashio, Labrador — cause coastal deserts (Atacama, Namib) and rich fishing banks where warm & cold currents meet (Grand Banks, Japan).

### 2. Salinity & Coral Bleaching
Highest salinity in subtropical high-pressure belts (evaporation > precipitation). Corals require warm (20–27°C), clear, shallow sunlit saline water; rising sea temperatures trigger expulsion of *zooxanthellae* (**bleaching**).`,
        mastery: 48,
        upscRelevance: 'High',
        upscTrend: 'Questions linking ocean currents to deserts, fisheries, coral reefs, and AMOC slowdown.',
        subtopics: [
          { name: 'Ocean Currents & Gyres', articles: 'Warm vs Cold', description: 'Atlantic, Pacific, and Indian Ocean seasonal reversals.' },
          { name: 'Ocean Relief & Resources', articles: 'UNCLOS / EEZ', description: 'Continental shelf, abyssal plains, trenches, polymetallic nodules.' },
        ],
        keyFacts: [
          'The Indian Ocean is the only ocean where currents reverse seasonally with the monsoon.',
          'Deepest trench: Mariana Trench (Challenger Deep, ~11 km).',
        ],
        resources: ['NCERT Class 11 — Fundamentals of Physical Geography', 'Savindra Singh — Oceanography (Reference)'],
        visuals: 'https://picsum.photos/seed/ocean-currents-earth/960/440',
        images: [{ url: 'https://picsum.photos/seed/ocean-currents-earth/960/440', caption: 'Global ocean currents, continental shelves, and coral reef ecosystems.' }],
        diagrams: [
          {
            title: 'Warm vs Cold Ocean Current Effects',
            type: 'flow',
            description: 'How oceanic circulation shapes global climates and marine productivity.',
            data: [
              { step: 'Warm Currents', detail: 'Gulf Stream, Kuroshio → mild wet coastal climates & cyclones' },
              { step: 'Cold Currents', detail: 'Humboldt, Benguela, Canary → coastal deserts (Atacama, Namib)' },
              { step: 'Mixing Zones', detail: 'Labrador + Gulf Stream → Grand Banks rich fishing grounds' },
            ],
          },
        ],
        pyqFocus: ['Why major hot deserts lie on western margins of continents', 'Factors affecting ocean salinity'],
        sourceUrl: 'https://ncert.nic.in/',
      },
    ],
  },
  {
    slug: 'polity',
    name: 'Polity',
    paper: 'GS-II',
    examStage: 'Prelims & Mains',
    totalMarks: '250 Marks (GS-II)',
    weightage: '15–20% Prelims',
    color: '#1E3A6D',
    description:
      'Indian Constitution, Historical Underpinnings, Preamble, Fundamental Rights/DPSP/Duties, Parliament, Union & State Executives, Judiciary, Federalism, Panchayati Raj, and Constitutional/Statutory Bodies.',
    topics: [
      {
        title: 'Constitutional Framework & Basic Structure',
        overview:
          'Historical evolution (1773–1947), Constituent Assembly, Preamble ideals, salient features of the longest written constitution, Amendment procedure (Art 368), and the Basic Structure Doctrine.',
        detailedNotes: `### 1. Preamble & Key Words
Declared India a **Sovereign, Socialist, Secular, Democratic, Republic** (*Socialist, Secular, Integrity* added by the **42nd Amendment, 1976**). Core objectives: Justice (Social, Economic, Political), Liberty, Equality, Fraternity. Upheld as an integral part of the Constitution in **Kesavananda Bharati (1973)** (non-justiciable).

### 2. Amendment Procedure (Article 368)
- **Simple Majority** (outside Art 368): Formation of new states (Art 2/3), citizenship, official language.
- **Special Majority** (2/3 present & voting + >50% total strength): Fundamental Rights, DPSP.
- **Special Majority + Half of States Ratification**: Federal provisions (Presidential election, 7th Schedule lists, Supreme Court/High Courts, Art 368 itself).

### 3. Basic Structure Doctrine
Evolved in *Kesavananda Bharati v. State of Kerala (1973)*: Parliament can amend any part including Fundamental Rights, **but cannot alter the Basic Structure** (Supremacy of Constitution, Secularism, Federalism, Judicial Review, Rule of Law, Free & Fair Elections).`,
        mastery: 78,
        upscRelevance: 'Very High',
        upscTrend: 'Highest-yield Polity foundation; almost every Prelims has 2–3 questions on Preamble, Constitutionalism, or Art 368.',
        subtopics: [
          { name: 'Preamble', articles: 'Preamble', description: 'Source of authority, nature of state, objectives, and amendability.' },
          { name: 'Salient Features & Schedules', articles: '12 Schedules', description: 'Quasi-federal, parliamentary sovereignty vs judicial supremacy, 12 Schedules.' },
          { name: 'Amendment Procedure', articles: 'Article 368', description: 'Three amendment routes & landmark constitutional amendments (42nd, 44th, 73rd, 86th, 101st, 106th).' },
        ],
        keyFacts: [
          'The 106th Amendment Act (2023) reserves 33% seats for women in Lok Sabha & State Assemblies.',
          'Constitutionalism means limited government bounded by higher law.',
        ],
        resources: ['M. Laxmikanth — Indian Polity', 'NCERT Class 11 — Indian Constitution at Work', 'DD Basu — Introduction to the Constitution of India'],
        visuals: 'https://picsum.photos/seed/indian-parliament-polity/960/440',
        images: [{ url: 'https://picsum.photos/seed/indian-parliament-polity/960/440', caption: 'Constitutional governance and parliamentary democracy in India.' }],
        diagrams: [
          {
            title: 'Three Routes to Amend the Indian Constitution',
            type: 'flow',
            description: 'Rigid-yet-flexible constitutional amendment framework under Article 368 and outside it.',
            data: [
              { step: 'Simple Majority', detail: 'Outside Art 368 — e.g., State borders (Art 3), Citizenship' },
              { step: 'Special Majority', detail: '2/3 present & voting + >50% total — e.g., Fundamental Rights, DPSP' },
              { step: 'Special + 50% States', detail: 'Federal provisions — e.g., GST, 7th Schedule, Judiciary, Art 368' },
              { step: 'Basic Structure Gate', detail: 'Supreme Court reviews against Kesavananda Bharati (1973)' },
            ],
          },
          {
            title: 'GS Paper II Marks Breakdown (250 Marks)',
            type: 'pie',
            description: 'Historical Mains GS-II marks weightage distribution.',
            unit: 'Marks',
            data: [
              { name: 'Polity & Constitution', value: 115 },
              { name: 'International Relations', value: 55 },
              { name: 'Governance', value: 45 },
              { name: 'Social Justice', value: 35 },
            ],
          },
        ],
        pyqFocus: ['Constitutional Government definition (Prelims 2020/2021)', '9th Schedule & Judicial Review (I.R. Coelho case)'],
        sourceUrl: 'https://legislative.gov.in/constitution-of-india/',
      },
      {
        title: 'Fundamental Rights, DPSP & Duties',
        overview:
          'Part III (Art 12–35 — Magna Carta of India), five writs under Art 32/226, Part IV DPSP (Art 36–51 — Socialistic, Gandhian, Liberal), and Part IVA Fundamental Duties (Art 51A).',
        detailedNotes: `### 1. Six Fundamental Rights (Part III, Justiciable)
- **Right to Equality (Art 14–18):** Rule of law, prohibition of discrimination, equality of opportunity, abolition of untouchability (Art 17) & titles (Art 18).
- **Right to Freedom (Art 19–22):** Six freedoms under 19(1), double jeopardy & self-incrimination (Art 20), **Life & Personal Liberty (Art 21 — expanded via *Maneka Gandhi 1978*, *Puttaswamy 2017* Privacy)**, Right to Education (Art 21A).
- **Against Exploitation (Art 23–24)**, **Religion (Art 25–28)**, **Cultural & Educational (Art 29–30)**, **Constitutional Remedies (Art 32 — Habeas Corpus, Mandamus, Prohibition, Certiorari, Quo Warranto)**.

### 2. DPSP (Part IV, Non-Justiciable) & Fundamental Duties (Part IVA)
DPSP guide the state toward a **Welfare State** (Uniform Civil Code Art 44, Panchayats Art 40, Environment Art 48A). In *Minerva Mills (1980)*, SC held harmony between FR and DPSP is part of the Basic Structure. **11 Fundamental Duties** (added by 42nd & 86th Amendments, Swaran Singh Committee).`,
        mastery: 80,
        upscRelevance: 'Very High',
        upscTrend: 'Direct questions on Article 19, 21, writs, due process vs procedure established by law, and FR vs DPSP cases.',
        subtopics: [
          { name: 'Fundamental Rights', articles: 'Articles 12–35', description: 'Six enforceable freedoms, reasonable restrictions, and five constitutional writs.' },
          { name: 'Directive Principles (DPSP)', articles: 'Articles 36–51', description: 'Socialistic, Gandhian, and Liberal-Intellectual socio-economic directives.' },
          { name: 'Fundamental Duties', articles: 'Article 51A', description: '11 civic duties recommended by Swaran Singh Committee (42nd & 86th Amendments).' },
        ],
        keyFacts: [
          'Articles 20 and 21 can NEVER be suspended even during a National Emergency (44th Amendment).',
          'High Courts (Art 226) have wider writ jurisdiction than the Supreme Court (Art 32).',
        ],
        resources: ['M. Laxmikanth — Indian Polity (Ch. 7–9)', 'PRS Legislative Research'],
        visuals: 'https://picsum.photos/seed/supreme-court-justice/960/440',
        images: [{ url: 'https://picsum.photos/seed/supreme-court-justice/960/440', caption: 'Fundamental Rights and writ remedies protecting individual liberty and equality.' }],
        diagrams: [
          {
            title: 'Part III, IV & IVA Constitutional Architecture',
            type: 'hierarchy',
            description: 'How enforceable rights, welfare goals, and citizen duties balance democracy.',
            data: [
              { level: 'Part III (Art 12–35)', label: 'Fundamental Rights', detail: 'Justiciable — enforced via Art 32/226 Writs' },
              { level: 'Part IV (Art 36–51)', label: 'DPSP (Welfare State)', detail: 'Non-justiciable — Socialistic, Gandhian, Liberal' },
              { level: 'Part IVA (Art 51A)', label: 'Fundamental Duties', detail: '11 civic duties (42nd & 86th Amendments)' },
            ],
          },
        ],
        pyqFocus: ['Right to Privacy under Art 21', 'Which rights apply only to citizens (15, 16, 19, 29, 30)'],
        sourceUrl: 'https://legislative.gov.in/',
      },
      {
        title: 'Parliament, Executive & Legislative Process',
        overview:
          'President, PM & Council of Ministers, Lok Sabha vs Rajya Sabha powers, Ordinary/Money/Finance/Amendment Bills, Parliamentary Committees, Anti-Defection Law (10th Schedule), and Emergency provisions.',
        detailedNotes: `### 1. Union Executive (Art 52–78)
- **President:** Nominal head elected via proportional representation (single transferable vote) by elected MPs & MLAs; veto powers (Absolute, Suspensive, Pocket) and Ordinance power (Art 123).
- **PM & Council of Ministers (Art 74–75):** Collectively responsible to the **Lok Sabha**; capped at **15% of Lok Sabha strength** (91st Amendment, 2003).

### 2. Parliament & Bill Lifecycle
- **Ordinary Bill:** Both houses equal; Joint Sitting (Art 108) possible for deadlock.
- **Money Bill (Art 110):** Introduced only in Lok Sabha with President's recommendation; Rajya Sabha can only recommend within **14 days**; no joint sitting.
- **Emergency Provisions:** National (Art 352), President's Rule (Art 356 — *S.R. Bommai* guardrails), Financial (Art 360 — never invoked).`,
        mastery: 72,
        upscRelevance: 'Very High',
        upscTrend: 'Consistent questions on Money Bill vs Financial Bill, Parliamentary motions, Speaker powers, and 10th Schedule.',
        subtopics: [
          { name: 'President & Prime Minister', articles: 'Art 52–78', description: 'Election, impeachment (Art 61), pardoning power (Art 72), collective responsibility.' },
          { name: 'Bill Lifecycle & Committees', articles: 'Art 107–122', description: 'PAC, Estimates Committee, DRSCs, Money vs Ordinary vs Constitutional Amendment Bills.' },
          { name: 'Emergency & Anti-Defection', articles: 'Art 352–360 / 10th Sch', description: 'National, State, Financial emergencies; Speaker disqualification review (Kihoto Hollohan).' },
        ],
        keyFacts: [
          'Public Accounts Committee (PAC) has 22 members (15 LS + 7 RS); Estimates Committee has 30 (LS only).',
          'No-Confidence Motion can only be moved in the Lok Sabha (needs 50 members to admit).',
        ],
        resources: ['M. Laxmikanth — Indian Polity', 'PRS India Bill Tracker (prsindia.org)'],
        visuals: 'https://picsum.photos/seed/parliament-house-delhi/960/440',
        images: [{ url: 'https://picsum.photos/seed/parliament-house-delhi/960/440', caption: 'Union Parliament — legislative scrutiny, committees, and executive accountability.' }],
        diagrams: [
          {
            title: 'Ordinary Bill Lifecycle in Parliament',
            type: 'flow',
            description: 'Stages every ordinary bill passes through to become an Act of Parliament.',
            data: [
              { step: 'First Reading', detail: 'Introduction & publication in Gazette' },
              { step: 'Second Reading', detail: 'General discussion, Committee scrutiny, clause-by-clause vote' },
              { step: 'Third Reading', detail: 'Final acceptance/rejection vote in House 1' },
              { step: 'Second House', detail: 'Pass, amend, reject, or Art 108 Joint Sitting' },
              { step: 'President Assent', detail: 'Assent, withhold, or return once → becomes Act' },
            ],
          },
        ],
        pyqFocus: ['Discretionary powers of Governor & President', 'Money Bill certification by Speaker'],
        sourceUrl: 'https://prsindia.org/',
      },
      {
        title: 'Judiciary, Federalism & Local Self-Government',
        overview:
          'Supreme Court & High Courts, Collegium system, Judicial Review/Activism, Centre-State relations (Legislative/Administrative/Financial), GST Council, Inter-State Council, and 73rd/74th Amendments (PRIs & Municipalities).',
        detailedNotes: `### 1. Integrated Independent Judiciary
Single integrated system headed by the Supreme Court (Art 124–147). Original, Appellate, Advisory (Art 143), Writ (Art 32), and Special Leave Petition (Art 136) jurisdictions. Judges appointed via the **Collegium system** (*First, Second, Third Judges Cases*).

### 2. Cooperative & Competitive Federalism
- **7th Schedule:** Union List (98), State List (59), Concurrent List (52); residuary powers with Parliament (Art 248).
- **GST Council (Art 279A)**, **Finance Commission (Art 280)**, **Inter-State Council (Art 263)**.
- **73rd & 74th Amendments (1992):** Three-tier Panchayati Raj (11th Schedule — 29 subjects) and Municipalities (12th Schedule — 18 subjects), minimum 1/3 reservation for women, State Election Commission, State Finance Commission.`,
        mastery: 65,
        upscRelevance: 'Very High',
        upscTrend: 'Mains GS-II loves Governor-State tensions, fiscal federalism, and local body empowerment (3Fs: Funds, Functions, Functionaries).',
        subtopics: [
          { name: 'Supreme Court & High Courts', articles: 'Art 124–231', description: 'Jurisdictions, judicial review, PIL, contempt, collegium appointment.' },
          { name: 'Centre-State Relations', articles: '7th Schedule / Art 280', description: 'Sarkaria & Punchhi Commissions, GST Council, Finance Commission devolution.' },
          { name: 'Panchayati Raj & Municipalities', articles: '73rd & 74th Amnd', description: 'Gram Sabha, PESA Act 1996, 11th & 12th Schedules.' },
        ],
        keyFacts: [
          '15th Finance Commission recommended 41% vertical devolution to states.',
          'PESA Act (1996) extends Panchayati Raj to Fifth Schedule tribal areas.',
        ],
        resources: ['M. Laxmikanth — Indian Polity', 'Second ARC Report on Local Governance'],
        visuals: 'https://picsum.photos/seed/federal-india-court/960/440',
        images: [{ url: 'https://picsum.photos/seed/federal-india-court/960/440', caption: 'Judicial independence and India’s three-tier cooperative federal structure.' }],
        diagrams: [
          {
            title: 'Three-Tier Federal Governance Structure',
            type: 'hierarchy',
            description: 'Constitutional distribution of power across Union, State, and Local tiers.',
            data: [
              { level: 'Union Government', label: 'Parliament & Union Executive', detail: 'Union List, Defence, Foreign Affairs, Currency' },
              { level: 'State Governments', label: 'State Legislatures & Governors', detail: 'State List, Police, Public Health, Agriculture' },
              { level: 'Local Bodies', label: 'PRIs (73rd) & ULBs (74th)', detail: '29 Rural & 18 Urban grassroots subjects' },
            ],
          },
        ],
        pyqFocus: ['16th Finance Commission & fiscal federalism', 'Judicial review vs Judicial overreach'],
        sourceUrl: 'https://sci.gov.in/',
      },
      {
        title: 'Constitutional, Statutory & Quasi-Judicial Bodies',
        overview:
          'Election Commission (ECI), UPSC, CAG, Finance Commission, Attorney General, NCSC/NCST/NCBC vs Statutory bodies (NHRC, CVC, CIC, Lokpal, NITI Aayog).',
        detailedNotes: `### Constitutional Bodies (Direct Articles)
- **ECI (Art 324):** Free & fair elections to Parliament, State Legislatures, President, VP.
- **CAG (Art 148):** Guardian of the Public Purse; audits Union/State accounts & reports to President/Governor → PAC.
- **UPSC (Art 315)**, **Finance Commission (Art 280)**, **Attorney General (Art 76)**, **NCSC (338) / NCST (338A) / NCBC (338B)**.

### Statutory / Extra-Constitutional Bodies
- **Statutory (Act of Parliament):** NHRC, CVC, CIC (RTI Act 2005), Lokpal & Lokayuktas, SEBI, RBI.
- **Executive Resolution:** **NITI Aayog** (2015 — cooperative federalism think tank).`,
        mastery: 68,
        upscRelevance: 'High',
        upscTrend: 'Favorites for Prelims: tenure, removal procedure, independence safeguards, and Constitutional vs Statutory classification.',
        subtopics: [
          { name: 'ECI, CAG, UPSC & FC', articles: 'Art 148, 280, 315, 324', description: 'Appointment, removal, security of tenure, and accountability.' },
          { name: 'NHRC, CVC, CIC & Lokpal', articles: 'Statutory Bodies', description: 'Anti-corruption, human rights, transparency & whistleblower frameworks.' },
        ],
        keyFacts: [
          'Attorney General of India can speak in Parliament without voting rights (Art 88).',
          'Chief Election Commissioner can only be removed like a Supreme Court judge.',
        ],
        resources: ['M. Laxmikanth — Constitutional & Non-Constitutional Bodies'],
        visuals: 'https://picsum.photos/seed/election-commission-india/960/440',
        images: [{ url: 'https://picsum.photos/seed/election-commission-india/960/440', caption: 'Independent watchdogs guarding elections, public finance, and civil rights.' }],
        diagrams: [
          {
            title: 'Classification of Indian Oversight Bodies',
            type: 'hierarchy',
            description: 'Distinguishing bodies by their legal/constitutional source of authority.',
            data: [
              { level: 'Constitutional', label: 'ECI, CAG, UPSC, FC, AG', detail: 'Directly created by Articles of the Constitution' },
              { level: 'Statutory', label: 'NHRC, CVC, CIC, Lokpal, RBI', detail: 'Created by an Act of Parliament' },
              { level: 'Executive', label: 'NITI Aayog', detail: 'Created by Cabinet resolution (non-statutory)' },
            ],
          },
        ],
        pyqFocus: ['Constitutional vs Statutory distinction in Prelims', 'Autonomy & appointment reforms of ECI'],
        sourceUrl: 'https://eci.gov.in/',
      },
    ],
  },
];

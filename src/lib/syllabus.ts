export interface SubTopic {
  name: string;
  articles: string;
  description: string;
}

export interface TopicDetails {
  overview: string;
  keyConcepts: string[];
  subTopics?: SubTopic[];
  resources: string[];
  visuals: string;
}

export interface Topic {
  name: string;
  mastery: number;
  upscRelevance?: string;
  upscTrend?: string;
  details?: TopicDetails;
}

export interface Subject {
  subject: string;
  topics: Topic[];
}

export const SYLLABUS_DATA: Subject[] = [
  { 
    subject: 'History', 
    topics: [
      { 
        name: 'Ancient India', 
        mastery: 60, 
        upscRelevance: 'High', 
        upscTrend: 'Focus on cultural aspects and administrative terms.',
        details: {
          overview: 'Study of the Indus Valley Civilization, Vedic period, Mauryan and Gupta empires, focusing on social, political, and cultural evolution.',
          keyConcepts: ['Indus Valley Civilization (Town Planning, Economy)', 'Vedic Society & Literature', 'Rise of Mahajanapadas', 'Mauryan Administration & Ashoka\'s Dhamma', 'Gupta Golden Age (Science, Art, Literature)'],
          subTopics: [
            { name: 'Indus Valley Civilization', articles: 'c. 3300 – 1300 BCE', description: 'Bronze Age civilization in the northwestern regions of South Asia, noted for its urban planning and trade.' },
            { name: 'Vedic Period', articles: 'c. 1500 – 500 BCE', description: 'Formative period of Indian culture, characterized by the composition of the Vedas and the development of social structures.' },
            { name: 'Rise of Mahajanapadas', articles: 'c. 600 – 300 BCE', description: 'Emergence of sixteen powerful kingdoms and republics, leading to the rise of Buddhism and Jainism.' },
            { name: 'Mauryan Empire', articles: 'c. 322 – 185 BCE', description: 'First pan-Indian empire, known for Ashoka\'s administration and the spread of Buddhism.' },
            { name: 'Gupta Empire', articles: 'c. 320 – 550 CE', description: 'Often called the "Golden Age of India," marked by significant achievements in science, mathematics, literature, and art.' }
          ],
          resources: ['NCERT Class 6-12', 'RS Sharma (Ancient India)', 'Upinder Singh (History of Ancient India)'],
          visuals: 'https://picsum.photos/seed/ancient-india/800/400'
        }
      },
      { 
        name: 'Medieval India', 
        mastery: 50, 
        upscRelevance: 'Medium', 
        upscTrend: 'Emphasis on socio-economic and cultural developments.',
        details: {
          overview: 'Study of Delhi Sultanate, Mughal Empire, and regional kingdoms, focusing on administration, art, and socio-cultural shifts.',
          keyConcepts: ['Delhi Sultanate Administration', 'Mughal Architecture', 'Bhakti & Sufi Movements', 'Vijayanagara Empire', 'Regional Kingdoms (Rajputs, Bahmanis)'],
          subTopics: [
            { name: 'Delhi Sultanate', articles: '1206 – 1526 CE', description: 'Period of five successive dynasties ruling from Delhi, laying the foundation for Islamic administration in India.' },
            { name: 'Mughal Empire', articles: '1526 – 1707 CE', description: 'Era of centralized imperial rule, marked by architectural marvels and administrative consolidation.' },
            { name: 'Vijayanagara Empire', articles: '1336 – 1646 CE', description: 'A powerful Hindu empire in South India that acted as a bulwark against northern invasions.' }
          ],
          resources: ['NCERT Class 7-12', 'Satish Chandra (Medieval India)', 'Medieval India by Irfan Habib'],
          visuals: 'https://picsum.photos/seed/medieval-india/800/400'
        }
      },
      { 
        name: 'Modern India', 
        mastery: 70, 
        upscRelevance: 'Very High', 
        upscTrend: 'Consistent focus on freedom struggle and constitutional developments.',
        details: {
          overview: 'The arrival of Europeans, British expansion, socio-religious reform movements, and the Indian Freedom Struggle, leading to independence.',
          keyConcepts: ['European Advent (Portuguese, Dutch, French, British)', '1857 Revolt (Causes, Spread, Consequences)', 'Indian National Congress (Formation, Moderates vs Extremists)', 'Gandhian Era (Non-Cooperation, Civil Disobedience, Quit India)', 'Constitutional Developments (1909, 1919, 1935 Acts)', 'Partition of India (Causes, Impact)'],
          subTopics: [
            { name: 'Arrival of Europeans', articles: '1498-1757', description: 'Study of the arrival of Portuguese, Dutch, French, and British traders.' },
            { name: 'The Revolt of 1857', articles: '1857-1858', description: 'Analysis of the causes, spread, and consequences of the First War of Independence.' },
            { name: 'Social and Religious Reform Movements', articles: '19th-20th Century', description: 'Study of movements aimed at eradicating social evils and modernizing Indian society.' },
            { name: 'Gandhian Era', articles: '1915-1948', description: 'Study of the major movements led by Mahatma Gandhi, including Non-Cooperation and Quit India.' }
          ],
          resources: ['Spectrum Modern India', 'NCERT Class 12', 'Bipin Chandra (India\'s Struggle for Independence)', 'Plassey to Partition by Sekhar Bandyopadhyay'],
          visuals: 'https://picsum.photos/seed/modern-india/800/400'
        }
      },
      { 
        name: 'World History', 
        mastery: 80, 
        upscRelevance: 'Low', 
        upscTrend: 'Primarily relevant for Mains; focus on post-WWII events.',
        details: {
          overview: 'Study of major world events including World Wars, Industrial Revolution, and Cold War, and their global impact on political and social structures.',
          keyConcepts: ['Industrial Revolution (Causes, Impact)', 'World War I & II (Causes, Consequences, League of Nations, UN)', 'Cold War (Ideology, Proxy Wars, Non-Alignment)', 'Decolonization (Asia, Africa)', 'Rise of Nationalism & Totalitarianism (Fascism, Nazism)'],
          subTopics: [
            { name: 'Industrial Revolution', articles: '1760 – 1840', description: 'Transition to new manufacturing processes, fundamentally changing global economies and societies.' },
            { name: 'World War I', articles: '1914 – 1918', description: 'Global conflict that reshaped political boundaries and led to the collapse of major empires.' },
            { name: 'World War II', articles: '1939 – 1945', description: 'Devastating global war that led to the rise of superpowers and the formation of the United Nations.' },
            { name: 'Cold War', articles: '1947 – 1991', description: 'Geopolitical tension between the US and the Soviet Union, defining international relations for decades.' }
          ],
          resources: ['NCERT World History', 'Norman Lowe (Mastering Modern World History)', 'Arjun Dev (Contemporary World History)'],
          visuals: 'https://picsum.photos/seed/world-history/800/400'
        }
      },
      { 
        name: 'Art & Culture', 
        mastery: 45, 
        upscRelevance: 'High', 
        upscTrend: 'Increasing focus on architecture, literature, and philosophy.',
        details: {
          overview: 'Study of Indian art forms, architecture, literature, and classical traditions, reflecting the diverse cultural heritage and evolution over centuries.',
          keyConcepts: ['Temple Architecture (Nagara, Dravida, Vesara)', 'Classical Dances (Forms, Origins)', 'Indian Literature (Vedic, Sanskrit, Regional)', 'Philosophy (Schools of Indian Philosophy)', 'Cave Paintings (Ajanta, Ellora)', 'UNESCO World Heritage Sites in India'],
          resources: ['Nitin Singhania (Indian Art and Culture)', 'NCERT Fine Arts Class 11', 'CCRRT Material'],
          visuals: 'https://picsum.photos/seed/art-culture/800/400'
        }
      },
      { 
        name: 'Post-Independence', 
        mastery: 55, 
        upscRelevance: 'Medium', 
        upscTrend: 'Focus on state reorganization and major policy shifts.',
        details: {
          overview: 'Study of India after 1947, including state reorganization, integration of princely states, major developmental projects, and foreign policy shifts.',
          keyConcepts: ['State Reorganization (Fazl Ali Commission)', 'Five Year Plans (Objectives, Achievements)', 'Foreign Policy (Non-Alignment, Panchsheel)', 'Major Social Changes (Land Reforms, Green Revolution)', 'Integration of Princely States (Junagadh, Hyderabad, Kashmir)'],
          resources: ['India After Gandhi by Ramachandra Guha', 'NCERT (Contemporary India)', 'Bipin Chandra (India Since Independence)'],
          visuals: 'https://picsum.photos/seed/post-independence/800/400'
        }
      },
      { 
        name: 'Freedom Struggle', 
        mastery: 65, 
        upscRelevance: 'Very High', 
        upscTrend: 'Core area; focus on movements and key personalities.',
        details: {
          overview: 'Study of the Indian national movement against British rule, from early resistance to the final push for independence, including various ideologies and phases.',
          keyConcepts: ['Non-Cooperation Movement (Causes, Impact)', 'Civil Disobedience (Salt Satyagraha, Round Table Conferences)', 'Quit India Movement (August Kranti)', 'Key Personalities (Gandhi, Bose, Nehru, Patel, Azad)', 'Revolutionary Movements (HRA, HSRA, INA)'],
          subTopics: [
            { name: 'Non-Cooperation Movement', articles: '1920 – 1922', description: 'First mass movement led by Gandhi, aimed at self-governance and non-violent resistance.' },
            { name: 'Civil Disobedience Movement', articles: '1930 – 1934', description: 'Movement initiated by the Salt Satyagraha, challenging British laws and authority.' },
            { name: 'Quit India Movement', articles: '1942', description: 'Massive protest demanding an orderly British withdrawal from India.' }
          ],
          resources: ['Spectrum Modern India', 'Bipin Chandra (India\'s Struggle for Independence)', 'NCERT Class 12'],
          visuals: 'https://picsum.photos/seed/freedom-struggle/800/400'
        }
      },
      { 
        name: 'Social Reforms', 
        mastery: 75, 
        upscRelevance: 'High', 
        upscTrend: 'Focus on 19th-century reform movements.',
        details: {
          overview: 'Study of social reform movements in 19th and 20th century India, aimed at eradicating social evils, promoting education, and empowering marginalized sections.',
          keyConcepts: ['Brahmo Samaj (Raja Ram Mohan Roy)', 'Arya Samaj (Dayanand Saraswati)', 'Women Empowerment (Sati, Widow Remarriage)', 'Caste Reformers (Phule, Ambedkar, Periyar)', 'Education Reforms (Wood\'s Despatch, Hunter Commission)'],
          resources: ['Spectrum', 'NCERT', 'Social Reformers Biographies (e.g., Gandhi, Ambedkar)'],
          visuals: 'https://picsum.photos/seed/social-reforms/800/400'
        }
      },
    ] 
  },
  { 
    subject: 'Geography', 
    topics: [
      { 
        name: 'Physical Geography', 
        mastery: 40,
        upscRelevance: 'High',
        upscTrend: 'Focus on landforms, plate tectonics, and geological processes.',
        details: {
          overview: 'Study of Earth\'s physical features, landforms, and processes.',
          keyConcepts: ['Plate Tectonics', 'Earthquakes', 'Volcanoes', 'Weathering'],
          subTopics: [
            { name: 'Plate Tectonics Theory', articles: 'Early 20th Century', description: 'Scientific theory describing the large-scale motion of plates making up Earth\'s lithosphere.' },
            { name: 'Geological Time Scale', articles: 'Deep Time', description: 'System of chronological dating that relates geological strata to time.' }
          ],
          resources: ['NCERT Class 11', 'GC Leong'],
          visuals: 'https://picsum.photos/seed/physical-geo/800/400'
        }
      },
      { 
        name: 'Indian Geography', 
        mastery: 30,
        upscRelevance: 'Very High',
        upscTrend: 'Focus on physiography, drainage, climate, and resources.',
        details: {
          overview: 'Study of India\'s physical, political, and economic geography.',
          keyConcepts: ['Physiographic Divisions', 'Drainage System', 'Climate', 'Soil'],
          subTopics: [
            { name: 'Physiographic Divisions', articles: 'Geological Formation', description: 'Classification of India into distinct regions: Himalayas, Northern Plains, Peninsular Plateau, etc.' },
            { name: 'Drainage System', articles: 'Evolution of Rivers', description: 'Study of the Himalayan and Peninsular river systems and their evolution over geological time.' }
          ],
          resources: ['NCERT Class 11-12', 'Majid Husain'],
          visuals: 'https://picsum.photos/seed/indian-geo/800/400'
        }
      },
      { 
        name: 'World Geography', 
        mastery: 50,
        upscRelevance: 'Medium',
        upscTrend: 'Focus on world regions, physical features, and human geography.',
        details: {
          overview: 'Study of world regions, physical features, and human geography.',
          keyConcepts: ['World Regions', 'Climate Zones', 'Resources'],
          resources: ['NCERT', 'Atlas'],
          visuals: 'https://picsum.photos/seed/world-geo/800/400'
        }
      },
      { 
        name: 'Climatology', 
        mastery: 60,
        upscRelevance: 'High',
        upscTrend: 'Focus on atmospheric circulation, cyclones, and monsoon.',
        details: {
          overview: 'Study of atmosphere, weather patterns, and climate change.',
          keyConcepts: ['Atmospheric Circulation', 'Cyclones', 'Monsoon'],
          resources: ['NCERT', 'GC Leong'],
          visuals: 'https://picsum.photos/seed/climatology/800/400'
        }
      },
      { 
        name: 'Geomorphology', 
        mastery: 70,
        upscRelevance: 'High',
        upscTrend: 'Focus on landforms and the processes that shape them.',
        details: {
          overview: 'Study of landforms and the processes that shape them.',
          keyConcepts: ['Fluvial', 'Glacial', 'Aeolian processes'],
          resources: ['NCERT', 'GC Leong'],
          visuals: 'https://picsum.photos/seed/geomorphology/800/400'
        }
      },
      { 
        name: 'Oceanography', 
        mastery: 80,
        upscRelevance: 'Medium',
        upscTrend: 'Focus on ocean currents, tides, and coral reefs.',
        details: {
          overview: 'Study of oceans, marine life, and ocean currents.',
          keyConcepts: ['Ocean Currents', 'Tides', 'Coral Reefs'],
          resources: ['NCERT', 'GC Leong'],
          visuals: 'https://picsum.photos/seed/oceanography/800/400'
        }
      },
      { 
        name: 'Resources', 
        mastery: 90,
        upscRelevance: 'High',
        upscTrend: 'Focus on mineral resources, energy resources, and sustainable development.',
        details: {
          overview: 'Study of natural resources, their distribution, and conservation.',
          keyConcepts: ['Mineral Resources', 'Energy Resources', 'Sustainable Development'],
          resources: ['NCERT', 'Economic Survey'],
          visuals: 'https://picsum.photos/seed/resources/800/400'
        }
      },
      { 
        name: 'Agriculture', 
        mastery: 85,
        upscRelevance: 'Very High',
        upscTrend: 'Focus on cropping patterns, irrigation, and agricultural reforms.',
        details: {
          overview: 'Study of agricultural practices, crops, and challenges.',
          keyConcepts: ['MSP', 'Food Security', 'Agricultural Reforms', 'Irrigation'],
          resources: ['NCERT', 'Economic Survey'],
          visuals: 'https://picsum.photos/seed/agriculture-geo/800/400'
        }
      }
    ] 
  },
  { 
    subject: 'Polity', 
    topics: [
      { 
        name: 'Constitution', 
        mastery: 80,
        upscRelevance: 'Very High',
        upscTrend: 'Focus on constitutional provisions, amendments, and basic structure.',
        details: {
          overview: 'Study of the Indian Constitution, its features, and amendments.',
          keyConcepts: ['Preamble', 'Basic Structure', 'Amendments', 'Federalism'],
          subTopics: [
            { name: 'Constituent Assembly', articles: '1946 – 1949', description: 'Formation and deliberations of the body that drafted the Indian Constitution.' },
            { name: 'Major Amendments', articles: '1950 – Present', description: 'Key constitutional amendments that have shaped the Indian polity.' }
          ],
          resources: ['Laxmikanth', 'Constitution of India'],
          visuals: 'https://picsum.photos/seed/constitution/800/400'
        }
      },
      { 
        name: 'Governance', 
        mastery: 90,
        upscRelevance: 'High',
        upscTrend: 'Focus on e-governance, transparency, and accountability.',
        details: {
          overview: 'Study of governance mechanisms, transparency, and accountability in administration.',
          keyConcepts: ['E-Governance', 'Transparency', 'Accountability', 'Citizen Charters'],
          resources: ['Laxmikanth', 'Second ARC Reports'],
          visuals: 'https://picsum.photos/seed/governance/800/400'
        }
      },
      { 
        name: 'Fundamental Rights', 
        mastery: 40,
        upscRelevance: 'Very High',
        upscTrend: 'Focus on individual rights and judicial interpretation.',
        details: {
          overview: 'Study of Fundamental Rights guaranteed under the Constitution.',
          keyConcepts: ['Right to Equality', 'Right to Freedom', 'Right against Exploitation', 'Right to Freedom of Religion', 'Cultural and Educational Rights', 'Right to Constitutional Remedies'],
          subTopics: [
            { name: 'Right to Equality', articles: 'Articles 14-18', description: 'Ensures equality before law and prohibits discrimination.' },
            { name: 'Right to Freedom', articles: 'Articles 19-22', description: 'Guarantees freedom of speech, assembly, movement, etc.' },
            { name: 'Right against Exploitation', articles: 'Articles 23-24', description: 'Prohibits human trafficking and child labor.' },
            { name: 'Right to Freedom of Religion', articles: 'Articles 25-28', description: 'Guarantees freedom of conscience and free profession, practice, and propagation of religion.' },
            { name: 'Cultural and Educational Rights', articles: 'Articles 29-30', description: 'Protects the interests of minorities.' },
            { name: 'Right to Constitutional Remedies', articles: 'Article 32', description: 'Allows citizens to move the Supreme Court for enforcement of rights.' }
          ],
          resources: ['Laxmikanth', 'NCERT Class 11'],
          visuals: 'https://picsum.photos/seed/fundamental-rights/800/400'
        }
      },
      { 
        name: 'The Union', 
        mastery: 50,
        upscRelevance: 'Very High',
        upscTrend: 'Focus on the structure and functioning of the Union Government.',
        details: {
          overview: 'Study of the Union Government, Parliament, and Judiciary under Part V of the Constitution.',
          keyConcepts: ['Union Executive', 'Parliament', 'Union Judiciary'],
          subTopics: [
            { name: 'Part V: The Union - Government', articles: 'Articles 52-78', description: 'Covers the President, Vice-President, Council of Ministers, and Attorney General.' },
            { name: 'Part V: The Union - Parliament', articles: 'Articles 79-122', description: 'Covers the composition, powers, and functions of the Parliament.' },
            { name: 'Part V: The Union - Judiciary', articles: 'Articles 124-147', description: 'Covers the organization, jurisdiction, and powers of the Supreme Court.' }
          ],
          resources: ['Laxmikanth', 'Constitution of India'],
          visuals: 'https://picsum.photos/seed/the-union/800/400'
        }
      },
      { 
        name: 'Executive', 
        mastery: 60,
        upscRelevance: 'High',
        upscTrend: 'Focus on the powers and functions of the President, PM, and Council of Ministers.',
        details: {
          overview: 'Study of the executive branch of the government.',
          keyConcepts: ['President', 'Prime Minister', 'Council of Ministers', 'Attorney General'],
          subTopics: [
            { name: 'Presidential Office', articles: '1950 – Present', description: 'Evolution of the office of the President and its constitutional powers.' },
            { name: 'Prime Ministerial Role', articles: '1950 – Present', description: 'Transformation of the Prime Minister\'s role in the Indian executive.' }
          ],
          resources: ['Laxmikanth', 'NCERT Class 11'],
          visuals: 'https://picsum.photos/seed/executive/800/400'
        }
      },
      { 
        name: 'Legislature', 
        mastery: 75,
        upscRelevance: 'High',
        upscTrend: 'Focus on parliamentary procedures and legislative processes.',
        details: {
          overview: 'Study of the legislative branch of the government.',
          keyConcepts: ['Parliament', 'Legislative Procedure', 'Parliamentary Committees', 'Anti-Defection Law'],
          resources: ['Laxmikanth', 'NCERT Class 11'],
          visuals: 'https://picsum.photos/seed/legislature/800/400'
        }
      },
      { 
        name: 'Judiciary', 
        mastery: 85,
        upscRelevance: 'Very High',
        upscTrend: 'Focus on judicial activism, judicial review, and the Supreme Court.',
        details: {
          overview: 'Study of the judicial system in India.',
          keyConcepts: ['Supreme Court', 'High Courts', 'Judicial Review', 'Judicial Activism'],
          resources: ['Laxmikanth', 'NCERT Class 11'],
          visuals: 'https://picsum.photos/seed/judiciary/800/400'
        }
      },
      { 
        name: 'Local Govt', 
        mastery: 30,
        upscRelevance: 'Medium',
        upscTrend: 'Focus on local self-governance and its challenges.',
        details: {
          overview: 'Study of local self-governance in India.',
          keyConcepts: ['Local Self-Governance', 'Challenges', 'Devolution of Powers'],
          resources: ['Laxmikanth', 'NCERT Class 11'],
          visuals: 'https://picsum.photos/seed/local-govt/800/400'
        }
      },
      { 
        name: 'Elections', 
        mastery: 95,
        upscRelevance: 'Very High',
        upscTrend: 'Focus on electoral reforms, Election Commission, and voting process.',
        details: {
          overview: 'Study of the electoral system in India.',
          keyConcepts: ['Election Commission', 'Electoral Reforms', 'Voting Process', 'Model Code of Conduct'],
          resources: ['Laxmikanth', 'NCERT Class 11'],
          visuals: 'https://picsum.photos/seed/elections/800/400'
        }
      },
      { 
        name: 'Panchayati Raj', 
        mastery: 55,
        details: {
          overview: 'Study of the 73rd Constitutional Amendment Act, local self-governance, and the role of Gram Sabhas.',
          keyConcepts: ['73rd Amendment Act', 'Gram Sabha', 'Three-tier Structure', 'Panchayat Finance'],
          resources: ['Laxmikanth', 'NCERT Class 11', 'Government Schemes'],
          visuals: 'https://picsum.photos/seed/panchayati-raj/800/400'
        }
      },
      { 
        name: 'Urban Local Government', 
        mastery: 45,
        details: {
          overview: 'Study of the 74th Constitutional Amendment Act, Municipal Corporations, and Municipalities.',
          keyConcepts: ['74th Amendment Act', 'Municipal Corporations', 'Municipal Councils', 'Urban Governance'],
          resources: ['Laxmikanth', 'NCERT Class 11'],
          visuals: 'https://picsum.photos/seed/urban-local/800/400'
        }
      },
      { 
        name: 'Tribunals', 
        mastery: 40,
        details: {
          overview: 'Study of quasi-judicial bodies established under Articles 323A and 323B for speedy justice.',
          keyConcepts: ['Article 323A', 'Article 323B', 'Administrative Tribunals', 'Central Administrative Tribunal'],
          resources: ['Laxmikanth', 'Constitution of India'],
          visuals: 'https://picsum.photos/seed/tribunals/800/400'
        }
      },
      { 
        name: 'Co-operative Societies', 
        mastery: 50,
        details: {
          overview: 'Study of the 97th Constitutional Amendment Act and the constitutional status of co-operatives.',
          keyConcepts: ['97th Amendment Act', 'Right to form Co-operatives', 'Co-operative Principles', 'State Legislation'],
          resources: ['Laxmikanth', 'NCERT Class 11'],
          visuals: 'https://picsum.photos/seed/co-ops/800/400'
        }
      },
      { 
        name: 'Right to Information', 
        mastery: 60,
        details: {
          overview: 'Study of the RTI Act, 2005, transparency in governance, and the role of Information Commissions.',
          keyConcepts: ['RTI Act 2005', 'Public Information Officer', 'Information Commissions', 'Transparency & Accountability'],
          resources: ['Laxmikanth', 'RTI Act Bare Act'],
          visuals: 'https://picsum.photos/seed/rti/800/400'
        }
      }
    ] 
  },
  { 
    subject: 'Economy', 
    topics: [
      { 
        name: 'Macroeconomics', 
        mastery: 55,
        upscRelevance: 'High',
        upscTrend: 'Focus on GDP, inflation, and national income concepts.',
        details: {
          overview: 'Study of the economy as a whole, including national income, inflation, and unemployment.',
          keyConcepts: ['GDP/GNP', 'Inflation', 'National Income Accounting', 'Monetary Policy'],
          subTopics: [
            { name: 'National Income Accounting', articles: 'Post-1947', description: 'Evolution of GDP and national income measurement in India.' },
            { name: 'Inflation Trends', articles: 'Historical Context', description: 'Analysis of inflation patterns and management in the Indian economy.' }
          ],
          resources: ['NCERT Class 12 Macro', 'Economic Survey'],
          visuals: 'https://picsum.photos/seed/macro/800/400'
        }
      },
      { 
        name: 'Microeconomics', 
        mastery: 65,
        upscRelevance: 'Medium',
        upscTrend: 'Basic concepts relevant for understanding demand-supply dynamics.',
        details: {
          overview: 'Study of individual economic units, demand, supply, and market structures.',
          keyConcepts: ['Demand & Supply', 'Elasticity', 'Market Structures', 'Consumer Behavior'],
          resources: ['NCERT Class 11 Micro'],
          visuals: 'https://picsum.photos/seed/micro/800/400'
        }
      },
      { 
        name: 'Indian Economy', 
        mastery: 75,
        upscRelevance: 'Very High',
        upscTrend: 'Focus on structural changes, growth, and development challenges.',
        details: {
          overview: 'Overview of the Indian economy, its growth trajectory, and developmental issues.',
          keyConcepts: ['Economic Growth vs Development', 'Poverty & Inequality', 'Employment', 'Infrastructure'],
          resources: ['Economic Survey', 'Budget Documents', 'NCERT Class 11'],
          visuals: 'https://picsum.photos/seed/indian-economy/800/400'
        }
      },
      { 
        name: 'Banking', 
        mastery: 85,
        upscRelevance: 'Very High',
        upscTrend: 'Focus on RBI policies, banking reforms, and digital banking.',
        details: {
          overview: 'Study of the banking system, RBI functions, and financial inclusion.',
          keyConcepts: ['RBI Functions', 'Monetary Policy Tools', 'NPAs', 'Digital Banking'],
          subTopics: [
            { name: 'RBI Evolution', articles: '1935 – Present', description: 'Establishment and evolution of the Reserve Bank of India as the central bank.' },
            { name: 'Banking Reforms', articles: '1991 – Present', description: 'Major structural reforms in the banking sector, including nationalization and liberalization.' }
          ],
          resources: ['RBI Website', 'Economic Survey', 'Laxmikanth Economy'],
          visuals: 'https://picsum.photos/seed/banking/800/400'
        }
      },
      { 
        name: 'Fiscal Policy', 
        mastery: 95,
        upscRelevance: 'Very High',
        upscTrend: 'Focus on government budget, taxation, and debt management.',
        details: {
          overview: 'Study of government revenue and expenditure, and its impact on the economy.',
          keyConcepts: ['Union Budget', 'Taxation', 'Fiscal Deficit', 'Public Debt'],
          resources: ['Budget Documents', 'Economic Survey'],
          visuals: 'https://picsum.photos/seed/fiscal/800/400'
        }
      },
      { 
        name: 'Industry', 
        mastery: 45,
        upscRelevance: 'Medium',
        upscTrend: 'Focus on industrial policies, MSMEs, and Make in India.',
        details: {
          overview: 'Study of the industrial sector, policies, and challenges.',
          keyConcepts: ['Industrial Policy', 'MSMEs', 'Make in India', 'Industrial Corridors'],
          resources: ['Economic Survey', 'Government Reports'],
          visuals: 'https://picsum.photos/seed/industry/800/400'
        }
      },
      { 
        name: 'Agriculture', 
        mastery: 35,
        upscRelevance: 'Very High',
        upscTrend: 'Focus on food security, MSP, and agricultural reforms.',
        details: {
          overview: 'Study of the agricultural sector, its importance, and challenges.',
          keyConcepts: ['MSP', 'Food Security', 'Agricultural Reforms', 'Irrigation'],
          resources: ['Economic Survey', 'NCERT Class 11'],
          visuals: 'https://picsum.photos/seed/agriculture/800/400'
        }
      },
      { 
        name: 'Trade', 
        mastery: 25,
        upscRelevance: 'High',
        upscTrend: 'Focus on Balance of Payments, FDI, and trade agreements.',
        details: {
          overview: 'Study of international trade, balance of payments, and foreign investment.',
          keyConcepts: ['Balance of Payments', 'FDI', 'Trade Agreements', 'Exchange Rates'],
          resources: ['Economic Survey', 'Current Affairs'],
          visuals: 'https://picsum.photos/seed/trade/800/400'
        }
      }
    ] 
  },
  { 
    subject: 'Environment', 
    topics: [
      { 
        name: 'Ecology', 
        mastery: 70,
        upscRelevance: 'High',
        upscTrend: 'Focus on ecosystem services and interactions.',
        details: {
          overview: 'Study of interactions between organisms and their environment.',
          keyConcepts: ['Ecosystems', 'Food Chains', 'Biomes'],
          resources: ['Shankar IAS', 'NCERT'],
          visuals: 'https://picsum.photos/seed/ecology/800/400'
        }
      },
      { 
        name: 'Biodiversity', 
        mastery: 80,
        upscRelevance: 'Very High',
        upscTrend: 'Focus on biodiversity hotspots, endangered species, and conservation.',
        details: {
          overview: 'Study of variety of life on Earth and conservation efforts.',
          keyConcepts: ['Biodiversity Hotspots', 'Endangered Species', 'Conservation'],
          subTopics: [
            { name: 'Convention on Biological Diversity (CBD)', articles: '1992', description: 'International treaty for the conservation of biodiversity, sustainable use of its components.' },
            { name: 'Aichi Biodiversity Targets', articles: '2010 – 2020', description: 'A set of 20 ambitious targets to reduce the loss of biodiversity.' }
          ],
          resources: ['Shankar IAS', 'NCERT'],
          visuals: 'https://picsum.photos/seed/biodiversity/800/400'
        }
      },
      { 
        name: 'Climate Change', 
        mastery: 90,
        upscRelevance: 'Very High',
        upscTrend: 'Focus on global warming, its causes, impacts, and mitigation.',
        details: {
          overview: 'Study of global warming, its causes, and impacts.',
          keyConcepts: ['Greenhouse Gases', 'Global Warming', 'Mitigation'],
          subTopics: [
            { name: 'Kyoto Protocol', articles: '1997', description: 'International treaty extending the 1992 UNFCCC that commits state parties to reduce greenhouse gas emissions.' },
            { name: 'Paris Agreement', articles: '2015', description: 'Legally binding international treaty on climate change, adopted by 196 parties.' }
          ],
          resources: ['Shankar IAS', 'Current Affairs'],
          visuals: 'https://picsum.photos/seed/climate-change/800/400'
        }
      },
      { 
        name: 'Pollution', 
        mastery: 60,
        upscRelevance: 'High',
        upscTrend: 'Focus on air, water, and waste management.',
        details: {
          overview: 'Study of different types of pollution and their impacts.',
          keyConcepts: ['Air Pollution', 'Water Pollution', 'Waste Management'],
          resources: ['Shankar IAS', 'NCERT'],
          visuals: 'https://picsum.photos/seed/pollution/800/400'
        }
      },
      { 
        name: 'Conservation', 
        mastery: 50,
        upscRelevance: 'High',
        upscTrend: 'Focus on protected areas and conservation strategies.',
        details: {
          overview: 'Study of conservation strategies and protected areas.',
          keyConcepts: ['National Parks', 'Wildlife Sanctuaries', 'Biosphere Reserves'],
          resources: ['Shankar IAS', 'Current Affairs'],
          visuals: 'https://picsum.photos/seed/conservation/800/400'
        }
      },
      { 
        name: 'Policies', 
        mastery: 40,
        upscRelevance: 'High',
        upscTrend: 'Focus on environmental laws and policies.',
        details: {
          overview: 'Study of environmental policies, laws, and conventions.',
          keyConcepts: ['Environmental Laws', 'International Conventions'],
          resources: ['Shankar IAS', 'Current Affairs'],
          visuals: 'https://picsum.photos/seed/policies/800/400'
        }
      },
      { 
        name: 'Disaster Mgmt', 
        mastery: 30,
        upscRelevance: 'Medium',
        upscTrend: 'Focus on disaster preparedness, response, and mitigation.',
        details: {
          overview: 'Study of disaster preparedness, response, and mitigation.',
          keyConcepts: ['Disaster Types', 'Management Cycle', 'NDMA'],
          resources: ['NCERT', 'Current Affairs'],
          visuals: 'https://picsum.photos/seed/disaster-mgmt/800/400'
        }
      },
      { 
        name: 'International', 
        mastery: 20,
        upscRelevance: 'High',
        upscTrend: 'Focus on international environmental agreements.',
        details: {
          overview: 'Study of international environmental agreements and organizations.',
          keyConcepts: ['UNFCCC', 'CBD', 'Paris Agreement'],
          resources: ['Shankar IAS', 'Current Affairs'],
          visuals: 'https://picsum.photos/seed/international-env/800/400'
        }
      }
    ] 
  },
  { 
    subject: 'Science & Tech', 
    topics: [
      { 
        name: 'Physics', 
        mastery: 10,
        upscRelevance: 'Low',
        upscTrend: 'Focus on basic principles and their applications.',
        details: {
          overview: 'Basic physics concepts relevant for UPSC.',
          keyConcepts: ['Mechanics', 'Optics', 'Electricity'],
          resources: ['NCERT Class 6-10'],
          visuals: 'https://picsum.photos/seed/physics/800/400'
        }
      },
      { 
        name: 'Chemistry', 
        mastery: 20,
        upscRelevance: 'Low',
        upscTrend: 'Focus on basic principles and their applications.',
        details: {
          overview: 'Basic chemistry concepts relevant for UPSC.',
          keyConcepts: ['Atomic Structure', 'Chemical Reactions', 'Periodic Table'],
          resources: ['NCERT Class 6-10'],
          visuals: 'https://picsum.photos/seed/chemistry/800/400'
        }
      },
      { 
        name: 'Biology', 
        mastery: 30,
        upscRelevance: 'Medium',
        upscTrend: 'Focus on basic principles and their applications.',
        details: {
          overview: 'Basic biology concepts relevant for UPSC.',
          keyConcepts: ['Cell Biology', 'Genetics', 'Human Physiology'],
          resources: ['NCERT Class 6-10'],
          visuals: 'https://picsum.photos/seed/biology/800/400'
        }
      },
      { 
        name: 'Space Tech', 
        mastery: 40,
        upscRelevance: 'High',
        upscTrend: 'Focus on ISRO missions, launch vehicles, and satellite types.',
        details: {
          overview: 'Study of space exploration, satellites, and missions.',
          keyConcepts: ['ISRO Missions', 'Launch Vehicles', 'Satellite Types'],
          subTopics: [
            { name: 'Aryabhata Launch', articles: '1975', description: 'India\'s first satellite, marking the beginning of the Indian space program.' },
            { name: 'Chandrayaan-3', articles: '2023', description: 'Successful mission to the lunar south pole, making India the fourth country to land on the Moon.' }
          ],
          resources: ['Current Affairs', 'ISRO Website'],
          visuals: 'https://picsum.photos/seed/space-tech/800/400'
        }
      },
      { 
        name: 'IT & Telecom', 
        mastery: 50,
        upscRelevance: 'High',
        upscTrend: 'Focus on 5G, AI, Internet of Things, and Blockchain.',
        details: {
          overview: 'Study of information technology, internet, and communication networks.',
          keyConcepts: ['5G', 'AI', 'Internet of Things', 'Blockchain'],
          subTopics: [
            { name: 'Introduction of 4G', articles: '2012', description: 'Revolutionized mobile data speeds in India, enabling the digital economy.' },
            { name: 'Launch of 5G', articles: '2022', description: 'Introduction of high-speed, low-latency connectivity for advanced digital services.' }
          ],
          resources: ['Current Affairs', 'PIB'],
          visuals: 'https://picsum.photos/seed/it-telecom/800/400'
        }
      },
      { 
        name: 'Biotech', 
        mastery: 60,
        upscRelevance: 'High',
        upscTrend: 'Focus on CRISPR, GMOs, and vaccines.',
        details: {
          overview: 'Study of biotechnology, genetic engineering, and applications.',
          keyConcepts: ['CRISPR', 'GMOs', 'Vaccines'],
          resources: ['Current Affairs', 'PIB'],
          visuals: 'https://picsum.photos/seed/biotech/800/400'
        }
      },
      { 
        name: 'Defence', 
        mastery: 70,
        upscRelevance: 'High',
        upscTrend: 'Focus on missile systems and defence indigenization.',
        details: {
          overview: 'Study of defence technology, missiles, and military equipment.',
          keyConcepts: ['Missile Systems', 'Defence Indigenization'],
          resources: ['Current Affairs', 'PIB'],
          visuals: 'https://picsum.photos/seed/defence/800/400'
        }
      },
      { 
        name: 'Nanotech', 
        mastery: 80,
        upscRelevance: 'Medium',
        upscTrend: 'Focus on nanomaterials and their applications.',
        details: {
          overview: 'Study of nanotechnology and its applications.',
          keyConcepts: ['Nanomaterials', 'Applications'],
          resources: ['Current Affairs'],
          visuals: 'https://picsum.photos/seed/nanotech/800/400'
        }
      },
      { 
        name: 'Artificial Intelligence', 
        mastery: 25,
        upscRelevance: 'High',
        upscTrend: 'Focus on AI applications and ethics.',
        details: {
          overview: 'Study of artificial intelligence and its applications.',
          keyConcepts: ['AI', 'Machine Learning', 'Ethics'],
          resources: ['Current Affairs'],
          visuals: 'https://picsum.photos/seed/ai/800/400'
        }
      },
      { 
        name: 'Robotics', 
        mastery: 35,
        upscRelevance: 'Medium',
        upscTrend: 'Focus on robotics applications.',
        details: {
          overview: 'Study of robotics and its applications.',
          keyConcepts: ['Robotics', 'Automation'],
          resources: ['Current Affairs'],
          visuals: 'https://picsum.photos/seed/robotics/800/400'
        }
      },
      { 
        name: 'Cyber Security', 
        mastery: 45,
        upscRelevance: 'High',
        upscTrend: 'Focus on cyber threats and security measures.',
        details: {
          overview: 'Study of cyber security and threats.',
          keyConcepts: ['Cyber Threats', 'Security Measures'],
          resources: ['Current Affairs'],
          visuals: 'https://picsum.photos/seed/cyber-security/800/400'
        }
      },
      { 
        name: 'Intellectual Property Rights', 
        mastery: 55,
        upscRelevance: 'Medium',
        upscTrend: 'Focus on patents, copyrights, and trademarks.',
        details: {
          overview: 'Study of intellectual property rights and patents.',
          keyConcepts: ['Patents', 'Copyrights', 'Trademarks'],
          resources: ['Current Affairs'],
          visuals: 'https://picsum.photos/seed/ipr/800/400'
        }
      },
      { 
        name: 'Energy Technologies', 
        mastery: 65,
        upscRelevance: 'High',
        upscTrend: 'Focus on renewable energy and energy technologies.',
        details: {
          overview: 'Study of energy technologies and renewable energy.',
          keyConcepts: ['Solar Energy', 'Wind Energy', 'Nuclear Energy'],
          resources: ['Current Affairs'],
          visuals: 'https://picsum.photos/seed/energy-tech/800/400'
        }
      }
    ] 
  },
  {
    subject: 'Geography Optional',
    topics: [
      { name: 'Physical Geography', mastery: 0, details: { overview: '...', keyConcepts: ['...'], resources: ['...'], visuals: 'https://picsum.photos/seed/geo-opt-physical/800/400' } },
      { name: 'Economic Geography', mastery: 0, details: { overview: '...', keyConcepts: ['...'], resources: ['...'], visuals: 'https://picsum.photos/seed/geo-opt-economic/800/400' } },
      { name: 'Human Geography', mastery: 0, details: { overview: '...', keyConcepts: ['...'], resources: ['...'], visuals: 'https://picsum.photos/seed/geo-opt-human/800/400' } },
      { name: 'Environmental Geography', mastery: 0, details: { overview: '...', keyConcepts: ['...'], resources: ['...'], visuals: 'https://picsum.photos/seed/geo-opt-env/800/400' } },
      { name: 'Regional Planning', mastery: 0, details: { overview: '...', keyConcepts: ['...'], resources: ['...'], visuals: 'https://picsum.photos/seed/geo-opt-regional/800/400' } },
    ]
  },
  {
    subject: 'Public Administration Optional',
    topics: [
      { name: 'Introduction to Public Administration', mastery: 0, details: { overview: '...', keyConcepts: ['...'], resources: ['...'], visuals: 'https://picsum.photos/seed/pub-opt-intro/800/400' } },
      { name: 'Administrative Thought', mastery: 0, details: { overview: '...', keyConcepts: ['...'], resources: ['...'], visuals: 'https://picsum.photos/seed/pub-opt-thought/800/400' } },
      { name: 'Administrative Behavior', mastery: 0, details: { overview: '...', keyConcepts: ['...'], resources: ['...'], visuals: 'https://picsum.photos/seed/pub-opt-behavior/800/400' } },
      { name: 'Organizations', mastery: 0, details: { overview: '...', keyConcepts: ['...'], resources: ['...'], visuals: 'https://picsum.photos/seed/pub-opt-org/800/400' } },
      { name: 'Accountability and Control', mastery: 0, details: { overview: '...', keyConcepts: ['...'], resources: ['...'], visuals: 'https://picsum.photos/seed/pub-opt-account/800/400' } },
      { name: 'Administrative Law', mastery: 0, details: { overview: '...', keyConcepts: ['...'], resources: ['...'], visuals: 'https://picsum.photos/seed/pub-opt-law/800/400' } },
      { name: 'Comparative Public Administration', mastery: 0, details: { overview: '...', keyConcepts: ['...'], resources: ['...'], visuals: 'https://picsum.photos/seed/pub-opt-comp/800/400' } },
      { name: 'Development Dynamics', mastery: 0, details: { overview: '...', keyConcepts: ['...'], resources: ['...'], visuals: 'https://picsum.photos/seed/pub-opt-dev/800/400' } },
      { name: 'Personnel Administration', mastery: 0, details: { overview: '...', keyConcepts: ['...'], resources: ['...'], visuals: 'https://picsum.photos/seed/pub-opt-personnel/800/400' } },
      { name: 'Public Policy', mastery: 0, details: { overview: '...', keyConcepts: ['...'], resources: ['...'], visuals: 'https://picsum.photos/seed/pub-opt-policy/800/400' } },
      { name: 'Financial Administration', mastery: 0, details: { overview: '...', keyConcepts: ['...'], resources: ['...'], visuals: 'https://picsum.photos/seed/pub-opt-finance/800/400' } },
    ]
  },
  {
    subject: 'History Optional',
    topics: [
      { name: 'Ancient India', mastery: 0, details: { overview: '...', keyConcepts: ['...'], resources: ['...'], visuals: 'https://picsum.photos/seed/hist-opt-ancient/800/400' } },
      { name: 'Medieval India', mastery: 0, details: { overview: '...', keyConcepts: ['...'], resources: ['...'], visuals: 'https://picsum.photos/seed/hist-opt-medieval/800/400' } },
      { name: 'Modern India', mastery: 0, details: { overview: '...', keyConcepts: ['...'], resources: ['...'], visuals: 'https://picsum.photos/seed/hist-opt-modern/800/400' } },
      { name: 'World History', mastery: 0, details: { overview: '...', keyConcepts: ['...'], resources: ['...'], visuals: 'https://picsum.photos/seed/hist-opt-world/800/400' } },
    ]
  }
];

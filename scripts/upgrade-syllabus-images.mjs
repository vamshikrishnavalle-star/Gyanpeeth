import fs from 'fs';
import path from 'path';

const DIR = path.resolve('public/images/syllabus');

// High-clarity, visually iconic Wikipedia article titles mapped to each low-res syllabus image slot
const TARGETS = [
  ['ancient-india-heritage.jpg', 'Sanchi', 'Sanchi Stupa'],
  ['indus-valley-civilization.jpg', 'Dholavira', 'Mohenjo-daro'],
  ['medieval-india-forts.jpg', 'Qutb Minar', 'Red Fort'],
  ['mughal-architecture-india.jpg', 'Taj Mahal', 'Humayun\'s Tomb'],
  ['modern-india-freedom.jpg', 'Salt March', 'Quit India Movement'],
  ['indian-temple-art.jpg', 'Brihadisvara Temple, Thanjavur', 'Konark Sun Temple'],
  ['world-history-archive.jpg', 'United Nations General Assembly', 'Industrial Revolution'],
  ['post-independence-india.jpg', 'Bhakra Dam', 'Sardar Vallabhbhai Patel'],
  ['india-rivers-himalaya.jpg', 'Ganges', 'Varanasi'],
  ['himalaya-mountains-geo.jpg', 'Himalayas', 'Kangchenjunga'],
  ['monsoon-clouds-india.jpg', 'Monsoon of South Asia', 'Western Ghats'],
  ['western-ghats-forest.jpg', 'Western Ghats', 'Nilgiri Mountains'],
  ['ocean-currents-earth.png', 'Thermohaline circulation', 'Ocean current'],
  ['indian-parliament-polity.jpg', 'Constitution of India', 'Parliament House, New Delhi'],
  ['parliament-house-delhi.jpg', 'Parliament House, New Delhi', 'New Parliament House, New Delhi'],
  ['federal-india-court.jpg', 'Rashtrapati Bhavan', 'Supreme Court of India'],
  ['election-commission-india.jpg', 'Election Commission of India', 'Indian general election'],
  ['indian-economy-growth.jpg', 'Mumbai', 'Bandra-Worli Sea Link'],
  ['union-budget-economy.jpg', 'North Block', 'Parliament of India'],
  ['india-agriculture-fields.jpg', 'Agriculture in India', 'Green Revolution in India'],
  ['india-ports-trade.jpg', 'Jawaharlal Nehru Port Trust', 'Container ship'],
  ['mangrove-ecosystem.jpg', 'Sundarbans', 'Mangrove'],
  ['indian-tiger-wildlife.jpg', 'Bengal tiger', 'Jim Corbett National Park'],
  ['solar-renewable-india.jpg', 'Bhadla Solar Park', 'Pavagada Solar Park'],
  ['disaster-resilience-india.png', 'National Disaster Response Force', 'Cyclone Amphan'],
  ['isro-space-rocket.webp', 'LVM3', 'PSLV'],
  ['biotech-dna-lab.png', 'DNA', 'CRISPR'],
  ['quantum-ai-chip.jpg', 'Quantum computing', 'Wafer (electronics)'],
  ['clean-energy-nuclear.jpg', 'Kudankulam Nuclear Power Plant', 'Tarapur Atomic Power Station'],
  ['indian-society-diversity.jpg', 'India Gate', 'Holi'],
  ['global-diplomacy-summit.jpg', '2023 G20 New Delhi summit', 'United Nations'],
  ['cybersecurity-network-shield.jpg', 'Server room', 'Data center'],
  ['ethics-balance-justice.jpg', 'Ashoka Pillar', 'Lion Capital of Ashoka'],
  ['essay-logic-writing.jpg', 'Library', 'Fountain pen'],
  ['geography-optional-atlas.jpg', 'Physical map', 'Topographic map'],
  ['public-admin-optional.png', 'Secretariat Building, New Delhi', 'Rashtrapati Bhavan'],
  ['history-optional-scrolls.jpg', 'Ajanta Caves', 'Ellora Caves'],
];

const UA = 'GyanpeethUPSCEdu/1.0 (https://gyanpeeth-two.vercel.app; educational-app)';

async function fetchWikiThumb(title) {
  const apiUrl = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(title)}&prop=pageimages&piprop=thumbnail|original&pithumbsize=1280&format=json&origin=*`;
  const res = await fetch(apiUrl, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(10000) });
  if (!res.ok) return null;
  const json = await res.json();
  const pages = Object.values(json?.query?.pages || {});
  const page = pages[0];
  if (!page) return null;

  // Prefer 1280px thumbnail (fast & crisp), fallback to original if <= 3 MB
  const thumb = page.thumbnail;
  const orig = page.original;
  if (thumb && thumb.width >= 800 && thumb.source) {
    return { url: thumb.source, width: thumb.width, height: thumb.height };
  }
  if (orig && orig.width >= 800 && orig.source) {
    return { url: orig.source, width: orig.width, height: orig.height };
  }
  return null;
}

async function downloadFile(url, dest) {
  const res = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(15000) });
  if (!res.ok) return false;
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 30000) return false; // skip tiny/broken images
  fs.writeFileSync(dest, buf);
  return buf.length;
}

async function run() {
  let updated = 0;
  for (const [filename, primary, fallback] of TARGETS) {
    const dest = path.join(DIR, filename);
    let candidate = await fetchWikiThumb(primary);
    if (!candidate && fallback) {
      candidate = await fetchWikiThumb(fallback);
    }
    if (!candidate) {
      console.log(`SKIP (no HD found): ${filename}`);
      continue;
    }
    const bytes = await downloadFile(candidate.url, dest);
    if (bytes) {
      console.log(`OK ${filename} -> ${candidate.width}x${candidate.height} (${Math.round(bytes / 1024)} KB)`);
      updated++;
    } else {
      console.log(`FAIL download: ${filename} (${candidate.url})`);
    }
    // Gentle delay for Wikimedia rate limits
    await new Promise((r) => setTimeout(r, 250));
  }
  console.log(`\nDone! Upgraded ${updated}/${TARGETS.length} images to crisp HD.`);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});

// Traditional Musical Instruments Guide — Instrument Data
// Each instrument includes core metadata plus audio sample placeholder URLs
// (replace audio URLs with real, licensed samples as they become available).

const INSTRUMENTS = [
  {
    id: "djembe",
    name: "Djembe",
    region: "West Africa",
    countries: ["Mali", "Guinea", "Senegal", "Ivory Coast"],
    category: "Percussion",
    family: "Membranophone",
    description:
      "A goblet-shaped drum covered with skin, traditionally carved from a single piece of hardwood. The djembe is known for its wide range of tones — from deep bass to sharp slap — and is central to Mandingue musical traditions and community gatherings.",
    history:
      "The djembe is associated with the Mandinka people and dates back to the Mali Empire (13th century). Its name is often said to come from the Bamana phrase 'anke djé, anke bé' ('everyone gather together in peace'), reflecting its role in bringing communities together.",
    howPlayed: "Played with bare hands using three main strokes: bass (center of the drum), tone (near the edge), and slap (sharp edge strike). Rhythms are often taught orally and accompany dance, storytelling, and ceremonies.",
    culturalSignificance:
      "Used in weddings, funerals, initiations, and agricultural celebrations. The djembe remains a powerful symbol of West African cultural identity and social cohesion.",
    audioSample: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    imageEmoji: "🥁",
    colors: ["#7c3aed", "#0ea5e9"],
  },
  {
    id: "kora",
    name: "Kora",
    region: "West Africa",
    countries: ["Gambia", "Senegal", "Mali", "Guinea-Bissau"],
    category: "String",
    family: "Harp-lute",
    description:
      "A 21-string harp-lute with a large calabash gourd resonator covered in cowhide. The kora produces a delicate, harp-like sound and is played by griots — hereditary storytellers and historians.",
    history:
      "The kora is traditionally linked to the Mandinka people and dates back several centuries. Griots (jalis) use the kora to accompany epic histories, genealogies, and praise songs passed down through generations.",
    howPlayed: "Plucked with the thumb and index finger of both hands while seated. The player can simultaneously perform melody, harmony, and rhythm, creating a rich, polyphonic texture.",
    culturalSignificance:
      "The kora is a vessel of oral history. Griots are custodians of collective memory, and the instrument is central to preserving Mandingue heritage.",
    audioSample: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    imageEmoji: "🪕",
    colors: ["#0ea5e9", "#10b981"],
  },
  {
    id: "mbira",
    name: "Mbira (Thumb Piano)",
    region: "Southern Africa",
    countries: ["Zimbabwe", "Mozambique"],
    category: "Percussion",
    family: "Lamellophone",
    description:
      "A wooden board with attached metal tines of varying lengths, often placed inside a gourd resonator for amplification. The mbira produces bright, interlocking melodic patterns.",
    history:
      "The mbira has been played by the Shona people of Zimbabwe for over a thousand years. Different tunings and key layouts exist for ceremonial and recreational contexts.",
    howPlayed: "Held in both hands and plucked with the thumbs and right index finger. Players often create cyclical, repeating patterns that interweave with vocals and other instruments.",
    culturalSignificance:
      "Traditionally used in bira ceremonies to call upon ancestral spirits, the mbira is deeply spiritual and remains central to Shona cultural and religious life.",
    audioSample: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    imageEmoji: "🎹",
    colors: ["#10b981", "#f59e0b"],
  },
  {
    id: "talking-drum",
    name: "Talking Drum",
    region: "West Africa",
    countries: ["Nigeria", "Ghana", "Benin", "Togo"],
    category: "Percussion",
    family: "Hourglass Drum",
    description:
      "An hourglass-shaped drum with drumheads at both ends connected by leather tension cords. By squeezing the cords under the arm, the player changes the pitch to mimic the tones of human speech.",
    history:
      "Used for centuries by the Yoruba, Hausa, and other West African peoples as a communication instrument, the talking drum could 'speak' across villages, announcing news, warnings, and celebrations.",
    howPlayed: "Tucked under one arm and struck with a curved beater while the other hand squeezes the tension cords to modulate pitch in real time.",
    culturalSignificance:
      "A language in sound. Talking drums convey proverbs, praise names, and historical narratives in tonal languages, linking music directly to speech.",
    audioSample: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    imageEmoji: "🥁",
    colors: ["#f59e0b", "#ef4444"],
  },
  {
    id: "sitar",
    name: "Sitar",
    region: "South Asia",
    countries: ["India", "Pakistan", "Bangladesh"],
    category: "String",
    family: "Lute",
    description:
      "A long-necked plucked string instrument with sympathetic strings that resonate beneath the main playing strings. The sitar is known for its bright, shimmering timbre and intricate melodic ornamentation.",
    history:
      "Developed in medieval India and refined during the Mughal era, the sitar became a cornerstone of Hindustani classical music. It gained global recognition in the 20th century through artists such as Ravi Shankar.",
    howPlayed: "Played while seated, with the main strings plucked using a mizrab (plectrum) worn on the right index finger, while the left hand bends and slides along the frets.",
    culturalSignificance:
      "Central to Indian classical ragas and spiritual practice, the sitar represents the depth and discipline of South Asian musical tradition.",
    audioSample: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
    imageEmoji: "🎸",
    colors: ["#7c3aed", "#f59e0b"],
    state: "Uttar Pradesh",
  },
  {
    id: "erhu",
    name: "Erhu",
    region: "East Asia",
    countries: ["China"],
    category: "String",
    family: "Bowed Lute",
    description:
      "A two-stringed bowed instrument with a small hexagonal or circular resonator covered in snakeskin. The erhu has a haunting, voice-like quality capable of great emotional expression.",
    history:
      "Evolving from Central Asian instruments introduced over a thousand years ago, the erhu became prominent in Chinese opera, folk ensembles, and contemporary compositions.",
    howPlayed: "Played vertically on the lap, with the bow passing between the two strings. The left hand presses the strings without touching the fingerboard, allowing slides and vibrato.",
    culturalSignificance:
      "Often called the 'Chinese fiddle,' the erhu is featured in folk music, orchestral works, and film scores, symbolizing both melancholy and resilience.",
    audioSample: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
    imageEmoji: "🎻",
    colors: ["#ef4444", "#7c3aed"],
  },
  {
    id: "shamisen",
    name: "Shamisen",
    region: "East Asia",
    countries: ["Japan"],
    category: "String",
    family: "Lute",
    description:
      "A three-stringed lute with a square, skin-covered body and a long neck. The shamisen produces a percussive, bright sound and is played with a large plectrum called a bachi.",
    history:
      "Introduced to Japan from the Ryukyu Islands in the 16th century, the shamisen became central to kabuki, bunraku puppet theater, and folk music.",
    howPlayed: "Plucked or struck with the bachi while the left hand presses the strings against the neck. The instrument can produce both melodic lines and rhythmic accents.",
    culturalSignificance:
      "A staple of traditional Japanese performing arts, the shamisen accompanies narrative singing and theatrical performances across many regional styles.",
    audioSample: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
    imageEmoji: "🎸",
    colors: ["#1f2937", "#6b7280"],
  },
  {
    id: "gamelan",
    name: "Gamelan",
    region: "Southeast Asia",
    countries: ["Indonesia"],
    category: "Percussion",
    family: "Ensemble / Idiophone",
    description:
      "An ensemble of bronze metallophones, gongs, drums, and bamboo flutes, most famously from Java and Bali. Gamelan music is built on interlocking layers and cyclical structures.",
    history:
      "Gamelan traditions date back over a thousand years in the Indonesian archipelago and are deeply tied to Hindu-Buddhist and Islamic court cultures, as well as village life.",
    howPlayed: "Played by multiple musicians using mallets. Each instrument has a specific role — melody, punctuation, or rhythm — creating a shimmering, collective texture.",
    culturalSignificance:
      "Performed at ceremonies, wayang shadow puppet theater, and community events, gamelan embodies balance, cooperation, and spiritual harmony.",
    audioSample: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
    imageEmoji: "🛎️",
    colors: ["#10b981", "#0ea5e9"],
  },
  {
    id: "duduk",
    name: "Duduk",
    region: "Western Asia (Caucasus)",
    countries: ["Armenia"],
    category: "Wind",
    family: "Double-reed",
    description:
      "A warm, mellow double-reed woodwind made from aged apricot wood. The duduk's breathy, plaintive sound is instantly recognizable and deeply expressive.",
    history:
      "Armenian in origin, the duduk has been played for over 1,500 years. UNESCO recognizes Armenian duduk music as an Intangible Cultural Heritage of Humanity.",
    howPlayed: "Blown through a wide double reed, with circular breathing techniques allowing long, uninterrupted phrases. The fingers cover holes along the body to change pitch.",
    culturalSignificance:
      "Played at weddings, funerals, and national celebrations, the duduk is considered the soulful voice of the Armenian people.",
    audioSample: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
    imageEmoji: "🎷",
    colors: ["#7c3aed", "#0ea5e9"],
  },
  {
    id: "bagpipes",
    name: "Bagpipes (Great Highland)",
    region: "Northern Europe",
    countries: ["Scotland"],
    category: "Wind",
    family: "Aerophone",
    description:
      "A reed instrument fed by a reservoir bag held under the arm. The Great Highland bagpipes produce a loud, piercing tone suited to outdoor and ceremonial performance.",
    history:
      "Bagpipes have existed in various forms across Europe and the Middle East for centuries. The Highland bagpipe became emblematic of Scottish clans, regiments, and national identity.",
    howPlayed: "The player squeezes the bag to maintain airflow while fingering the chanter to play melody. Drones provide a continuous harmonic background.",
    culturalSignificance:
      "Associated with military ceremonies, weddings, funerals, and Highland gatherings, the bagpipes are a powerful symbol of Scottish heritage.",
    audioSample: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3",
    imageEmoji: "🎶",
    colors: ["#1f2937", "#ef4444"],
  },
  {
    id: "balalaika",
    name: "Balalaika",
    region: "Eastern Europe",
    countries: ["Russia"],
    category: "String",
    family: "Lute",
    description:
      "A triangular-bodied, three-stringed lute with a bright, percussive plucked sound. Balalaikas come in several sizes, from the tiny prima to the contrabass.",
    history:
      "Evolving from earlier Russian and Central Asian string instruments, the balalaika was standardized in the 19th century and became a symbol of Russian folk music.",
    howPlayed: "Strummed or plucked with the fingers. The prima balalaika often carries the melody in folk ensembles and orchestras.",
    culturalSignificance:
      "A fixture of Russian folk song, dance, and holiday celebrations, representing rural tradition and national character.",
    audioSample: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    imageEmoji: "🎸",
    colors: ["#ef4444", "#f59e0b"],
  },
  {
    id: "pan-flute",
    name: "Pan Flute (Siku / Antara)",
    region: "Andes (South America)",
    countries: ["Peru", "Bolivia", "Ecuador", "Chile"],
    category: "Wind",
    family: "Aerophone",
    description:
      "A set of graduated bamboo or cane pipes bound together, each producing a single note when blown across the top. The pan flute has an airy, ethereal timbre associated with mountain landscapes.",
    history:
      "Played by Indigenous Andean peoples for millennia, the siku and antara are central to Aymara and Quechua musical traditions and agricultural festivals.",
    howPlayed: "Held horizontally and played by blowing across the open tops of the pipes while moving the instrument side to side to change notes.",
    culturalSignificance:
      "Tied to Andean cosmology and harvest ceremonies, the pan flute connects music to the natural world and community life in the highlands.",
    audioSample: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    imageEmoji: "🎵",
    colors: ["#10b981", "#f59e0b"],
  },
  {
    id: "charango",
    name: "Charango",
    region: "Andes (South America)",
    countries: ["Bolivia", "Peru", "Chile", "Argentina"],
    category: "String",
    family: "Lute",
    description:
      "A small, ten-stringed lute traditionally made from an armadillo shell (modern versions use wood). The charango has a bright, lively voice and is a staple of Andean music.",
    history:
      "Developed in the colonial Andes after the introduction of stringed instruments by Europeans, the charango adapted European forms to local materials and musical sensibilities.",
    howPlayed: "Strummed and plucked like a small guitar, often with rapid rhythmic patterns that drive Andean folk ensembles.",
    culturalSignificance:
      "Found in celebrations, protests, and everyday life across the Andes, the charango is a symbol of cultural resilience and mestizo identity.",
    audioSample: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    imageEmoji: "🎸",
    colors: ["#f59e0b", "#10b981"],
  },
  {
    id: "didgeridoo",
    name: "Didgeridoo",
    region: "Oceania",
    countries: ["Australia"],
    category: "Wind",
    family: "Aerophone",
    description:
      "A long wooden wind instrument traditionally made from eucalyptus branches naturally hollowed out by termites. It produces a deep, resonant drone with rich rhythmic overtones.",
    history:
      "Originating with Aboriginal peoples of northern Australia at least 1,500 years ago, the didgeridoo is among the world's oldest wind instruments and is tied to Dreamtime stories.",
    howPlayed: "Played by vibrating the lips into the mouthpiece while using circular breathing to sustain the drone for extended periods.",
    culturalSignificance:
      "Used in ceremonies, storytelling, and songlines, the didgeridoo connects players to ancestral lands, animals, and spiritual law.",
    audioSample: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    imageEmoji: "🪘",
    colors: ["#6b7280", "#f59e0b"],
  },
  {
    id: "ukulele",
    name: "Ukulele",
    region: "Oceania (Polynesia / Hawaii)",
    countries: ["United States (Hawaii)"],
    category: "String",
    family: "Lute",
    description:
      "A small, four-stringed guitar-like instrument with a cheerful, percussive sound. Though globally popular today, its roots are in Portuguese instruments brought to Hawaii.",
    history:
      "Developed in 19th-century Hawaii from the Portuguese machete and braguinha, the ukulele was embraced by Hawaiian royalty and became a symbol of aloha spirit.",
    howPlayed: "Strummed or fingerpicked. Its re-entrant tuning gives it a distinctive bright, bubbly character.",
    culturalSignificance:
      "A global ambassador of Hawaiian music and hospitality, the ukulele brings people together in song and celebration.",
    audioSample: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
    imageEmoji: "🎸",
    colors: ["#0ea5e9", "#10b981"],
  },
  {
    id: "oud",
    name: "Oud",
    region: "Middle East & North Africa",
    countries: ["Egypt", "Iraq", "Syria", "Morocco", "Turkey"],
    category: "String",
    family: "Lute",
    description:
      "A pear-shaped, fretless lute with eleven or thirteen strings grouped in courses. The oud produces a warm, intimate tone and is the ancestor of the European lute.",
    history:
      "With roots extending back to ancient Mesopotamia and Persia, the oud has been central to Arab, Persian, and Turkish classical music for over a thousand years.",
    howPlayed: "Plucked with a plectrum (risha). The absence of frets allows for the microtonal slides and ornaments essential to maqam-based music.",
    culturalSignificance:
      "Known as the 'sultan of instruments,' the oud is central to Middle Eastern classical, folk, and spiritual musical traditions.",
    audioSample: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
    imageEmoji: "🎸",
    colors: ["#7c3aed", "#ef4444"],
  },
  {
    id: "darbuka",
    name: "Darbuka (Goblet Drum)",
    region: "Middle East & North Africa",
    countries: ["Egypt", "Turkey", "Lebanon", "Morocco"],
    category: "Percussion",
    family: "Membranophone",
    description:
      "A goblet-shaped drum traditionally made of clay, metal, or wood with a skin or synthetic head. The darbuka produces sharp pops and deep resonant tones.",
    history:
      "Found across North Africa, the Middle East, and the Balkans, the darbuka has accompanied dance and celebration for centuries and is a staple of belly dance music.",
    howPlayed: "Held under one arm or between the legs and struck with the hands. Players use dum (bass), tek (sharp accent), and ka (muted slap) strokes.",
    culturalSignificance:
      "The heartbeat of Arabic and Turkish folk and popular music, the darbuka drives celebrations, weddings, and social gatherings.",
    audioSample: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
    imageEmoji: "🥁",
    colors: ["#ef4444", "#f59e0b"],
  },
  {
    id: "ney",
    name: "Ney",
    region: "Middle East",
    countries: ["Turkey", "Iran", "Arab world"],
    category: "Wind",
    family: "End-blown Flute",
    description:
      "A simple end-blown flute traditionally made from reed. The ney has a breathy, soulful tone central to Sufi and classical music.",
    history:
      "One of the oldest instruments still in use, with depictions in Egyptian tombs and a central place in Persian, Turkish, and Arab music for centuries.",
    howPlayed: "Blown at an angle from the edge of the mouthpiece, with fingers covering holes along the body. Breath control and embouchure shape its expressive sound.",
    culturalSignificance:
      "Associated with Sufi mysticism and the poetry of Rumi, the ney's voice is often described as a lament for spiritual reunion.",
    audioSample: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
    imageEmoji: "🎶",
    colors: ["#0ea5e9", "#7c3aed"],
  },
  {
    id: "hurdy-gurdy",
    name: "Hurdy-Gurdy",
    region: "Western Europe",
    countries: ["France", "Hungary", "Spain"],
    category: "Keyboard",
    family: "Bowed / Keyboard",
    description:
      "A string instrument played by turning a crank that rotates a rosined wheel against the strings, producing a continuous drone and melody keys.",
    history:
      "Popular in medieval and Renaissance Europe, the hurdy-gurdy was played by troubadours and later became central to French and Eastern European folk traditions.",
    howPlayed: "The right hand turns the crank while the left hand presses keys on a keyboard to change notes on the melody strings.",
    culturalSignificance:
      "A symbol of medieval minstrelsy and European folk revival, the hurdy-gurdy connects modern players to centuries of street and court music.",
    audioSample: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
    imageEmoji: "🎹",
    colors: ["#1f2937", "#7c3aed"],
  },
  {
    id: "nyckelharpa",
    name: "Nyckelharpa",
    region: "Northern Europe",
    countries: ["Sweden"],
    category: "String",
    family: "Keyed Fiddle",
    description:
      "A traditional Swedish keyed fiddle with resonant strings and keys that act as tangents against the strings. It has a rich, nasal, resonant timbre.",
    history:
      "Depicted in Swedish church carvings from the 14th century, the nyckelharpa was revived in the 20th century and is now a symbol of Swedish folk music.",
    howPlayed: "Played with a bow like a fiddle while the left hand presses keys to change pitch. The sympathetic strings add natural reverb.",
    culturalSignificance:
      "Central to Swedish folk music and polska dance traditions, the nyckelharpa represents Nordic musical craftsmanship.",
    audioSample: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3",
    imageEmoji: "🎻",
    colors: ["#10b981", "#1f2937"],
  },
  {
    id: "accordion",
    name: "Accordion",
    region: "Western Europe",
    countries: ["Germany", "France", "Italy", "Russia"],
    category: "Keyboard",
    family: "Free-reed Keyboard",
    description:
      "A box-shaped free-reed instrument with piano or button keys on the right-hand side and bass buttons on the left. The bellows expand and contract to push air through the reeds, producing a rich, portable sound.",
    history:
      "Invented in early 19th-century Berlin, the accordion quickly spread across Europe and the world, becoming central to folk, polka, tango, and traditional music in countless cultures.",
    howPlayed: "The player presses keys or buttons while expanding and compressing the bellows, controlling both notes and dynamics through bellows pressure.",
    culturalSignificance:
      "A global folk staple, the accordion features in French musette, Italian folk, Russian bayan, Cajun, and many other traditional music styles.",
    audioSample: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    imageEmoji: "🎹",
    colors: ["#ef4444", "#f59e0b"],
  },
  {
    id: "harmonium",
    name: "Harmonium",
    region: "South Asia",
    countries: ["India", "Pakistan", "Bangladesh"],
    category: "Keyboard",
    family: "Free-reed Keyboard",
    description:
      "A reed organ with a keyboard and hand-pumped bellows. The harmonium produces a sustained, reedy tone and is a staple of South Asian devotional and classical music.",
    history:
      "Introduced to India in the 19th century by European missionaries, the harmonium was quickly adapted into Indian classical, qawwali, and bhajan traditions, becoming an essential accompanying instrument.",
    howPlayed: "The player pumps the bellows with one hand while playing the keyboard with the other, using drone stops to sustain a background note.",
    culturalSignificance:
      "Central to Indian classical vocal accompaniment, Sufi qawwali, and Hindu devotional singing, the harmonium is deeply embedded in South Asian musical life.",
    audioSample: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    imageEmoji: "🎹",
    colors: ["#10b981", "#0ea5e9"],
    state: "Uttar Pradesh",
  },
  {
    id: "veena",
    name: "Veena",
    region: "South Asia",
    countries: ["India"],
    category: "String",
    family: "Plucked Lute",
    description:
      "A large plucked string instrument with a hollow wooden body and a long, fretted neck. The veena has a warm, resonant tone and is one of the oldest instruments in Indian classical music.",
    history:
      "The veena has been played in India for over two thousand years and is closely associated with Saraswati, the Hindu goddess of knowledge, music, and the arts. It is central to Carnatic classical tradition.",
    howPlayed: "Plucked with the fingers while the instrument rests on the lap or shoulder. The player slides the left hand along the frets to produce microtonal ornamentations (gamaka).",
    culturalSignificance:
      "Considered sacred and divine, the veena symbolizes wisdom and artistic excellence in Indian culture.",
    audioSample: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
    imageEmoji: "🎸",
    colors: ["#ef4444", "#f59e0b"],
    state: "Tamil Nadu",
  },
  {
    id: "tabla",
    name: "Tabla",
    region: "South Asia",
    countries: ["India", "Pakistan"],
    category: "Percussion",
    family: "Membranophone",
    description:
      "A pair of hand drums — the smaller dayan (treble) and larger bayan (bass) — made of wood and clay respectively, with goatskin heads and black tuning paste (syahi) at the center.",
    history:
      "The tabla emerged in North India during the 18th century and became the principal percussion instrument of Hindustani classical music, accompanying vocal and instrumental performances.",
    howPlayed: "Played with the hands and fingers, using a complex language of syllables (bols) such as 'dha', 'dhin', 'ta', and 'tin' to create intricate rhythmic cycles (talas).",
    culturalSignificance:
      "The heartbeat of North Indian classical music, the tabla is essential to classical concerts, folk music, and Bollywood soundtracks.",
    audioSample: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
    imageEmoji: "🥁",
    colors: ["#f59e0b", "#ef4444"],
    state: "Uttar Pradesh",
  },
  {
    id: "mridangam",
    name: "Mridangam",
    region: "South Asia",
    countries: ["India"],
    category: "Percussion",
    family: "Double-headed Drum",
    description:
      "A barrel-shaped double-headed drum made of jackwood with animal skin heads. The mridangam produces deep bass tones and sharp treble slaps, forming the rhythmic foundation of Carnatic music.",
    history:
      "Ancient in origin, the mridangam is depicted in temple sculptures and has been played in South India for over two thousand years. It is associated with Nandi, the companion of Lord Shiva.",
    howPlayed: "Played while seated, with the drum resting across the lap. The player strikes the heads with hands and fingers to produce bass (thom), treble (tham), and sliding tones.",
    culturalSignificance:
      "The primary percussion instrument of Carnatic classical music, the mridangam accompanies vocal concerts, dance performances, and temple rituals.",
    audioSample: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
    imageEmoji: "🥁",
    colors: ["#ef4444", "#10b981"],
    state: "Tamil Nadu",
  },
  {
    id: "bansuri",
    name: "Bansuri (Flute)",
    region: "South Asia",
    countries: ["India"],
    category: "Wind",
    family: "Transverse Flute",
    description:
      "A bamboo transverse flute with six or seven finger holes. The bansuri produces a soft, breathy, and deeply meditative sound associated with Krishna and pastoral landscapes.",
    history:
      "One of India's oldest instruments, the bansuri is mentioned in ancient Vedic texts and is traditionally linked to Lord Krishna, who is often depicted playing the flute.",
    howPlayed: "Held horizontally and played by blowing across the embouchure hole while covering finger holes to change pitch. Breath control creates subtle bends and meend (glides).",
    culturalSignificance:
      "A symbol of divine love and devotion, the bansuri features in Hindustani classical music, bhajans, and folk traditions across North India.",
    audioSample: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
    imageEmoji: "🎶",
    colors: ["#10b981", "#f59e0b"],
    state: "Uttar Pradesh",
  },
  {
    id: "nadaswaram",
    name: "Nadaswaram",
    region: "South Asia",
    countries: ["India", "Sri Lanka"],
    category: "Wind",
    family: "Double-reed",
    description:
      "A loud, powerful double-reed wind instrument made of wood with a flared bell. The nadaswaram is among the world's loudest acoustic instruments and is played outdoors at ceremonies.",
    history:
      "Traditional to Tamil Nadu and South India, the nadaswaram has been played at temple festivals and auspicious events for centuries, often paired with the thavil drum.",
    howPlayed: "Blown through a wide double reed with circular breathing techniques. The player covers finger holes along the body to change notes while sustaining a continuous drone.",
    culturalSignificance:
      "Considered auspicious, the nadaswaram is played at Hindu temple festivals, weddings, and processions to announce celebration and bring blessings.",
    audioSample: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
    imageEmoji: "🎷",
    colors: ["#ef4444", "#7c3aed"],
    state: "Tamil Nadu",
  },
  {
    id: "thavil",
    name: "Thavil",
    region: "South Asia",
    countries: ["India", "Sri Lanka"],
    category: "Percussion",
    family: "Barrel Drum",
    description:
      "A barrel-shaped drum made of jackwood with animal skin heads, played with a stick on one side and the hand on the other. The thavil produces loud, driving rhythms that pair with the nadaswaram.",
    history:
      "Traditional to Tamil Nadu, the thavil has accompanied the nadaswaram at temple festivals, weddings, and processions for generations.",
    howPlayed: "Worn across the shoulder and played with a thin stick (valanthalai) on the right head and the left hand on the bass head, creating sharp, energetic rhythms.",
    culturalSignificance:
      "An essential part of South Indian temple music and festive processions, the thavil's powerful beats energize community celebrations.",
    audioSample: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3",
    imageEmoji: "🥁",
    colors: ["#1f2937", "#ef4444"],
    state: "Tamil Nadu",
  },
  {
    id: "edakka",
    name: "Edakka",
    region: "South Asia",
    countries: ["India"],
    category: "Percussion",
    family: "Hourglass Drum",
    description:
      "A small hourglass-shaped drum from Kerala, played with a single curved stick. The edakka produces a sharp, resonant tone and is central to temple ritual music.",
    history:
      "The edakka has been used in Kerala temples for centuries, accompanying panchavadyam and other ritual ensembles. It is considered a sacred instrument in Hindu temple worship.",
    howPlayed: "Held vertically and struck with a single thin stick on one head while the other hand modulates tension on the lacing to change pitch.",
    culturalSignificance:
      "An essential part of Kerala's temple music, the edakka is played during daily rituals and annual festivals, believed to please the deities.",
    audioSample: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    imageEmoji: "🥁",
    colors: ["#ef4444", "#10b981"],
    state: "Kerala",
  },
  {
    id: "chenda",
    name: "Chenda",
    region: "South Asia",
    countries: ["India"],
    category: "Percussion",
    family: "Cylindrical Drum",
    description:
      "A loud, cylindrical wooden drum from Kerala with two skin heads. The chenda produces powerful, penetrating rhythms and is played during temple festivals and processions.",
    history:
      "The chenda has been part of Kerala's cultural landscape for centuries, featured in temple art forms like Kathakali, Theyyam, and Melam ensembles.",
    howPlayed: "Suspended from the neck and played with two curved sticks, producing loud, energetic beats that can be heard over long distances.",
    culturalSignificance:
      "The chenda is integral to Kerala's festival culture, especially during Pooram festivals where hundreds of chenda players perform together.",
    audioSample: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    imageEmoji: "🥁",
    colors: ["#f59e0b", "#ef4444"],
    state: "Kerala",
  },
  {
    id: "ghatam",
    name: "Ghatam",
    region: "South Asia",
    countries: ["India"],
    category: "Percussion",
    family: "Clay Pot Drum",
    description:
      "A clay pot percussion instrument from Tamil Nadu, played with hands and fingers. The ghatam produces a deep, earthy tone and is tuned by adjusting the amount of water inside.",
    history:
      "The ghatam has been used in South Indian music for centuries, mentioned in ancient Tamil literature and temple inscriptions.",
    howPlayed: "Played with the palms, fingers, and wrists while the pot is pressed against the player's stomach, producing bass tones, slaps, and clicks.",
    culturalSignificance:
      "A key percussion instrument in Carnatic music concerts, the ghatam adds earthy texture to rhythmic accompaniment.",
    audioSample: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    imageEmoji: "🪣",
    colors: ["#7c3aed", "#ef4444"],
    state: "Tamil Nadu",
  },
  {
    id: "kanjira",
    name: "Kanjira",
    region: "South Asia",
    countries: ["India"],
    category: "Percussion",
    family: "Frame Drum",
    description:
      "A small frame drum from South India with a single skin head and jingles around the rim. The kanjira produces a bright, sharp sound with a distinctive slap tone.",
    history:
      "Developed in South India and incorporated into Carnatic music in the 20th century, the kanjira became a standard accompaniment instrument.",
    howPlayed: "Held in one hand and struck with the fingers and palm of the other, producing a wide range of tones from deep bass to sharp slaps.",
    culturalSignificance:
      "An essential part of Carnatic percussion ensembles, the kanjira adds sparkle and drive to rhythmic compositions.",
    audioSample: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    imageEmoji: "🪘",
    colors: ["#10b981", "#f59e0b"],
    state: "Tamil Nadu",
  },
  {
    id: "sarod",
    name: "Sarod",
    region: "South Asia",
    countries: ["India"],
    category: "String",
    family: "Fretless Lute",
    description:
      "A fretless stringed instrument with a metal fingerboard and resonator covered in skin. The sarod produces a deep, resonant, and sustained tone ideal for Hindustani classical music.",
    history:
      "The sarod evolved from the Afghan rubab and was refined in North India during the 19th century, becoming a leading instrument of Hindustani classical tradition.",
    howPlayed: "Plucked with a triangular plectrum (java) while the left hand slides on the fretless metal fingerboard to produce glides and microtones.",
    culturalSignificance:
      "A principal solo instrument in North Indian classical music, the sarod is associated with the Senia gharana and other musical lineages.",
    audioSample: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
    imageEmoji: "🎸",
    colors: ["#ef4444", "#f59e0b"],
    state: "Uttar Pradesh",
  },
  {
    id: "shehnai",
    name: "Shehnai",
    region: "South Asia",
    countries: ["India"],
    category: "Wind",
    family: "Double-reed",
    description:
      "A double-reed wind instrument with a wooden body and flared metal bell. The shehnai produces a bright, penetrating sound traditionally played at auspicious occasions.",
    history:
      "The shehnai has been played in North India for centuries, becoming especially prominent in wedding ceremonies and temple festivals.",
    howPlayed: "Blown through a double reed with finger holes controlling pitch, often using circular breathing for sustained notes.",
    culturalSignificance:
      "Considered auspicious, the shehnai is played at weddings, religious ceremonies, and formal events across North India.",
    audioSample: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
    imageEmoji: "🎷",
    colors: ["#ef4444", "#7c3aed"],
    state: "Uttar Pradesh",
  },
  {
    id: "mizhavu",
    name: "Mizhavu",
    region: "South Asia",
    countries: ["India"],
    category: "Percussion",
    family: "Copper Pot Drum",
    description:
      "A large copper pot drum covered with skin, from Kerala. The mizhavu produces deep, resonant tones and is used in Kutiyattam, Sanskrit theatre, and temple rituals.",
    history:
      "The mizhavu has been associated with Kutiyattam, a UNESCO-recognized Sanskrit theatre tradition of Kerala, for over a thousand years.",
    howPlayed: "Played with the hands while the pot is placed on the floor or held, producing bass tones, slaps, and rhythmic patterns.",
    culturalSignificance:
      "Considered sacred in Kerala's temple tradition, the mizhavu is played only by specific communities during ritual performances.",
    audioSample: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
    imageEmoji: "🥁",
    colors: ["#7c3aed", "#0ea5e9"],
    state: "Kerala",
  },
  {
    id: "nagaland-drum",
    name: "Naga Log Drum",
    region: "South Asia",
    countries: ["India"],
    category: "Percussion",
    family: "Slit Drum",
    description:
      "A large hollowed-out log with slit openings, from Nagaland in Northeast India. The log drum produces deep, resonant tones used for community communication and celebration.",
    history:
      "Log drums have been used by Naga tribes for generations, serving as both musical instruments and communication tools between villages.",
    howPlayed: "Struck with wooden mallets on the slit openings to produce different pitches and rhythmic patterns.",
    culturalSignificance:
      "Central to Naga community life, log drums are played during festivals, headhunting ceremonies (historically), and village gatherings.",
    audioSample: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
    imageEmoji: "🪵",
    colors: ["#6b7280", "#f59e0b"],
    state: "Nagaland",
  },
];

// Derived lookup sets used for filters
const REGIONS = [...new Set(INSTRUMENTS.map((i) => i.region))].sort();
const CATEGORIES = [...new Set(INSTRUMENTS.map((i) => i.category))].sort();
const STATES = [...new Set(INSTRUMENTS.filter((i) => i.state).map((i) => i.state))].sort();

// Globals used by main.js
window.INSTRUMENTS = INSTRUMENTS;
window.REGIONS = REGIONS;
window.CATEGORIES = CATEGORIES;
window.STATES = STATES;

// Sync instruments data with database on load
document.addEventListener("DOMContentLoaded", async () => {
  const db = window.db;
  if (db) {
    const existing = await db.getInstruments();
    if (existing.length === 0) {
      // Seed database with instruments data
      for (const inst of INSTRUMENTS) {
        await db.createInstrument(inst, "system");
      }
    }
    // Also seed categories if empty
    const cats = await db.getCategories();
    if (cats.length === 0) {
      const categoryNames = [...new Set(INSTRUMENTS.map((i) => i.category))];
      for (const catName of categoryNames) {
        await db.createCategory({ name: catName, description: `${catName} instruments`, emoji: "🎵" });
      }
    }
  }
});

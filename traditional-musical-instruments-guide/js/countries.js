// Traditional Musical Instruments Guide — Countries Page Logic

(function () {
  const INSTRUMENTS = window.INSTRUMENTS || [];
  const state = {
    favorites: new Set(JSON.parse(localStorage.getItem("tmi_favorites") || "[]")),
  };

  const els = {
    countriesGrid: document.getElementById("countries-grid"),
    favBtn: document.getElementById("fav-btn"),
    favCount: document.getElementById("fav-count"),
  };

  // Flag emojis by country
  const flags = {
    India: "🇮🇳",
    China: "🇨🇳",
    Japan: "🇯🇵",
    Indonesia: "🇮🇩",
    Armenia: "🇦🇲",
    Scotland: "🏴󠁧󠁢󠁳󠁣󠁴󠁿",
    Russia: "🇷🇺",
    Peru: "🇵🇪",
    Bolivia: "🇧🇴",
    Ecuador: "🇪🇨",
    Chile: "🇨🇱",
    Argentina: "🇦🇷",
    Australia: "🇦🇺",
    "United States (Hawaii)": "🇺🇸",
    Egypt: "🇪🇬",
    Iraq: "🇮🇶",
    Syria: "🇸🇾",
    Morocco: "🇲🇦",
    Turkey: "🇹🇷",
    Lebanon: "🇱🇧",
    Iran: "🇮🇷",
    "Arab world": "🇸🇦",
    Mali: "🇲🇱",
    Guinea: "🇬🇳",
    Senegal: "🇸🇳",
    "Ivory Coast": "🇨🇮",
    Gambia: "🇬🇲",
    "Guinea-Bissau": "🇬🇼",
    Zimbabwe: "🇿🇼",
    Mozambique: "🇲🇿",
    Nigeria: "🇳🇬",
    Ghana: "🇬🇭",
    Benin: "🇧🇯",
    Togo: "🇹🇬",
    France: "🇫🇷",
    Hungary: "🇭🇺",
    Spain: "🇪🇸",
  };

  // Cultural importance by country
  const culturalImportance = {
    India:
      "Indian classical music is divided into Hindustani (North) and Carnatic (South) traditions. Instruments are central to spiritual practice, temple rituals, and classical concerts, often considered divine and sacred.",
    China:
      "Chinese instruments like the erhu have expressed emotion and storytelling for over a thousand years, featuring in opera, folk ensembles, and imperial court music.",
    Japan:
      "Japanese instruments accompany kabuki, bunraku puppet theater, and folk festivals, embodying the refined aesthetics and seasonal awareness of Japanese culture.",
    Indonesia:
      "Gamelan ensembles are central to Balinese and Javanese religious ceremonies, wayang shadow puppet theater, and community celebrations, embodying harmony and cooperation.",
    Armenia:
      "The duduk is recognized by UNESCO as an Intangible Cultural Heritage of Humanity, its mellow voice accompanying weddings, funerals, and national celebrations.",
    Scotland:
      "The Great Highland bagpipes are a powerful symbol of Scottish clans, military regiments, and national identity, played at ceremonies and Highland gatherings.",
    Russia:
      "The balalaika is a fixture of Russian folk song, dance, and holiday celebrations, representing rural tradition and national character.",
    Peru:
      "Andean instruments like the pan flute and charango are central to Indigenous Aymara and Quechua musical traditions, tied to agricultural festivals and mountain cosmology.",
    Bolivia:
      "Bolivian music blends Indigenous and mestizo traditions, with the charango and pan flute central to celebrations, protests, and everyday life in the highlands.",
    Ecuador:
      "Ecuadorian Andean music uses pan flutes and string instruments in festivals and ceremonies that connect communities to the natural world.",
    Chile:
      "Chilean folk music from the Andes features the charango and pan flute, reflecting the country's diverse geography and cultural heritage.",
    Argentina:
      "Argentine folk traditions include the charango and guitar, central to regional music from the Andes to the pampas.",
    Australia:
      "The didgeridoo is among the world's oldest wind instruments, tied to Aboriginal Dreamtime stories, songlines, and spiritual law in northern Australia.",
    "United States (Hawaii)":
      "The ukulele is a global ambassador of Hawaiian music and hospitality, embraced by Hawaiian royalty and symbolizing the aloha spirit.",
    Egypt:
      "The oud and darbuka are central to Egyptian classical, folk, and popular music, accompanying celebrations and religious gatherings.",
    Iraq:
      "Iraqi maqam music features the oud as a central melodic instrument in one of the world's oldest urban musical traditions.",
    Syria:
      "Syrian music uses the oud and ney in classical and spiritual traditions that have influenced the broader Arab musical world.",
    Morocco:
      "Moroccan music blends Arab, Berber, and African influences, with the oud and darbuka central to Andalusian and Gnawa traditions.",
    Turkey:
      "Turkish classical and folk music features the oud, ney, and darbuka, reflecting centuries of Ottoman and Anatolian musical heritage.",
    Lebanon:
      "Lebanese music combines Arab classical traditions with folk dances, where the darbuka provides the driving rhythmic pulse.",
    Iran:
      "Iranian classical music (radif) features the ney as a soulful voice central to Sufi mysticism and Persian poetry.",
    "Arab world":
      "Arabic music across the region uses the ney and oud in classical maqam traditions, spiritual practice, and popular song.",
    Mali:
      "Malian music is world-renowned, with the djembe and kora central to Mandingue traditions, storytelling, and community gatherings.",
    Guinea:
      "Guinean music features the djembe and kora in rhythms and melodies that have influenced global percussion and harp-lute traditions.",
    Senegal:
      "Senegalese music blends djembe, kora, and talking drum traditions in mbalax and other styles that celebrate community and history.",
    "Ivory Coast":
      "Ivorian music uses the djembe in ceremonial and social contexts, reflecting the country's diverse ethnic musical heritage.",
    Gambia:
      "The kora is central to Gambian griot tradition, where hereditary storytellers preserve history and genealogy through music.",
    "Guinea-Bissau":
      "Guinea-Bissau's music features the kora and djembe in traditions that connect communities across West Africa.",
    Zimbabwe:
      "The mbira is central to Shona spiritual ceremonies, used to call upon ancestral spirits and preserve cultural memory.",
    Mozambique:
      "Mozambican music features the mbira and other traditional instruments in ceremonies and community gatherings.",
    Nigeria:
      "Nigerian music features the talking drum, which can mimic spoken language and is central to Yoruba traditions and contemporary Afrobeat.",
    Ghana:
      "Ghanaian music uses the talking drum and other traditional instruments in ceremonies, festivals, and highlife music.",
    Benin:
      "Beninese music features the talking drum in Vodun ceremonies and traditional celebrations.",
    Togo:
      "Togolese music features the talking drum in traditional rhythms that accompany dance and community events.",
    France:
      "French music features the hurdy-gurdy and accordion in medieval troubadour traditions, folk dances, and musette.",
    Hungary:
      "Hungarian folk music features the hurdy-gurdy and accordion in csárdás and other traditional dance music.",
    Spain:
      "Spanish music features the hurdy-gurdy in regional folk traditions and the accordion in various popular styles.",
  };

  function escapeHtml(text) {
    if (!text) return "";
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  function updateFavBadge() {
    const count = state.favorites.size;
    if (els.favCount) {
      els.favCount.textContent = count;
    }
    if (els.favBtn) {
      els.favBtn.setAttribute("aria-label", `View favorites (${count})`);
      els.favBtn.setAttribute("title", `View favorites (${count})`);
    }
  }

  // Group instruments by primary country (first country in the array)
  function groupByCountry() {
    const map = {};
    INSTRUMENTS.forEach((inst) => {
      const primaryCountry = inst.countries[0];
      if (!map[primaryCountry]) {
        map[primaryCountry] = [];
      }
      map[primaryCountry].push(inst);
    });
    return map;
  }

  function renderCountries() {
    if (!els.countriesGrid) return;
    const countryMap = groupByCountry();
    const countryNames = Object.keys(countryMap).sort();
    els.countriesGrid.innerHTML = "";

    countryNames.forEach((country) => {
      const instruments = countryMap[country];
      const flag = flags[country] || "🌐";
      const significance = culturalImportance[country] || "Traditional instruments from this country reflect its unique cultural heritage and musical traditions.";

      const card = document.createElement("article");
      card.className = "country-card";
      card.setAttribute("aria-label", `Traditional instruments from ${country}`);

      const instrumentItems = instruments
        .map(
          (inst) => `
        <li>
          <span class="inst-name" data-id="${inst.id}">${escapeHtml(inst.name)}</span>
          <span class="inst-category">${escapeHtml(inst.category)}</span>
        </li>
      `
        )
        .join("");

      card.innerHTML = `
        <div class="country-header">
          <span class="country-flag">${flag}</span>
          <div class="country-info">
            <h2>${escapeHtml(country)}</h2>
          </div>
          <span class="country-count">${instruments.length} instruments</span>
        </div>
        <div class="country-body">
          <p class="country-significance">${escapeHtml(significance)}</p>
          <div class="country-instruments">
            <h4>Traditional Instruments</h4>
            <ul class="instrument-list">
              ${instrumentItems}
            </ul>
          </div>
        </div>
      `;

      // Make instrument names clickable
      card.querySelectorAll(".inst-name").forEach((link) => {
        link.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          const instId = link.getAttribute("data-id");
          const inst = INSTRUMENTS.find((i) => i.id === instId);
          if (inst) recordRecentlyViewed(inst.id);
          window.location.href = `instrument-detail.html?id=${instId}`;
        });
      });

      els.countriesGrid.appendChild(card);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    updateFavBadge();
    renderCountries();
  });
})();

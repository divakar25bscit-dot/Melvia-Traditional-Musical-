// Traditional Musical Instruments Guide — Countries Page Logic (Database-backed)

(function () {
  const db = window.db;

  const els = {
    countriesGrid: document.getElementById("countries-grid"),
  };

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

  const culturalImportance = {
    India: "Indian classical music is divided into Hindustani (North) and Carnatic (South) traditions. Instruments are central to spiritual practice, temple rituals, and classical concerts.",
    China: "Chinese instruments like the erhu have expressed emotion and storytelling for over a thousand years.",
    Japan: "Japanese instruments accompany kabuki, bunraku puppet theater, and folk festivals.",
    Indonesia: "Gamelan ensembles are central to Balinese and Javanese religious ceremonies, wayang shadow puppet theater, and community celebrations.",
    Armenia: "The duduk is recognized by UNESCO as an Intangible Cultural Heritage of Humanity.",
    Scotland: "The Great Highland bagpipes are a powerful symbol of Scottish clans, military regiments, and national identity.",
    Russia: "The balalaika is a fixture of Russian folk song, dance, and holiday celebrations.",
    Peru: "Andean instruments like the pan flute and charango are central to Indigenous Aymara and Quechua musical traditions.",
    Bolivia: "Bolivian music blends Indigenous and mestizo traditions, with the charango and pan flute central to celebrations.",
    Ecuador: "Ecuadorian Andean music uses pan flutes and string instruments in festivals and ceremonies.",
    Chile: "Chilean folk music from the Andes features the charango and pan flute, reflecting the country's diverse geography.",
    Argentina: "Argentine folk traditions include the charango and guitar, central to regional music from the Andes to the pampas.",
    Australia: "The didgeridoo is among the world's oldest wind instruments, tied to Aboriginal Dreamtime stories.",
    "United States (Hawaii)": "The ukulele is a global ambassador of Hawaiian music and hospitality.",
    Egypt: "The oud and darbuka are central to Egyptian classical, folk, and popular music.",
    Iraq: "Iraqi maqam music features the oud as a central melodic instrument.",
    Syria: "Syrian music uses the oud and ney in classical and spiritual traditions.",
    Morocco: "Moroccan music blends Arab, Berber, and African influences, with the oud and darbuka central to Andalusian and Gnawa traditions.",
    Turkey: "Turkish classical and folk music features the oud, ney, and darbuka.",
    Lebanon: "Lebanese music combines Arab classical traditions with folk dances.",
    Iran: "Iranian classical music (radif) features the ney as a soulful voice central to Sufi mysticism.",
    "Arab world": "Arabic music across the region uses the ney and oud in classical maqam traditions.",
    Mali: "Malian music is world-renowned, with the djembe and kora central to Mandingue traditions.",
    Guinea: "Guinean music features the djembe and kora in rhythms and melodies.",
    Senegal: "Senegalese music blends djembe, kora, and talking drum traditions.",
    "Ivory Coast": "Ivorian music uses the djembe in ceremonial and social contexts.",
    Gambia: "The kora is central to Gambian griot tradition.",
    "Guinea-Bissau": "Guinea-Bissau's music features the kora and djembe in traditions that connect communities.",
    Zimbabwe: "The mbira is central to Shona spiritual ceremonies.",
    Mozambique: "Mozambican music features the mbira and other traditional instruments.",
    Nigeria: "Nigerian music features the talking drum, which can mimic spoken language.",
    Ghana: "Ghanaian music uses the talking drum and other traditional instruments.",
    Benin: "Beninese music features the talking drum in Vodun ceremonies.",
    Togo: "Togolese music features the talking drum in traditional rhythms.",
    France: "French music features the hurdy-gurdy and accordion in medieval troubadour traditions.",
    Hungary: "Hungarian folk music features the hurdy-gurdy and accordion in csárdás.",
    Spain: "Spanish music features the hurdy-gurdy in regional folk traditions.",
  };

  function escapeHtml(text) {
    if (!text) return "";
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  async function init() {
    const instruments = await db.getInstruments();
    renderCountries(instruments);
  }

  function groupByCountry(instruments) {
    const map = {};
    instruments.forEach((inst) => {
      const primaryCountry = inst.countries[0];
      if (!map[primaryCountry]) {
        map[primaryCountry] = [];
      }
      map[primaryCountry].push(inst);
    });
    return map;
  }

  function renderCountries(instruments) {
    if (!els.countriesGrid) return;
    const countryMap = groupByCountry(instruments);
    const countryNames = Object.keys(countryMap).sort();
    els.countriesGrid.innerHTML = "";

    countryNames.forEach((country) => {
      const insts = countryMap[country];
      const flag = flags[country] || "🌐";
      const significance = culturalImportance[country] || "Traditional instruments from this country reflect its unique cultural heritage and musical traditions.";

      const card = document.createElement("article");
      card.className = "country-card";
      card.setAttribute("aria-label", `Traditional instruments from ${country}`);

      const instrumentItems = insts
        .map((inst) => `
        <li>
          <span class="inst-name" data-id="${inst.id}">${escapeHtml(inst.name)}</span>
          <span class="inst-category">${escapeHtml(inst.category)}</span>
        </li>
      `).join("");

      card.innerHTML = `
        <div class="country-header">
          <span class="country-flag">${flag}</span>
          <div class="country-info">
            <h2>${escapeHtml(country)}</h2>
          </div>
          <span class="country-count">${insts.length} instruments</span>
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

      card.querySelectorAll(".inst-name").forEach((link) => {
        link.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          const instId = link.getAttribute("data-id");
          localStorage.setItem("tmi_view_instrument", instId);
          window.location.href = `instrument-detail.html?id=${instId}`;
        });
      });

      els.countriesGrid.appendChild(card);
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();

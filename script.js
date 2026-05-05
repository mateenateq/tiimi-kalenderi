console.log("JS toimii");

// ALOITUSPÄIVÄ
const startDate = new Date();
const today = new Date("2026-07-01");

// LASKE VIIKKO
function getWeekNumber() {
  const diff = today - startDate;
  return Math.floor(diff / (7 * 24 * 60 * 60 * 1000)) + 1;
}

const currentWeek = getWeekNumber();

// DATA (13 luukkua)
const data = [
  { title: "🌞 Kesän avaus", description: "Piknik Kaivopuistossa", lat: 60.157, lng: 24.95 },
  { title: "🌿 Luontoretki", description: "Nuuksio", lat: 60.3, lng: 24.5 },
  { title: "🎶 Konsertti", description: "Ilmainen keikka keskustassa", lat: 60.1699, lng: 24.9384 },
  { title: "🚴 Pyöräily", description: "Kierros meren rannalla", lat: 60.17, lng: 24.94 },
  { title: "🍓 Mansikat", description: "Kesän herkut!", lat: 60.18, lng: 24.95 },
  { title: "🏊 Uinti", description: "Biitsi päivä", lat: 60.16, lng: 24.93 },
  { title: "🎮 Minipeli", description: "Kesäpeli!", lat: 60.17, lng: 24.92 },
  { title: "🌇 Auringonlasku", description: "Paras spotti", lat: 60.15, lng: 24.91 },
  { title: "🎉 TIKO meetup", description: "Kavereita ja chill", lat: 60.16, lng: 24.94 },
  { title: "📸 Kuvaus", description: "Valokuvaushaaste", lat: 60.17, lng: 24.95 },
  { title: "🌸 Puutarha", description: "Kasvata jotain!", lat: 60.18, lng: 24.96 },
  { title: "🎥 Leffa", description: "Kesäleffa ilta", lat: 60.19, lng: 24.97 },
  { title: "🏁 Päätös", description: "Kesä päättyy!", lat: 60.20, lng: 24.98 }
];

// ELEMENTIT
const calendar = document.getElementById("calendar");
const modal = document.getElementById("modal");
const closeBtn = document.getElementById("close");

// LUUKUT
for (let i = 0; i < data.length; i++) {
  const div = document.createElement("div");
  div.classList.add("luukku");

  if (i + 1 > currentWeek) {
    div.classList.add("locked");
    div.innerHTML = `🔒<br>Viikko ${i + 1}`;
  } else {
    div.innerHTML = `🌴<br>Viikko ${i + 1}`;
    div.addEventListener("click", () => openLuukku(i));
  }

  calendar.appendChild(div);
}

// AVAA LUUKKU
function openLuukku(index) {
  const item = data[index];

  document.getElementById("title").innerText = item.title;
  document.getElementById("description").innerText = item.description;

  modal.classList.remove("hidden");

  // pieni delay kartalle
  setTimeout(() => {
    const map = L.map('map').setView([item.lat, item.lng], 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap'
    }).addTo(map);

    L.marker([item.lat, item.lng]).addTo(map)
      .bindPopup(item.title)
      .openPopup();
  }, 100);
}

// SULJE
closeBtn.onclick = () => {
  modal.classList.add("hidden");
  document.getElementById("map").innerHTML = "";
};

window.onclick = (e) => {
  if (e.target === modal) {
    modal.classList.add("hidden");
    document.getElementById("map").innerHTML = "";
  }
};
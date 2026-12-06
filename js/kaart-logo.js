const kaart = L.map("kaart").setView([48.218705495997604, 11.62519848893063], 16);
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
maxZoom: 19,
attribution: '&copy; <ahref="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers'
}).addTo(kaart);
// mijn eigen icoon
const logo = L.icon({
iconUrl: "favicon.svg",
iconSize: [48, 48],
iconAnchor: [24, 24],
popupAnchor: [0, -26]
});
L.marker([48.218705495997604, 11.62519848893063], { icon: logo, alt: "Bayern stadio", title: "Bayern stadio" })
.addTo(kaart)
.bindPopup("Franz-Beckenbauer-Platz 5, 80939 München, Germany");

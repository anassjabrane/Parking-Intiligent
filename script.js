<script>
const TOTAL = 20;
let vehicles = [];
let vehicleToRemove = null;

const parkingDiv = document.getElementById("parking");
const list = document.getElementById("list");
const paymentBox = document.getElementById("payment");
const payInfo = document.getElementById("pay-info");

function updateStats() {
  document.getElementById("available").textContent = TOTAL - vehicles.length;
  document.getElementById("occupied").textContent = vehicles.length;
}

function renderParking() {
  parkingDiv.innerHTML = "";
  for (let i = 1; i <= TOTAL; i++) {
    const occupied = vehicles.find(v => v.place === i);
    const div = document.createElement("div");
    div.className =
      "h-10 flex items-center justify-center rounded font-bold " +
      (occupied ? "bg-red-300" : "bg-green-300");
    div.textContent = i;
    parkingDiv.appendChild(div);
  }
}

function renderList() {
  list.innerHTML = "";
  vehicles.forEach((v, i) => {
    const li = document.createElement("li");
    li.className = "flex justify-between items-center border p-2 rounded";
    li.innerHTML = `
      <span>${v.plate} (${v.type}) - Place ${v.place}</span>
      <button class="bg-red-500 text-white px-2 py-1 rounded"
        onclick="showPayment(${i})">Sortie</button>
    `;
    list.appendChild(li);
  });
}

function addVehicle() {
  const plate = document.getElementById("plate").value.trim();
  const type = document.getElementById("type").value;

  if (!plate) return alert("Entrer l'immatriculation");
  if (vehicles.length >= TOTAL) return alert("Parking complet");
  if (vehicles.some(v => v.plate === plate)) return alert("Déjà présent");

  let place = 1;
  while (vehicles.some(v => v.place === place)) place++;

  vehicles.push({
    plate, type, place,
    entry: Date.now()
  });

  document.getElementById("plate").value = "";
  updateStats();
  renderParking();
  renderList();
}

function showPayment(index) {
  vehicleToRemove = index;
  const v = vehicles[index];
  const hours = Math.ceil((Date.now() - v.entry) / 3600000);

  let price = 5 + (hours - 1) * 3;
  if (v.type === "Moto") price *= 0.7;
  if (v.type === "Camion") price *= 1.5;

  payInfo.innerHTML = `
    <strong>Véhicule :</strong> ${v.plate}<br>
    <strong>Durée :</strong> ${hours} heure(s)<br>
    <strong>Montant :</strong> ${price.toFixed(2)} MAD
  `;

  paymentBox.classList.remove("hidden");
}

function confirmPayment() {
  vehicles.splice(vehicleToRemove, 1);
  vehicleToRemove = null;
  paymentBox.classList.add("hidden");
  updateStats();
  renderParking();
  renderList();
}

updateStats();
renderParking();
</script>
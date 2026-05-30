// Navigation
function goToHome() {
  window.location.href = "home.html";
}

function goToSOS() {
  window.location.href = "sos.html";
}

// Network status
function updateStatus() {
  const el = document.getElementById("networkStatus");
  if (el) {
    el.innerText = navigator.onLine ? "Online ✅" : "Offline ⚠️";
  }
}
window.addEventListener("online", updateStatus);
window.addEventListener("offline", updateStatus);
updateStatus();

// Location detection
function getLocation() {
  const loc = document.getElementById("locationText");
  if (loc && navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      pos => {
        loc.innerText =
          "Lat: " + pos.coords.latitude.toFixed(3) +
          ", Lon: " + pos.coords.longitude.toFixed(3);
      },
      () => {
        loc.innerText = "Location unavailable";
      }
    );
  }
}
getLocation();

// Hospital details
function showDetails(name) {
  const box = document.getElementById("detailsBox");
  const details = document.getElementById("hospitalDetails");

  box.classList.remove("hidden");

  details.innerText =
    name +
    "\nDistance: 2 km\nTime: 10 mins\nCost: ₹500 approx\nRating: 4.2⭐";
}

// Call
function callNumber(num) {
  window.location.href = "tel:" + num;
}
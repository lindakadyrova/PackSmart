document.addEventListener("DOMContentLoaded", function () {
  const makeListBtn = document.getElementById("makeListBtn");

  makeListBtn.addEventListener("click", async function () {
    const cityInput = document.getElementById("city");
    const dateInput = document.getElementById("date");
    const daysInput = document.getElementById("days");

    const city = cityInput.value;
    const date = dateInput.value;
    const days = parseInt(daysInput.value); // In Zahl umwandeln für die Berechnung
    // UI Reset
    removeErrors();
    [cityInput, dateInput, daysInput].forEach((el) => {
      el.style.border = "";
      el.style.backgroundColor = "";
    });

    // Validierung
    let hasError = false;
    if (!city.trim()) {
      markFieldAsError(cityInput, "Please enter a city!");
      hasError = true;
    }
    if (!date) {
      markFieldAsError(dateInput, "Please select a date!");
      hasError = true;
    }
    if (!days || days <= 0 || isNaN(days)) {
      markFieldAsError(daysInput, "Please enter a valid duration!");
      hasError = true;
    }

    if (hasError) return;

    // WETTER & ITEMS LADEN
    try {
      const apiKey = "01dc8041a8e0d77f3917381e28dc805f"; // Key

      // Koordinaten & Wetter laden
      const geoRes = await fetch(`https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${apiKey}`);
      const geoData = await geoRes.json();
      if (!geoData.length) throw new Error("City not found!");

      const { lat, lon, name: cityName } = geoData[0];
      const weatherUrl = `https://api.openweathermap.org/data/3.0/onecall/day_summary?lat=${lat}&lon=${lon}&date=${date}&appid=${apiKey}&units=metric`;
      const weatherRes = await fetch(weatherUrl);
      const weatherData = await weatherRes.json();

      // Items laden
      const itemsRes = await fetch("/api/items");
      const itemsData = await itemsRes.json();

      let finalItems = [...itemsData.basics];
      const temp = weatherData.temperature.afternoon;
      const isRainy = weatherData.precipitation && weatherData.precipitation > 0;

      if (temp < 12) finalItems.push(...itemsData.weather_specific.cold);
      if (temp > 22) finalItems.push(...itemsData.weather_specific.sun);
      if (isRainy) finalItems.push(...itemsData.weather_specific.rain);

      renderList(cityName, finalItems, days);
    } catch (error) {
      console.error("Fehler:", error);
      alert("Fehler: " + error.message);
    }
  });

  function renderList(cityName, items, days) {
    const container = document.getElementById("result-container");

    container.innerHTML = `
    <div class="list-card">
        <h2>Packliste für ${cityName} (${days} Tage)</h2>
        <ul class="packing-list">
            ${items.map((item) => `
                <li class="list-item">
                    <span>${item}</span>
                    <button class="delete-btn" onclick="this.parentElement.remove()">x</button>
                </li>
            `).join("")}
        </ul>
        <button id="saveListBtn" class="save-btn" style="width: 100%; margin-top: 15px;">
            Save List
        </button>
    </div>`;

    const saveBtn = document.getElementById("saveListBtn");
    saveBtn.addEventListener("click", () => {
      const currentItems = Array.from(document.querySelectorAll(".list-item span"))
                                .map(span => span.textContent);
      
      // Hier wird die Variable für das Abreisedatum deklariert
      const departureDateValue = document.getElementById("date").value; 
      
      saveToLocalStorage(cityName, currentItems, days, departureDateValue);
    });
  }

  function removeErrors() {
    const errorMessages = document.querySelectorAll(".error-message");
    errorMessages.forEach((error) => error.remove());
  }

  function markFieldAsError(inputElement, errorMessage) {
    inputElement.style.border = "2px solid #dc3545";
    const errorDiv = document.createElement("div");
    errorDiv.className = "error-message";
    errorDiv.style.color = "#dc3545";
    errorDiv.textContent = errorMessage;
    inputElement.insertAdjacentElement("afterend", errorDiv);
  }
});

function saveToLocalStorage(city, items, days, date) {
  const existingLists = JSON.parse(localStorage.getItem("mySavedLists")) || [];

  const newList = {
    id: Date.now(),
    city: city,
    items: items,
    days: days,
    departureDate: date, // Speichert das Abreisedatum statt Erstellungsdatum
  };

  existingLists.push(newList);
  localStorage.setItem("mySavedLists", JSON.stringify(existingLists));
  alert(`List for ${city} saved successfully!`);
}

document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("saved-lists-container");
  if (!container) return; 

  const savedLists = JSON.parse(localStorage.getItem("mySavedLists")) || [];

  if (savedLists.length === 0) {
    container.innerHTML = `<div class="list-card"><p>No saved lists found.</p></div>`;
    return;
  }

  container.innerHTML = savedLists.map((list) => `
    <div class="list-card" id="card-${list.id}">
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #f3e5f5; margin-bottom: 15px; padding-bottom: 5px;">
            <h2 style="margin: 0; border: none;">${list.city}</h2>
            <small style="color: #9575cd; font-weight: bold;">
                ${list.departureDate ? new Date(list.departureDate).toLocaleDateString('de-DE') : 'No Date'}
            </small>
        </div>
        <p><strong>Duration:</strong> ${list.days} Days</p>
        <ul class="packing-list">
            ${list.items.map((item) => `
                <li class="list-item"><span>${item}</span></li>
            `).join("")}
        </ul>
        <button class="delete-btn" style="width: 100%; margin-top: 15px;" onclick="deleteSpecificList(${list.id})">
            Delete This List
        </button>
    </div>
  `).join("");
});

window.deleteSpecificList = function (id) {
  let savedLists = JSON.parse(localStorage.getItem("mySavedLists")) || [];
  savedLists = savedLists.filter((list) => list.id !== id);
  localStorage.setItem("mySavedLists", JSON.stringify(savedLists));
  location.reload();
};
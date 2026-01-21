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

      // Koordinaten holen (Geocoding)
      const geoRes = await fetch(
        `https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${apiKey}`,
      );
      const geoData = await geoRes.json();
      if (!geoData.length) throw new Error("City not found!");

      const { lat, lon, name: cityName } = geoData[0];

      // Wetter für exaktes Datum holen
const weatherUrl = `https://api.openweathermap.org/data/3.0/onecall/day_summary?lat=${lat}&lon=${lon}&date=${date}&appid=${apiKey}&units=metric`;
      const weatherRes = await fetch(weatherUrl);
      if (!weatherRes.ok) throw new Error("City not found");

      const weatherData = await weatherRes.json();

      // Items vom Backend laden
      const itemsRes = await fetch("/api/items");
      const itemsData = await itemsRes.json();

      // Welche Items brauchen wir?
      let finalItems = [...itemsData.basics];

      // Daten aus der wetterApi
      const temp = weatherData.temperature.afternoon;
      const isRainy =
        weatherData.precipitation && weatherData.precipitation > 0;

      // Filter Logik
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
        
        <button id="saveListBtn" class="save-btn">
            Save List
        </button>
    </div>`;

  const saveBtn = document.getElementById("saveListBtn");
  saveBtn.addEventListener("click", () => {
    // Wir holen uns die aktuell angezeigten Items (falls der User welche gelöscht hat)
    const currentItems = Array.from(document.querySelectorAll(".list-item span"))
                              .map(span => span.textContent);
    
    saveToLocalStorage(cityName, currentItems, days);
  });
}

  function removeErrors() {
    const errorMessages = document.querySelectorAll(".error-message");
    errorMessages.forEach((error) => error.remove());
  }

  // Funktion zur Fehleranzeige
  function markFieldAsError(inputElement, errorMessage) {
    inputElement.style.border = "2px solid #dc3545";
    inputElement.style.backgroundColor = "#fff5f5";
    const errorDiv = document.createElement("div");
    errorDiv.className = "error-message";
    errorDiv.style.color = "#dc3545";
    errorDiv.textContent = errorMessage;
    inputElement.insertAdjacentElement("afterend", errorDiv);
  }
});

function saveToLocalStorage(city, items, days) {
  const existingLists = JSON.parse(localStorage.getItem("mySavedLists")) || [];

  const newList = {
    id: Date.now(), // Zeitstempel um später löschen hierrüber durch zuführen
    city: city,
    items: items,
    days: days,
    createdAt: new Date().toLocaleDateString()
  };

  // Speichern
  existingLists.push(newList);
  localStorage.setItem("mySavedLists", JSON.stringify(existingLists));

  // Feedback für den User
  alert(`List for ${city} saved successfully!`);
}
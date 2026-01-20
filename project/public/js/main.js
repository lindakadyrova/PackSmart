document.addEventListener("DOMContentLoaded", function () {
  const makeListBtn = document.getElementById("makeListBtn");

  makeListBtn.addEventListener("click", async function () {
    const cityInput = document.getElementById("city");
    const dateInput = document.getElementById("date");
    const daysInput = document.getElementById("days");

    const city = cityInput.value;
    const date = dateInput.value;
    const days = parseInt(daysInput.value); // In Zahl umwandeln für Berechnung

    // Alte Fehler entfernen
    const errorMessages = document.querySelectorAll(".error-message");
    errorMessages.forEach((error) => error.remove());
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
      const apiKey = "01dc8041a8e0d77f3917381e28dc805f";
      const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
      // Wetter von API abfragen
      const weatherRes = await fetch(weatherUrl);
      if (!weatherRes.ok) throw new Error("Stadt nicht gefunden");
      const weatherData = await weatherRes.json();

      // Items vom Backend laden
      const itemsRes = await fetch("/api/items");
      const itemsData = await itemsRes.json();

      // Welche Items brauchen wir?
      let finalItems = [...itemsData.basics];

      const temp = weatherData.main.temp;
      const weatherMain = weatherData.weather[0].main.toLowerCase();

      // Wetter-Filter basierend auf API-Daten 
      if (temp < 10) finalItems.push(...itemsData.weather_specific.cold);
      if (temp > 25 || weatherMain.includes("clear"))
        finalItems.push(...itemsData.weather_specific.sun);
      if (weatherMain.includes("rain") || weatherMain.includes("drizzle"))
        finalItems.push(...itemsData.weather_specific.rain);
      if (weatherMain.includes("snow"))
        finalItems.push(...itemsData.weather_specific.snow);

      // Liste anzeigen und Anzahl der Tage übergeben
      renderList(city, finalItems, days);
    } catch (error) {
      console.error("Fehler:", error);
      alert(
        "Fehler: Stadt wurde nicht gefunden oder API-Key noch nicht aktiv.",
      );
    }
  });

  function renderList(cityName, items, days) {
    let container = document.getElementById("result-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "result-container";
      document.body.appendChild(container);
    }

    // Liste der Dinge, die man täglich braucht
    const dailyItems = [
      "Underwear",
      "Socks",
      "T-shirt",
      "Toothbrush & Toothpaste",
    ];

    container.innerHTML = `
      <div class="list-card">
        <h2>Packliste für ${cityName} (${days} Tage)</h2>
        <ul class="packing-list">
          ${items
            .map((item) => {
              // Wenn Item in dailyItems Liste ist, Menge berechnen
              let displayItem = item;
              if (dailyItems.some((daily) => item.includes(daily))) {
                displayItem = `${days}x ${item}`;
              }

              return `
              <li class="list-item">
                <span>${displayItem}</span>
                <button class="delete-btn" onclick="this.parentElement.remove()">x</button>
              </li>
            `;
            })
            .join("")}
        </ul>
      </div>
    `;
  }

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

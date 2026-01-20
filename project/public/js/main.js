document.addEventListener("DOMContentLoaded", function () {
  const makeListBtn = document.getElementById("makeListBtn");

  makeListBtn.addEventListener("click", async function () {
    const cityInput = document.getElementById("city");
    const dateInput = document.getElementById("date");
    const daysInput = document.getElementById("days");

    const city = cityInput.value;
    const date = dateInput.value;
    const days = daysInput.value;

    // 1. Alte Fehler entfernen
    const errorMessages = document.querySelectorAll(".error-message");
    errorMessages.forEach((error) => error.remove());
    [cityInput, dateInput, daysInput].forEach((el) => {
      el.style.border = "";
      el.style.backgroundColor = "";
    });

    // 2. Deine Validierung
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
      markFieldAsError(
        daysInput,
        "Please enter a valid duration (number of days)!",
      );
      hasError = true;
    }

    if (hasError) return;

    // 3. DATEN LADEN & KOMPLETTE LISTE ANZEIGEN
    try {
      const itemsResponse = await fetch("/api/items");
      const itemsData = await itemsResponse.json();

      // Hier ziehen wir jetzt ALLES aus der JSON zusammen:
      const allItems = [
        ...itemsData.basics,
        ...itemsData.weather_specific.sun,
        ...itemsData.weather_specific.rain,
        ...itemsData.weather_specific.snow,
      ];

      // Anzeige der kompletten Liste
      renderList(city, allItems);
    } catch (error) {
      console.error("Fehler:", error);
      alert("Fehler beim Laden der Daten.");
    }
  });

  function renderList(cityName, items) {
    let container = document.getElementById("result-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "result-container";
      document.body.appendChild(container);
    }

    container.innerHTML = `
            <div class="list-card">
                <h2>Packliste für ${cityName}</h2>
                <ul class="packing-list">
                    ${items
                      .map(
                        (item) => `
                        <li class="list-item">
                            <span>${item}</span>
                            <button class="delete-btn" onclick="this.parentElement.remove()">x</button>
                        </li>
                    `,
                      )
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

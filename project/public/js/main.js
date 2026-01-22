document.addEventListener("DOMContentLoaded", function () {
  const makeListBtn = document.getElementById("makeListBtn");
  if (!makeListBtn) return;

  makeListBtn.addEventListener("click", async function () {
    const cityInput = document.getElementById("city");
    const dateInput = document.getElementById("date");
    const daysInput = document.getElementById("days");

    const city = cityInput.value;
    const date = dateInput.value;
    const days = parseInt(daysInput.value);

    removeErrors();

    if (!city.trim() || !date || isNaN(days) || days <= 0) {
      alert("Please fill all fields correctly!");
      return;
    }

    try {
      // Wetter über EIGENES Backend laden (Key ist dort versteckt)
      const weatherRes = await fetch(`/api/weather?city=${city}&date=${date}`);
      const weatherJson = await weatherRes.json();
      if (weatherJson.error) throw new Error(weatherJson.error);

      // Items laden
      const itemsRes = await fetch("/api/items");
      const itemsData = await itemsRes.json();

      let finalItems = [...itemsData.basics];
      const temp = weatherJson.weather.temperature.afternoon;
      const isRainy =
        weatherJson.weather.precipitation &&
        weatherJson.weather.precipitation > 0;

      if (temp < 12) finalItems.push(...itemsData.weather_specific.cold);
      if (temp > 22) finalItems.push(...itemsData.weather_specific.sun);
      if (isRainy) finalItems.push(...itemsData.weather_specific.rain);

      renderList(weatherJson.cityName, finalItems, days);
    } catch (error) {
      console.error("Fehler:", error);
      alert("Error: " + error.message);
    }
  });
});

function renderList(cityName, items, days) {
  const container = document.getElementById("result-container");
  const dayText = days === 1 ? "Day" : "Days";

  container.innerHTML = `
    <div class="list-card">
        <h2>Packing list for ${cityName} (${days} ${dayText})</h2>
        <ul class="packing-list">
            ${items
              .map(
                (item, index) => `
                <li class="list-item">
                    <span>${item}</span>
                    <input type="checkbox" class="item-checkbox" checked id="item-${index}">
                </li>
            `,
              )
              .join("")}
        </ul>
        <button id="saveListBtn" class="save-btn">Save List</button>
        <button id="addItemBtn" class="add-btn">Add Item</button>
    </div>`;

  document.getElementById("saveListBtn").addEventListener("click", () => {
    const currentItems = Array.from(document.querySelectorAll(".list-item"))
      .filter((li) => li.querySelector(".item-checkbox").checked)
      .map((li) => li.querySelector("span").textContent);

    const departureDateValue = document.getElementById("date").value;
    saveToLocalStorage(cityName, currentItems, days, departureDateValue);
  });
}

// Hilfsfunktionen für LocalStorage
function saveToLocalStorage(city, items, days, date) {
  const existingLists = JSON.parse(localStorage.getItem("mySavedLists")) || [];
  existingLists.push({
    id: Date.now(),
    city,
    items,
    days,
    departureDate: date,
  });
  localStorage.setItem("mySavedLists", JSON.stringify(existingLists));
  alert(`List for ${city} saved!`);
}

function removeErrors() {
  document.querySelectorAll(".error-message").forEach((el) => el.remove());
}

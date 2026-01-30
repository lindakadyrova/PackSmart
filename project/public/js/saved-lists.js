document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("saved-lists-container");
  const savedLists = JSON.parse(localStorage.getItem("mySavedLists")) || [];
  savedLists.sort(
    (a, b) => new Date(a.departureDate) - new Date(b.departureDate),
  );

  if (savedLists.length === 0) {
    container.style.display = "block";
    container.innerHTML = `
        <div class="list-card" style="
            text-align: center; 
            max-width: fit-content; 
            margin: 0 auto; 
            padding: 10px 30px;
            min-height: auto;
        ">
            <p style="font-size: 1rem; margin: 0;">
                No saved lists found. <a href="index.html">generate one!</a>
            </p>
        </div>`;
    return;
  }

  container.innerHTML = savedLists
    .map(
      (list) => `
      
        <div class="list-card" id="card-${list.id}">
          <details class="mobile-collapse">
              <summary style="list-style: none; cursor: pointer;">
                  <div style="display: flex; justify-content: space-between; align-items: center;">
                      <div>
                          <h2 style="margin: 0; font-size: 1.2rem;">${list.city}</h2>
                          <small> Departure: ${list.departureDate}</small>
                      </div>
                      <span style="color: #9575cd;">▼</span>
                  </div>
              </summary>
              
              <div class="expanded-info">
                  <p><strong>Duration:</strong> ${list.days} Days</p>
                  <ul class="packing-list">
                      ${list.items.map((item) => `<li class="list-item"><span>${item}</span></li>`).join("")}
                  </ul>
                  <button class="delete-btn" style="width: 100%;" onclick="deleteSpecificList(${list.id})">
                      Delete List
                  </button>
              </div>
          </details>
      </div>
  `,
    )
    .join("");
});

window.deleteSpecificList = function (id) {
  let savedLists = JSON.parse(localStorage.getItem("mySavedLists")) || [];
  savedLists = savedLists.filter((list) => list.id !== id);
  localStorage.setItem("mySavedLists", JSON.stringify(savedLists));

  location.reload();
};

const searchInput = document.getElementById("searchInput");
if (searchInput) {
  searchInput.addEventListener("input", function () {
    const searchTerm = this.value.toLowerCase().trim();
    const allCards = document.querySelectorAll(
      "#saved-lists-container .list-card",
    );

    allCards.forEach((card) => {
      const city = card.querySelector("h2").textContent.toLowerCase();
      const isVisible = city.includes(searchTerm);
      card.style.display = isVisible ? "block" : "none";
    });
  });
}

console.log("hello world");

fetch('data.json')
    .then(response => response.json())  
    .then(data =>
        {
            document.getElementById("outputContainer").innerHTML = "Benutzerdaten: " + data.name;

        }
    )
    .then(data => console.log(data));

    fetch('data.xml')
  .then(response => response.text())
  .then(str => new DOMParser().parseFromString(str, "text/xml"))
  .then(data => {
    const name = data.querySelector("name").textContent;
    console.log(name);
  });

  fetch('data.csv')
  .then(response => response.text())
  .then(text => {
    const rows = text.split("\n");
    rows.forEach(row => {
      const columns = row.split(",");
      console.log(columns);
    });
  });

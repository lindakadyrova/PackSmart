document.getElementById('loadDataButton').addEventListener('click', () => {
    const url = 'https://jsonplaceholder.typicode.com/users'; // Beispiel-API

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP-Fehler! Status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            const list = document.getElementById('data-list');
            list.innerHTML = ''; // Vorherige Einträge leeren

            data.forEach(user => {
                const listItem = document.createElement('li');
                listItem.textContent = `${user.name} (${user.email})`;
                list.appendChild(listItem);
            });
        })
        .catch(error => {
            console.error('Fehler beim Abrufen der Daten:', error);
            alert('Es gab einen Fehler beim Laden der Daten.');
        });
});

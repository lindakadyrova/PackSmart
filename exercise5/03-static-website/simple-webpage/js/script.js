document.getElementById('btn').addEventListener('click', () => {
    alert('Button wurde geklickt!');
});

// Formular-Hinweis für contact.html
if (window.location.pathname.includes('contact')) {
    console.log('Kontaktseite geladen');
}

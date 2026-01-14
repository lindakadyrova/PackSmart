// function showText() {
//     const output = document.getElementById("output");


//     const promise = new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve("Hallo! Das ist dein Output.");
//         }, 2000);
//     });

//     promise
//         .then((result) => {
//             output.textContent = result;
//         })
//         .catch((error) => {
//             output.textContent = error;
//         });
// }

// async function showText() {
//     const output = document.getElementById("output");


//     try {
//         await new Promise((resolve) => {
//             setTimeout(() => {
//                 resolve();
//             }, 2000);
//         });

//         output.textContent = "Hallo! Das ist dein Output.";
//     } catch (error) {
//         output.textContent = error;
//     }
// }

// Fehlermeldung
async function showText() {
    const output = document.getElementById("output");

    try {
        await new Promise((resolve, reject) => {
            setTimeout(() => {
                reject("Fehler: Daten konnten nicht geladen werden.");
            }, 2000);
        });

        output.textContent = "Hallo! Das ist dein Output.";
    } catch (error) {
        output.textContent = error;
    }
}

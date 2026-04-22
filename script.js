
const apiURL = "https://corsproxy.io/?https://zenquotes.io/api/quotes"; 

const btnActualiser = document.getElementById('actualiser');
const inputRecherche = document.getElementById('recherche');
const recherchesRestantesText = document.querySelector('.Recherches.restantes');
const allCards = document.querySelectorAll('.resultat-item');

let compteurRecherches = 30;

function updateUI(quotesArray) {
    allCards.forEach((card, index) => {
        
        const quote = quotesArray[index % quotesArray.length];

        const text = quote.q;
        const author = quote.a;

        card.innerHTML = `
            <p>"${text}"</p>
            <p><strong>Auteur:</strong> ${author}</p>
        `;

        card.style.animation = 'none';
        card.offsetHeight; 
        card.style.animation = "fadeIn 0.5s ease forwards";
    });
}

async function fetchPhilosophie() {
    if (compteurRecherches <= 0) {
        alert("المحاولات تقاضاو!");
        return;
    }

    btnActualiser.textContent = "Chargement...";
    btnActualiser.disabled = true;

    try {
        const response = await fetch(apiURL);
        if (!response.ok) throw new Error("Connection failed");
        
        const data = await response.json();
        
        updateUI(data);

        compteurRecherches--;
        recherchesRestantesText.textContent = `Recherches restantes: ${compteurRecherches}/30`;

    } catch (error) {
        console.error("Erreur:", error);
        allCards[0].innerHTML = "<p>Impossible de charger les citations pour le moment.</p>";
    } finally {
        btnActualiser.innerHTML = `Actualiser <img src="Actualiser.png" alt="">`;
        btnActualiser.disabled = false;
    }
}

btnActualiser.addEventListener('click', fetchPhilosophie);
window.addEventListener('DOMContentLoaded', fetchPhilosophie);

inputRecherche.addEventListener('input', (e) => {
    const searchWord = e.target.value.toLowerCase();
    allCards.forEach(card => {
        const content = card.textContent.toLowerCase();
        card.style.display = content.includes(searchWord) ? "block" : "none";
    });
});
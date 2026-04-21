// 1. الإعدادات الأساسية
const apiURL = "https://type.fit/api/quotes"; 

// اختيار العناصر من الـ HTML
const btnActualiser = document.getElementById('actualiser');
const recherchesRestantesText = document.querySelector('.Recherches.restantes');
const allCards = document.querySelectorAll('.resultat-item');

let compteurRecherches = 30;

// 2. دالة تحديث واجهة المستخدم (توزع الاقتباسات على جميع البطاقات)
function updateUI(quotesArray) {
    allCards.forEach((card) => {
        // اختيار اقتباس عشوائي لكل بطاقة من القائمة المستلمة
        const randomIndex = Math.floor(Math.random() * quotesArray.length);
        const quote = quotesArray[randomIndex];

        // تنظيف "Auteur" لأنه أحياناً يأتي بصيغة "type.fit" إضافية
        let authorName = quote.author ? quote.author.replace(', type.fit', '') : "Inconnu";

        card.innerHTML = `
            <h3>Découverte</h3>
            <p>"${quote.text}"</p>
            <p><strong>Auteur:</strong> ${authorName}</p>
        `;
        
        // إعادة تشغيل الأنميشن
        card.style.animation = 'none';
        card.offsetHeight; // Trigger reflow
        card.style.animation = "fadeIn 0.5s ease forwards";
    });
}

// 3. دالة جلب البيانات من الـ API
async function fetchPhilosophie() {
    if (compteurRecherches <= 0) {
        alert("لقد نفدت محاولات البحث لهذا اليوم!");
        return;
    }

    // حالة التحميل
    btnActualiser.textContent = "Chargement...";
    btnActualiser.disabled = true;

    try {
        const response = await fetch(apiURL);
        if (!response.ok) throw new Error("Problème de connexion");
        
        const data = await response.json();
        
        // تحديث كل البطاقات ببيانات الـ API
        updateUI(data);

        // تحديث العداد
        compteurRecherches--;
        if (recherchesRestantesText) {
            recherchesRestantesText.textContent = `Recherches restantes: ${compteurRecherches}/30`;
        }

    } catch (error) {
        console.error("Erreur:", error);
        alert("Impossible de récupérer les citations.");
    } finally {
        btnActualiser.textContent = "Actualiser";
        btnActualiser.disabled = false;
    }
}

// 4. ربط الأحداث
btnActualiser.addEventListener('click', fetchPhilosophie);

// تحميل البيانات عند فتح الصفحة
window.addEventListener('DOMContentLoaded', fetchPhilosophie);
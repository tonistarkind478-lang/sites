// Функция скролла к каталогу
function scrollToCatalog() {
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
}

// --- ЛОГИКА АНИМАЦИИ ПРИ СКРОЛЛЕ (Intersection Observer) ---
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('reveal');
            observer.unobserve(entry.target); // Анимируем только один раз
        }
    });
}, observerOptions);

// Следим за всеми элементами с классом scroll-element
document.querySelectorAll('.scroll-element').forEach((el) => {
    observer.observe(el);
});

// --- ЛОГИКА МОДАЛЬНОГО ОКНА ---
const modal = document.getElementById('orderModal');
const productNameSpan = document.getElementById('selectedProduct');

function openModal(productName) {
    productNameSpan.innerText = productName;
    modal.style.display = 'flex';
    setTimeout(() => {
        modal.classList.add('modal-active');
    }, 10);
}

function closeModal() {
    modal.classList.remove('modal-active');
    setTimeout(() => {
        modal.style.display = 'none';
    }, 400); // Тайминг совпадает с transition в CSS
}

modal.addEventListener('click', function(e) {
    if (e.target === modal) {
        closeModal();
    }
});

// --- ЛОГИКА ОТПРАВКИ ЗАКАЗА ---
function submitOrder() {
    const btn = document.querySelector('#orderModal button[type="submit"]');
    const originalText = btn.innerText;
    
    btn.innerText = "ОБРАБОТКА...";
    btn.style.opacity = "0.8";
    btn.style.cursor = "wait";
    
    setTimeout(() => {
        btn.innerText = "ЗАКАЗ ПРИНЯТ!";
        btn.style.background = "#00ff66";
        btn.style.color = "#000";
        btn.style.boxShadow = "0 0 20px #00ff66";
        
        setTimeout(() => {
            closeModal();
            setTimeout(() => {
                // Сброс кнопки
                btn.innerText = originalText;
                btn.style.background = ""; 
                btn.style.color = "white";
                btn.style.opacity = "1";
                btn.style.cursor = "pointer";
                btn.style.boxShadow = "";
            }, 500);
        }, 1500);
    }, 1500);
}
const inputEl = document.getElementById("inputValue");
const modeEl = document.getElementById("mode");
const durationEl = document.getElementById("duration");
const resultEl = document.getElementById("result");
const sendBtn = document.getElementById("sendBtn");
const popup = document.getElementById("modeDescription");
const bodyEl = document.body;

let previousInput = "";

// Інформація про режими
const modeInfo = {
    normal: `**Normal**: Обробляє число або рядок. 
- Якщо число → повертає квадрат.
- Якщо рядок → перетворює в верхній регістр і показує довжину.`,
    heavy: `**Heavy**: Виконує CPU-інтенсивну роботу (сумує квадрати до числа n). 
- Потужне навантаження на процесор.
- Може блокувати сервер при великих числах.`,
    leak: `**Leak**: Симуляція витоку пам'яті.
- Створює об'єкти у пам'яті кожні 0.1 сек.
- Використовується для демонстрації росту споживаної RAM.
- Не рекомендується запускати на реальному сервері довго.`,
    crash: `**Crash**: Навмисний збій.
- Викликає помилку і повертає HTTP 500.
- Сервер залишається живим, якщо помилка оброблена.
- Для демонстрацій падіння сервісу.`
};

// Відправка форми
async function sendRequest() {
    const inputValue = inputEl.value;
    const mode = modeEl.value;
    const duration = durationEl.value;

    try {
        const res = await fetch("http://localhost:5050/process", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ input: inputValue, mode: mode, duration: duration })
        });

        const data = await res.json();
        resultEl.textContent = JSON.stringify(data, null, 2);
        resultEl.style.display = "block";
        setTimeout(() => { resultEl.style.opacity = 1; }, 10);

        // Очистити input після відправки
        inputEl.value = "";
    } catch (err) {
        resultEl.textContent = "Помилка: " + err;
        resultEl.style.display = "block";
        setTimeout(() => { resultEl.style.opacity = 1; }, 10);
        inputEl.value = "";
    }
}

// Вибір режиму
modeEl.addEventListener('change', () => {
    const mode = modeEl.value;

    if (mode === 'normal' || mode === 'heavy') {
        inputEl.value = previousInput;
        inputEl.style.opacity = 1;
        inputEl.placeholder = "введіть якесь число чи слово";
    } else {
        previousInput = inputEl.value;
        inputEl.style.opacity = 0.3;
        inputEl.value = "";
        inputEl.placeholder = "";
    }

    if (durationEl.value < 0) durationEl.value = 0;
});

// Обмежити duration мінімумом
durationEl.addEventListener('input', () => {
    if (durationEl.value < 0) durationEl.value = 0;
});

// Меню з описом режимів
document.querySelectorAll('.info-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        popup.innerText = modeInfo[btn.dataset.mode];
        popup.style.display = 'block';
        popup.style.opacity = 0;
        setTimeout(() => { popup.style.opacity = 1; }, 10);
    });
});

// Закрити попап при кліку поза ним
document.addEventListener('click', (e) => {
    if (!e.target.classList.contains('info-btn') && !popup.contains(e.target)) {
        popup.style.opacity = 0;
        setTimeout(() => { popup.style.display = 'none'; }, 300);
    }
});

// Кнопка "Надіслати"
sendBtn.addEventListener('click', () => {
    sendRequest();
    inputEl.value = "";
});

// --- Нічний режим ---
function toggleNightMode() {
    bodyEl.classList.toggle("night-mode");
}

// Кнопка нічного режиму
const nightBtn = document.createElement("button");
nightBtn.className = "night-btn";
nightBtn.innerHTML = "🌙"; // Місяць
nightBtn.onclick = toggleNightMode;
document.body.appendChild(nightBtn);
// Функция, которая запустится только когда Firebase точно загружен
function initBdayPlugin() {
    // --- КОНФИГ FIREBASE ---
    const firebaseConfig = {
        apiKey: "AIzaSyCH6xMhE6_VF4vruztGZOTcwtnDEi129T8",
        authDomain: "vegard-77c7a.firebaseapp.com",
        databaseURL: "https://vegard-77c7a-default-rtdb.firebaseio.com",
        projectId: "vegard-77c7a",
        storageBucket: "vegard-77c7a.firebasestorage.app",
        messagingSenderId: "381724393068",
        appId: "1:381724393068:web:25c243ef51eb0f4fafa249"
    };

    // Инициализация
    if (!firebase.apps.length) {
        firebase.initializeApp(firebaseConfig);
    }
    const database = firebase.database();

    // Создание стилей (добавляем в head)
    const style = document.createElement('style');
    style.textContent = `
        #global-bday-alert {
            position: fixed;
            bottom: -120px;
            right: 20px;
            background: linear-gradient(135deg, #ff0000 0%, #330000 100%);
            color: white;
            padding: 15px 25px;
            border-radius: 15px;
            z-index: 99999;
            font-family: 'Segoe UI', sans-serif;
            box-shadow: 0 10px 30px rgba(255, 0, 0, 0.5);
            border: 1px solid rgba(255, 255, 255, 0.2);
            transition: all 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55);
            display: flex;
            align-items: center;
            gap: 12px;
            cursor: pointer;
        }
        #global-bday-alert.active { bottom: 20px; }
        .bday-icon { font-size: 24px; animation: bday-bounce 2s infinite; }
        @keyframes bday-bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-5px); }
        }
    `;
    document.head.appendChild(style);

    // Создание плашки
    const alertDiv = document.createElement('div');
    alertDiv.id = 'global-bday-alert';
    alertDiv.innerHTML = `
        <span class="bday-icon">🎂</span>
        <div>
            <div style="font-weight: bold; font-size: 14px;">День рождения Админа!</div>
            <div style="font-size: 12px; opacity: 0.8;">Нажми, чтобы поздравить</div>
        </div>
    `;
    alertDiv.onclick = () => window.open('https://t.me/Vegard_Studio_official', '_blank');
    document.body.appendChild(alertDiv);

    // Слушаем базу
    console.log("BDAY PLUGIN: Подключаюсь к базе...");
    database.ref('admin_mode').on('value', (snapshot) => {
        const isActive = snapshot.val();
        console.log("BDAY PLUGIN: Статус из базы —", isActive);
        if (isActive === true) {
            alertDiv.classList.add('active');
        } else {
            alertDiv.classList.remove('active');
        }
    }, (error) => {
        console.error("BDAY PLUGIN: Ошибка чтения базы:", error);
    });
}

// Проверяем наличие firebase каждые 100мс, пока он не загрузится
const checkFirebase = setInterval(() => {
    if (typeof firebase !== 'undefined') {
        clearInterval(checkFirebase);
        initBdayPlugin();
    }
}, 100);

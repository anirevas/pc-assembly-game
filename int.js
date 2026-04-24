// 1. Находим все детали и все зоны для сброса
const parts = document.querySelectorAll('.part');
const dropZones = document.querySelectorAll('.drop-zone');

// Переменные для отслеживания прогресса
let totalParts = parts.length;
let correctlyPlacedParts = 0;

// Функция для отображения окна победы
function showVictoryModal() {
    // В реальном проекте мы бы вставили HTML окна через JS или нашли его в DOM
    // Для простоты мы вставим HTML прямо сейчас:
    const modalHTML = `
        <div id="victory-modal">
            <div class="modal-content">
                <h2>Победа!</h2>
                <p>Компьютер успешно собран и готов к работе!</p>
                <button onclick="location.reload()">Играть снова</button>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    // Показываем окно
    const modal = document.getElementById('victory-modal');
    modal.style.display = 'flex'; // Показываем модальное окно
}

// 2. Добавляем слушатели событий для каждой детали
parts.forEach(part => {
    // Когда начали тащить
    part.addEventListener('dragstart', (e) => {
        // Записываем id детали, которую тащим (например, 'cpu')
        e.dataTransfer.setData('text/plain', e.target.id);
        setTimeout(() => e.target.classList.add('hide'), 0); 
    });

    // Когда закончили тащить (отпустили мышь)
    part.addEventListener('dragend', (e) => {
        e.target.classList.remove('hide');
    });
});

// 3. Добавляем слушатели для каждой зоны (слотов на материнской плате)
dropZones.forEach(zone => {
    // Разрешаем сбрасывать элементы в эту зону (по умолчанию браузер это запрещает)
    zone.addEventListener('dragover', (e) => {
        e.preventDefault(); 
        zone.classList.add('hovered'); // Подсвечиваем зону
    });

    // Убираем подсветку, если деталь увели из зоны
    zone.addEventListener('dragleave', () => {
        zone.classList.remove('hovered');
    });

    // Логика при сбросе детали
    zone.addEventListener('drop', (e) => {
        e.preventDefault();
        zone.classList.remove('hovered');

        // Получаем id детали, которую мы тащили
        const draggedId = e.dataTransfer.getData('text/plain');
        const draggedElement = document.getElementById(draggedId);

        correctlyPlacedParts++; // Увеличиваем счетчик
            if (correctlyPlacedParts === totalParts) {
                // Если счетчик равен количеству деталей — мы победили!
                showVictoryModal();
            }

        // Проверяем, совпадает ли id детали с data-target зоны
        if (draggedId === zone.getAttribute('data-target')) {
            // Если правильно, вставляем деталь в зону
            zone.appendChild(draggedElement);
            // Можно добавить сообщение об успехе или звук!
        } else {
            // Если ошибка (например, пытаемся вставить ОЗУ в слот процессора)
            alert('Ошибка! Эта деталь не подходит для этого слота.');
        }
    });
});
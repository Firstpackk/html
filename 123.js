// Custom JavaScript with Bootstrap functionality
document.addEventListener('DOMContentLoaded', function() {
    console.log('Страница загружена!');
    
    // Инициализация tooltips
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
    
    // Плавная прокрутка для навигационных ссылок
    document.querySelectorAll('a.nav-link').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId.startsWith('#')) {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            } else {
                window.location.href = this.href;
            }
        });
    });
});

// Функция для показа alert
function showAlert() {
    const alertPlaceholder = document.createElement('div');
    alertPlaceholder.innerHTML = [
        '<div class="alert alert-success alert-dismissible fade show" role="alert">',
        '   <strong>Отлично!</strong> Вы нажали на кнопку!',
        '   <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>',
        '</div>'
    ].join('');
    
    // Добавляем alert после кнопки
    const button = document.querySelector('button.btn-primary');
    button.parentNode.insertBefore(alertPlaceholder, button.nextSibling);
    
    // Автоматическое скрытие через 3 секунды
    setTimeout(() => {
        const alert = bootstrap.Alert.getOrCreateInstance(alertPlaceholder.querySelector('.alert'));
        alert.close();
    }, 3000);
}

// Функция для прокрутки наверх
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Обработка события scroll для добавления класса при прокрутке
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Модальное окно (пример дополнительной функциональности)
function showModal(title, content) {
    // Создаем модальное окно динамически
    const modalHTML = `
        <div class="modal fade" id="exampleModal" tabindex="-1">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">${title}</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        ${content}
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Закрыть</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    const modal = new bootstrap.Modal(document.getElementById('exampleModal'));
    modal.show();
    
    // Удаляем модальное окно после скрытия
    document.getElementById('exampleModal').addEventListener('hidden.bs.modal', function () {
        this.remove();
    });
}
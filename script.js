// Раскрытие вопросов в блоке FAQ
document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
        const item = button.parentElement;
        item.classList.toggle('active');
    });
});

// Подстановка выбранной экскурсии в форму при нажатии "Забронировать"
function selectTour(tourName) {
    const select = document.getElementById('tourSelect');
    if (select) {
        select.value = tourName;
    }
}

// Временный обработчик отправки формы (на следующем шаге подключим отправку в Telegram или на почту)
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const status = document.getElementById('formStatus');
    status.textContent = 'Спасибо! Заявка принята (на следующем этапе подключим мгновенную отправку вам в Telegram).';
    this.reset();
});

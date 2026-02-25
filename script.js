// Счётчики в блоке статистики
function animateCounters() {
  const nums = document.querySelectorAll('.num');

  nums.forEach(el => {
    const target = parseInt(el.dataset.target);
    let current = 0;
    const step = Math.ceil(target / 60);

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = current;
    }, 25);
  });
}

// Запускаем счётчики когда блок появляется на экране
const statsSection = document.querySelector('.stats');
let counted = false;

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !counted) {
      counted = true;
      animateCounters();
    }
  });
});

if (statsSection) observer.observe(statsSection);

// Форма — показываем модалку
document.getElementById('form').addEventListener('submit', function(e) {
  e.preventDefault();
  document.getElementById('modal').classList.add('open');
  this.reset();
});

// Закрытие модалки
function closeModal() {
  document.getElementById('modal').classList.remove('open');
}

// Клик по фону модалки закрывает её
document.getElementById('modal').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});

// Плавное появление карточек при скролле
const cards = document.querySelectorAll('.fcard');

const cardObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

cards.forEach((card, i) => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(30px)';
  card.style.transition = `opacity 0.5s ease ${i * 0.1}s, transform 0.5s ease ${i * 0.1}s`;
  cardObserver.observe(card);
});
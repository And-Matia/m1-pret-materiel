// Défi A : bascule thème clair / sombre (Bootstrap 5.3, data-bs-theme)
const racine = document.documentElement;
const bouton = document.getElementById('bascule-theme');

function appliquer(theme) {
  racine.setAttribute('data-bs-theme', theme);
  bouton.textContent = theme === 'dark' ? '☀ Clair' : '☾ Sombre';
  bouton.setAttribute('aria-pressed', theme === 'dark');
}

appliquer(localStorage.getItem('theme') || 'light');

bouton.addEventListener('click', () => {
  const suivant = racine.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', suivant);
  appliquer(suivant);
});

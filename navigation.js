const menu = document.querySelector('.hamburger');
const nav = document.querySelector('body>header nav');
if (menu && nav) {
  menu.addEventListener('click', () => {
    menu.classList.toggle('active');
    nav.classList.toggle('open');
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    menu.classList.remove('active');
    nav.classList.remove('open');
  }));
}

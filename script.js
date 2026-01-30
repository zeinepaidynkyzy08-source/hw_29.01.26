const menuBtn = document.getElementById('menuBtn');
const mainNav = document.getElementById('mainNav');
const readMoreBtn = document.getElementById('readMoreBtn');

menuBtn.addEventListener('click', () => {
  const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
  menuBtn.setAttribute('aria-expanded', String(!expanded));
  if(!expanded){
    mainNav.style.display = 'flex';
    mainNav.style.flexDirection = 'column';
    mainNav.style.gap = '12px';
  } else {
    mainNav.style.display = '';
  }
});

readMoreBtn.addEventListener('click', () => {
  alert('Спасибо! Здесь можно открыть полную статью.');
});

window.addEventListener('resize', () => {
  if(window.innerWidth >= 900){
    mainNav.style.display = '';
    menuBtn.setAttribute('aria-expanded', 'false');
  }
});

  document.getElementById('yr').textContent = new Date().getFullYear();
  const menu = document.getElementById('menu');
  document.getElementById('menuBtn').addEventListener('click', () => menu.classList.toggle('open'));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); } }), {threshold:.1});
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

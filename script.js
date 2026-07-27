const menuData = {
  coffee: [
    ['Kopi Ruang', 'Gula aren, espresso, susu', '32K'],
    ['White Cloud', 'Espresso, oat milk, vanilla', '38K'],
    ['Citrus Cold Brew', 'Cold brew, jeruk keprok, tonic', '36K'],
    ['Filter of The Day', 'Biji pilihan, diseduh manual', '35K']
  ],
  'non-coffee': [
    ['Matcha Senja', 'Matcha ceremonial, oat milk', '37K'],
    ['Cokelat Klasik', 'Dark chocolate, susu segar', '34K'],
    ['Peach Tea', 'Teh melati, peach, lemon', '30K'],
    ['Sparkling Yuzu', 'Yuzu, madu, soda', '32K']
  ],
  bites: [
    ['Croissant Butter', 'Panggang hangat, butter Prancis', '28K'],
    ['Roti Kaya', 'Brioche, selai srikaya, butter', '30K'],
    ['Banana Bread', 'Pisang, walnut, caramel', '29K'],
    ['Pasta Pesto', 'Basil, keju parmesan, tomat', '48K']
  ]
};

const menuList = document.querySelector('#menu-list');
const tabs = document.querySelectorAll('.menu-tab');
function renderMenu(category) {
  menuList.innerHTML = menuData[category].map(([name, description, price]) => `
    <article class="menu-row"><div class="menu-name"><strong>${name}</strong><span>${description}</span></div><span>${price}</span></article>`).join('');
}
renderMenu('coffee');
tabs.forEach(tab => tab.addEventListener('click', () => {
  tabs.forEach(item => { item.classList.remove('active'); item.setAttribute('aria-selected', 'false'); });
  tab.classList.add('active'); tab.setAttribute('aria-selected', 'true'); renderMenu(tab.dataset.category);
}));

const toggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');
toggle.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  toggle.classList.toggle('open', isOpen); toggle.setAttribute('aria-expanded', isOpen); toggle.setAttribute('aria-label', isOpen ? 'Tutup menu' : 'Buka menu');
});
navMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { navMenu.classList.remove('open'); toggle.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }));

document.querySelectorAll('.faq-item button').forEach(button => button.addEventListener('click', () => {
  const item = button.parentElement; const isOpen = item.classList.contains('active');
  document.querySelectorAll('.faq-item').forEach(faq => { faq.classList.remove('active'); faq.querySelector('button').setAttribute('aria-expanded', 'false'); });
  if (!isOpen) { item.classList.add('active'); button.setAttribute('aria-expanded', 'true'); }
}));

const testimonials = [
  ['Bukan cuma kopinya yang enak. Ada rasa tenang yang sulit dijelaskan setiap kali duduk di sini.', 'Alya Ramadhani', 'Creative Director', 'AR'],
  ['Ruang Seduh selalu jadi tempat pertama yang saya rekomendasikan saat teman mencari kopi dan suasana yang hangat.', 'Dimas Pratama', 'Photographer', 'DP'],
  ['Mereka benar-benar tahu bagaimana membuat pagi yang terburu-buru terasa jauh lebih pelan.', 'Nadia Putri', 'Writer', 'NP']
];
let currentTestimonial = 0;
const quote = document.querySelector('#testimonial-quote'); const name = document.querySelector('#testimonial-name'); const role = document.querySelector('#testimonial-role'); const avatar = document.querySelector('.avatar'); const counter = document.querySelector('#testimonial-counter');
function showTestimonial(index) { const item = testimonials[index]; quote.textContent = item[0]; name.textContent = item[1]; role.textContent = item[2]; avatar.textContent = item[3]; counter.textContent = `${String(index + 1).padStart(2, '0')} / 03`; }
document.querySelector('#prev-testimonial').addEventListener('click', () => { currentTestimonial = (currentTestimonial + testimonials.length - 1) % testimonials.length; showTestimonial(currentTestimonial); });
document.querySelector('#next-testimonial').addEventListener('click', () => { currentTestimonial = (currentTestimonial + 1) % testimonials.length; showTestimonial(currentTestimonial); });

const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(element => observer.observe(element));

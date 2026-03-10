
// Menu mobile simples
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const isOpen = nav.style.display === 'block';
    nav.style.display = isOpen ? 'none' : 'block';
    toggle.setAttribute('aria-expanded', String(!isOpen));
  });
}

// Ano automático no rodapé
document.getElementById('year').textContent = new Date().getFullYear();

// Envio simulado do formulário (substitua por sua integração)
function sendForm(e){
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target).entries());
  console.log('Dados do formulário:', data);
  alert('Recebemos seu pedido! Entraremos em contato em breve.');
  e.target.reset();
  return false;
}

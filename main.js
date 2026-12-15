const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.getElementById('nav-links');

mobileMenu.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

const contactForm = document.getElementById('contact-form');
const feedback = document.getElementById('form-feedback');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nome = document.getElementById('nome').value.trim();
    const equipamento = document.getElementById('equipamento').value;

    if (nome) {
        feedback.style.display = 'block';
        feedback.innerHTML = `<i class="fas fa-check-circle"></i> Obrigado, <strong>${nome}</strong>! Sua solicitação para <strong>${equipamento}</strong> foi recebida. Entraremos em contato em breve.`;
        contactForm.reset();

        setTimeout(() => {
            feedback.style.display = 'none';
        }, 6000);
    }
});
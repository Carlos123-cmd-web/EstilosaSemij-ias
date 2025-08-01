// Variáveis globais
let currentSlide = 0;
let currentTestimonial = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const testimonials = document.querySelectorAll('.depoimento');

// Inicialização quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    initializeSlider();
    initializeNavigation();
    initializeTestimonials();
    initializeScrollAnimations();
});

// Inicializar Slider Principal
function initializeSlider() {
    const nextBtn = document.querySelector('.next-btn');
    const prevBtn = document.querySelector('.prev-btn');
    
    if (nextBtn && prevBtn) {
        // Event listeners para botões de navegação
        nextBtn.addEventListener('click', nextSlide);
        prevBtn.addEventListener('click', prevSlide);
    }
    
    // Event listeners para dots
    if (dots.length > 0) {
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => goToSlide(index));
        });
    }
    
    // Auto-play do slider
    setInterval(nextSlide, 5000);
    
    // Pausar auto-play ao hover
    const sliderContainer = document.querySelector('.slider-container');
    if (sliderContainer) {
        sliderContainer.addEventListener('mouseenter', pauseSlider);
        sliderContainer.addEventListener('mouseleave', resumeSlider);
    }
}

// Próximo slide
function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    updateSlider();
}

// Slide anterior
function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    updateSlider();
}

// Ir para slide específico
function goToSlide(index) {
    currentSlide = index;
    updateSlider();
}

// Atualizar slider
function updateSlider() {
    if (slides.length === 0 || dots.length === 0) return;
    
    // Remover classe active de todos os slides e dots
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    // Adicionar classe active ao slide e dot atual
    if (slides[currentSlide]) slides[currentSlide].classList.add('active');
    if (dots[currentSlide]) dots[currentSlide].classList.add('active');
}

// Pausar slider
function pauseSlider() {
    // Implementar lógica para pausar auto-play se necessário
}

// Retomar slider
function resumeSlider() {
    // Implementar lógica para retomar auto-play se necessário
}

// Inicializar navegação mobile
function initializeNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Fechar menu ao clicar em um link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Scroll suave para âncoras
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Inicializar slider de depoimentos
function initializeTestimonials() {
    if (testimonials.length > 0) {
        // Auto-play dos depoimentos
        setInterval(() => {
            currentTestimonial = (currentTestimonial + 1) % testimonials.length;
            updateTestimonials();
        }, 4000);
    }
}

// Atualizar depoimentos
function updateTestimonials() {
    testimonials.forEach(testimonial => testimonial.classList.remove('active'));
    testimonials[currentTestimonial].classList.add('active');
}

// Animações no scroll
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observar elementos para animação
    const animatedElements = document.querySelectorAll('.produto-card, .feature, .section-title');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Efeitos de hover nos produtos
document.addEventListener('DOMContentLoaded', function() {
    const produtoCards = document.querySelectorAll('.produto-card');
    
    produtoCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Header transparente no scroll
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = 'none';
    }
});

// Funcionalidade do newsletter
document.addEventListener('DOMContentLoaded', function() {
    const newsletterForm = document.querySelector('.newsletter');
    const newsletterInput = newsletterForm.querySelector('input');
    const newsletterButton = newsletterForm.querySelector('button');
    
    newsletterButton.addEventListener('click', function(e) {
        e.preventDefault();
        const email = newsletterInput.value.trim();
        
        if (email && isValidEmail(email)) {
            // Simular envio
            newsletterButton.textContent = 'Enviado!';
            newsletterButton.style.background = '#28a745';
            newsletterInput.value = '';
            
            setTimeout(() => {
                newsletterButton.textContent = 'Inscrever';
                newsletterButton.style.background = '#D4AF37';
            }, 3000);
        } else {
            alert('Por favor, insira um e-mail válido.');
        }
    });
});

// Validar e-mail
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Efeito parallax sutil no hero
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.slide-bg');
    
    parallaxElements.forEach(element => {
        const speed = 0.5;
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Contador de produtos (animação)
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        element.textContent = Math.floor(start);
        
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        }
    }, 16);
}

// Lazy loading para imagens
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
});

// Adicionar classe de carregamento
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});

// Preloader (se necessário)
window.addEventListener('load', function() {
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    }
});

// Funcionalidade de busca (simulada)
document.addEventListener('DOMContentLoaded', function() {
    const searchIcon = document.querySelector('.fa-search');
    
    searchIcon.addEventListener('click', function() {
        const searchTerm = prompt('O que você está procurando?');
        if (searchTerm) {
            alert(`Buscando por: ${searchTerm}`);
            // Aqui você implementaria a lógica real de busca
        }
    });
});

// Carrinho de compras (simulado)
document.addEventListener('DOMContentLoaded', function() {
    const cartIcon = document.querySelector('.fa-shopping-cart');
    let cartCount = 0;
    
    cartIcon.addEventListener('click', function() {
        alert(`Você tem ${cartCount} itens no carrinho`);
    });
    
    // Adicionar ao carrinho
    document.querySelectorAll('.produto-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            cartCount++;
            this.textContent = 'Adicionado!';
            this.style.background = '#28a745';
            
            setTimeout(() => {
                this.textContent = 'Ver Detalhes';
                this.style.background = 'white';
            }, 2000);
        });
    });
});

// Smooth reveal animation
function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal');
    
    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('active');
        }
    });
}

window.addEventListener('scroll', revealOnScroll);

// Adicionar classe reveal aos elementos que devem ser animados
document.addEventListener('DOMContentLoaded', function() {
    const elementsToReveal = document.querySelectorAll('.section-title, .produto-card, .feature');
    elementsToReveal.forEach(el => el.classList.add('reveal'));
});


// Configuración de contactos
const CONTACTS = {
    whatsapp: '+56985996994',
    phones: {
        emily: '+56985996994',
        barbara: '+56964126755',
        babi: '+56998071900'
    }
};

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeWhatsAppButton();
    initializeFAQ();
    initializeContactForm();
    initializeSmoothScrolling();
});

// Navegación móvil
function initializeNavigation() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle del menú móvil
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }

    // Cerrar menú al hacer click en un enlace
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });

    // Cerrar menú al hacer click fuera
    document.addEventListener('click', function(e) {
        if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        }
    });

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
        } else {
            navbar.style.backgroundColor = '#FFFFFF';
            navbar.style.backdropFilter = 'none';
        }
    });
}

// Botón WhatsApp flotante
function initializeWhatsAppButton() {
    const whatsappBtn = document.getElementById('whatsapp-btn');
    
    if (whatsappBtn) {
        whatsappBtn.addEventListener('click', function() {
            const message = encodeURIComponent('Hola, me gustaría obtener más información sobre sus servicios legales.');
            const whatsappURL = `https://wa.me/${CONTACTS.whatsapp.replace(/[^0-9]/g, '')}?text=${message}`;
            window.open(whatsappURL, '_blank');
        });

        // Animación de entrada del botón
        setTimeout(() => {
            whatsappBtn.style.transform = 'scale(1)';
            whatsappBtn.style.opacity = '1';
        }, 1000);
    }
}

// FAQ Accordion
function initializeFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            
            // Cerrar todas las FAQ
            faqItems.forEach(faqItem => {
                faqItem.classList.remove('active');
                faqItem.querySelector('.faq-answer').classList.remove('active');
            });
            
            // Abrir la FAQ clickeada si no estaba activa
            if (!isActive) {
                item.classList.add('active');
                answer.classList.add('active');
            }
        });
    });
}

// Formulario de contacto
function initializeContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm()) {
                handleFormSubmission();
            }
        });

        // Validación en tiempo real del RUT
        const rutInput = document.getElementById('rut');
        if (rutInput) {
            rutInput.addEventListener('input', function(e) {
                formatRUT(e.target);
            });
        }

        // Validación en tiempo real del teléfono
        const phoneInput = document.getElementById('telefono');
        if (phoneInput) {
            phoneInput.addEventListener('input', function(e) {
                formatPhone(e.target);
            });
        }
    }
}

// Validación del formulario
function validateForm() {
    const nombre = document.getElementById('nombre').value.trim();
    const rut = document.getElementById('rut').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    
    let isValid = true;
    let errors = [];
    
    // Validar nombre
    if (nombre.length < 2) {
        errors.push('El nombre debe tener al menos 2 caracteres');
        isValid = false;
    }
    
    // Validar RUT
    if (!validateRUT(rut)) {
        errors.push('El RUT ingresado no es válido');
        isValid = false;
    }
    
    // Validar teléfono
    if (!validatePhone(telefono)) {
        errors.push('El teléfono debe tener un formato válido');
        isValid = false;
    }
    
    if (!isValid) {
        showFormErrors(errors);
    }
    
    return isValid;
}

// Validar RUT chileno
function validateRUT(rut) {
    if (!rut) return false;
    
    // Limpiar RUT
    const cleanRUT = rut.replace(/[^0-9kK]/g, '');
    
    if (cleanRUT.length < 8) return false;
    
    const body = cleanRUT.slice(0, -1);
    const dv = cleanRUT.slice(-1).toLowerCase();
    
    // Calcular dígito verificador
    let sum = 0;
    let multiplier = 2;
    
    for (let i = body.length - 1; i >= 0; i--) {
        sum += parseInt(body[i]) * multiplier;
        multiplier = multiplier === 7 ? 2 : multiplier + 1;
    }
    
    const expectedDV = 11 - (sum % 11);
    const finalDV = expectedDV === 11 ? '0' : expectedDV === 10 ? 'k' : expectedDV.toString();
    
    return dv === finalDV;
}

// Validar teléfono
function validatePhone(phone) {
    const phoneRegex = /^\+?56\s?[0-9]\s?[0-9]{4}\s?[0-9]{4}$|^[0-9]{8,9}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

// Formatear RUT
function formatRUT(input) {
    let value = input.value.replace(/[^0-9kK]/g, '');
    
    if (value.length > 1) {
        value = value.slice(0, -1).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + '-' + value.slice(-1);
    }
    
    input.value = value;
}

// Formatear teléfono
function formatPhone(input) {
    let value = input.value.replace(/[^0-9+]/g, '');
    
    if (value.startsWith('56') && !value.startsWith('+56')) {
        value = '+' + value;
    }
    
    if (value.startsWith('+569') && value.length > 4) {
        value = value.slice(0, 4) + ' ' + value.slice(4, 8) + ' ' + value.slice(8, 12);
    }
    
    input.value = value;
}

// Mostrar errores del formulario
function showFormErrors(errors) {
    // Remover alertas previas
    const existingAlert = document.querySelector('.form-alert');
    if (existingAlert) {
        existingAlert.remove();
    }
    
    // Crear nueva alerta
    const alertDiv = document.createElement('div');
    alertDiv.className = 'form-alert';
    alertDiv.style.cssText = `
        background-color: #f8d7da;
        color: #721c24;
        padding: 15px;
        border-radius: 5px;
        margin-bottom: 20px;
        border: 1px solid #f5c6cb;
    `;
    
    alertDiv.innerHTML = `
        <strong>Por favor corrige los siguientes errores:</strong>
        <ul style="margin: 10px 0 0 20px;">
            ${errors.map(error => `<li>${error}</li>`).join('')}
        </ul>
    `;
    
    const form = document.getElementById('contact-form');
    form.insertBefore(alertDiv, form.firstChild);
    
    // Scroll hacia el formulario
    alertDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// Manejar envío del formulario
function handleFormSubmission() {
    const formData = {
        nombre: document.getElementById('nombre').value,
        rut: document.getElementById('rut').value,
        telefono: document.getElementById('telefono').value,
        horaContacto: document.getElementById('hora-contacto').value,
        mensaje: document.getElementById('mensaje').value
    };
    
    // Crear mensaje para WhatsApp
    const whatsappMessage = createWhatsAppMessage(formData);
    const whatsappURL = `https://wa.me/${CONTACTS.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(whatsappMessage)}`;
    
    // Mostrar mensaje de éxito
    showSuccessMessage();
    
    // Abrir WhatsApp después de un breve delay
    setTimeout(() => {
        window.open(whatsappURL, '_blank');
    }, 1500);
    
    // Limpiar formulario
    document.getElementById('contact-form').reset();
}

// Crear mensaje para WhatsApp
function createWhatsAppMessage(data) {
    let message = `*Nueva Consulta Legal*\n\n`;
    message += `*Nombre:* ${data.nombre}\n`;
    message += `*RUT:* ${data.rut}\n`;
    message += `*Teléfono:* ${data.telefono}\n`;
    
    if (data.horaContacto) {
        message += `*Hora preferida de contacto:* ${data.horaContacto}\n`;
    }
    
    if (data.mensaje) {
        message += `\n*Consulta:*\n${data.mensaje}`;
    }
    
    message += `\n\n_Enviado desde abogadasaraucania.cl_`;
    
    return message;
}

// Mostrar mensaje de éxito
function showSuccessMessage() {
    // Remover alertas previas
    const existingAlert = document.querySelector('.form-alert');
    if (existingAlert) {
        existingAlert.remove();
    }
    
    const successDiv = document.createElement('div');
    successDiv.className = 'form-alert';
    successDiv.style.cssText = `
        background-color: #d4edda;
        color: #155724;
        padding: 20px;
        border-radius: 5px;
        margin-bottom: 20px;
        border: 1px solid #c3e6cb;
        text-align: center;
    `;
    
    successDiv.innerHTML = `
        <strong>¡Consulta enviada exitosamente!</strong><br>
        Te redirigiremos a WhatsApp para completar tu consulta.
    `;
    
    const form = document.getElementById('contact-form');
    form.insertBefore(successDiv, form.firstChild);
    
    // Remover mensaje después de 5 segundos
    setTimeout(() => {
        successDiv.remove();
    }, 5000);
}

// Navegación suave
function initializeSmoothScrolling() {
    // Manejar clicks en enlaces de navegación
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetSection.offsetTop - navbarHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Animaciones al hacer scroll
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observar elementos que se animan
    document.querySelectorAll('.area-card, .team-member, .faq-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Inicializar animaciones cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    // Delay para asegurar que el CSS esté cargado
    setTimeout(initializeScrollAnimations, 500);
});

// Manejar redimensionamiento de ventana
window.addEventListener('resize', function() {
    // Cerrar menú móvil si se redimensiona a desktop
    if (window.innerWidth > 768) {
        const navMenu = document.getElementById('nav-menu');
        const navToggle = document.getElementById('nav-toggle');
        
        if (navMenu && navToggle) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        }
    }
});

// Prevenir zoom en inputs en iOS
if (/iPad|iPhone|iPod/.test(navigator.userAgent)) {
    document.querySelectorAll('input, select, textarea').forEach(input => {
        input.addEventListener('focus', function() {
            if (parseFloat(input.style.fontSize) < 16) {
                input.style.fontSize = '16px';
            }
        });
    });
}
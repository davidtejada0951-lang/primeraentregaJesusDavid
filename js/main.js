AOS.init({
    duration: 800,
    once: true,
});

const form = document.getElementById('contactForm');
const feedbackDiv = document.getElementById('formFeedback');

if (form) {
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        
        const nombre = document.getElementById('nombre').value.trim();
        const correo = document.getElementById('correo').value.trim();
        const mensaje = document.getElementById('mensaje').value.trim();
        
        if (nombre === "" || correo === "" || mensaje === "") {
            mostrarMensaje('Por favor completa todos los campos.', 'danger');
            return;
        }

        if (!correo.includes('@') || !correo.includes('.')) {
            mostrarMensaje('Ingresa un correo electrónico.', 'danger');
            return;
        }

        if (nombre.length < 3) {
            mostrarMensaje('El nombre debe tener al menos 3 caracteres.', 'danger');
            return;
        }
        
        if (mensaje.length < 10) {
            mostrarMensaje('El mensaje debe tener al menos 10 caracteres.', 'danger');
            return;
        }

        mostrarMensaje('¡Mensaje enviado con éxito! Pronto nos comunicaremos contigo.', 'success');

        form.reset();

        setTimeout(() => {
            if (feedbackDiv) {
                feedbackDiv.innerHTML = '';
            }
        }, 4000);
    });
}

function mostrarMensaje(mensaje, tipo) {
    if (feedbackDiv) {
        const alertClass = tipo === 'success' ? 'alert-success' : 'alert-danger';
        feedbackDiv.innerHTML = `<div class="alert ${alertClass}">${mensaje}</div>`;

        setTimeout(() => {
            if (feedbackDiv.innerHTML !== '') {
                feedbackDiv.innerHTML = '';
            }
        }, 3000);
    }
}

const botonesDescarga = document.querySelectorAll('.btn-download-pdf');

botonesDescarga.forEach(boton => {
    boton.addEventListener('click', function() {
        const producto = this.getAttribute('data-producto') || 'documento';
        
        mostrarAlertaDescarga(producto);

        this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Descargando...';
        this.disabled = true;
        
        setTimeout(() => {
            this.innerHTML = '<i class="fas fa-download"></i> Descargar';
            this.disabled = false;
        }, 1500);
    });
});

function mostrarAlertaDescarga(producto) {
    const notificacion = document.createElement('div');
    notificacion.className = 'toast-notification';
    notificacion.innerHTML = `
        <div style="position: fixed; bottom: 20px; right: 20px; background-color: #0a2f44; color: white; padding: 12px 24px; border-radius: 50px; z-index: 9999; box-shadow: 0 4px 12px rgba(0,0,0,0.2); animation: fadeInUp 0.3s ease;">
            <i class="fas fa-check-circle me-2"></i> Descargando: ${producto}
        </div>
    `;
    
    document.body.appendChild(notificacion);

    setTimeout(() => {
        notificacion.style.opacity = '0';
        setTimeout(() => {
            if (notificacion.parentNode) {
                notificacion.parentNode.removeChild(notificacion);
            }
        }, 300);
    }, 2000);
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        if (href === "#" || href === "") return;
        
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href').substring(1);
        if (href === current) {
            link.classList.add('active');
            link.style.color = '#ffc107 !important';
        } else {
            link.style.color = 'white';
        }
    });
});

console.log("Sitio web del Semillero de Investigación Systech a Cargado correctamente");
console.log("Diseño responsive activo");
console.log("Animaciones AOS inicializadas");

const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .nav-link.active {
        color: #ffc107 !important;
        font-weight: bold;
    }
`;
document.head.appendChild(style);
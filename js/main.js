/**
 * ARCHIVO PRINCIPAL DE JAVASCRIPT
 * Contiene funcionalidades comunes para todo el sitio web
 * Autor: TechSolutions
 * Fecha: 2025
 */

// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 TechSolutions - Sitio web cargado correctamente');
    
    // Inicializar funcionalidades
    initNavigation();
    initScrollEffects();
    initAnimations();
    
    // Si estamos en la página de inicio, cargar noticias desde JSON
    if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
        if (typeof loadNewsFromJSON === 'function') {
            loadNewsFromJSON();
        }
    }
});

/**
 * NAVEGACIÓN Y MENÚ
 * Gestiona la navegación del sitio y el menú responsivo
 */
function initNavigation() {
    // Destacar página activa en el menú
    highlightActivePage();
    
    // Crear menú hamburguesa para móviles
    createMobileMenu();
    
    // Smooth scroll para enlaces internos
    initSmoothScroll();
}

// Destacar la página activa en el menú de navegación
function highlightActivePage() {
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const linkHref = link.getAttribute('href');
        
        // Comparar con la página actual
        if (linkHref === currentPage || 
            (currentPage === '' && linkHref === 'index.html') ||
            (currentPage === 'index.html' && linkHref === 'index.html')) {
            link.classList.add('active');
        }
    });
}

// Crear menú hamburguesa para dispositivos móviles
function createMobileMenu() {
    const navContainer = document.querySelector('.nav-container');
    const navLinks = document.querySelector('.nav-links');
    
    // Verificar si ya existe el botón
    if (document.querySelector('.menu-toggle')) {
        return;
    }
    
    // Crear botón hamburguesa
    const menuToggle = document.createElement('button');
    menuToggle.className = 'menu-toggle';
    menuToggle.innerHTML = '☰';
    menuToggle.setAttribute('aria-label', 'Abrir menú de navegación');
    menuToggle.setAttribute('aria-expanded', 'false');
    
    // Insertar botón antes de los enlaces
    navContainer.insertBefore(menuToggle, navLinks);
    
    // Event listener para el botón
    menuToggle.addEventListener('click', function() {
        const isActive = navLinks.classList.toggle('active');
        
        // Cambiar icono y aria-expanded
        if (isActive) {
            menuToggle.innerHTML = '✕';
            menuToggle.setAttribute('aria-label', 'Cerrar menú de navegación');
            menuToggle.setAttribute('aria-expanded', 'true');
        } else {
            menuToggle.innerHTML = '☰';
            menuToggle.setAttribute('aria-label', 'Abrir menú de navegación');
            menuToggle.setAttribute('aria-expanded', 'false');
        }
    });
    
    // Cerrar menú al hacer clic en un enlace
    navLinks.addEventListener('click', function() {
        navLinks.classList.remove('active');
        menuToggle.innerHTML = '☰';
        menuToggle.setAttribute('aria-label', 'Abrir menú de navegación');
        menuToggle.setAttribute('aria-expanded', 'false');
    });
    
    // Cerrar menú al hacer clic fuera
    document.addEventListener('click', function(e) {
        if (!navContainer.contains(e.target)) {
            navLinks.classList.remove('active');
            menuToggle.innerHTML = '☰';
            menuToggle.setAttribute('aria-label', 'Abrir menú de navegación');
            menuToggle.setAttribute('aria-expanded', 'false');
        }
    });
}

// Smooth scroll para enlaces internos
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/**
 * EFECTOS DE SCROLL
 * Gestiona animaciones y efectos basados en el scroll
 */
function initScrollEffects() {
    // Navbar transparente/sólida según scroll
    handleNavbarScroll();
    
    // Animaciones al hacer scroll
    handleScrollAnimations();
}

// Cambiar apariencia de la navbar según el scroll
function handleNavbarScroll() {
    const navbar = document.querySelector('nav');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.style.backgroundColor = 'rgba(10, 14, 39, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
        } else {
            navbar.style.backgroundColor = '';
            navbar.style.backdropFilter = '';
        }
    });
}

// Animaciones al hacer scroll
function handleScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            }
        });
    }, observerOptions);
    
    // Observar elementos que queremos animar
    const animatedElements = document.querySelectorAll('.service-card, .news-card, .about-content');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        observer.observe(el);
    });
}

/**
 * ANIMACIONES GENERALES
 * Inicializa animaciones y efectos visuales
 */
function initAnimations() {
    // Contadores animados (si hay números en la página)
    animateCounters();
    
    // Efectos de hover mejorados
    enhanceHoverEffects();
}

// Animar contadores numéricos
function animateCounters() {
    const counters = document.querySelectorAll('[data-counter]');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-counter'));
        const duration = 2000; // 2 segundos
        const step = target / (duration / 16); // 60fps
        let current = 0;
        
        const timer = setInterval(() => {
            current += step;
            counter.textContent = Math.floor(current);
            
            if (current >= target) {
                counter.textContent = target;
                clearInterval(timer);
            }
        }, 16);
    });
}

// Mejorar efectos de hover
function enhanceHoverEffects() {
    const cards = document.querySelectorAll('.service-card, .news-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

/**
 * UTILIDADES GENERALES
 * Funciones de utilidad para todo el sitio
 */

// Mostrar notificación
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button onclick="this.parentElement.remove()">×</button>
    `;
    
    // Agregar estilos si no existen
    if (!document.querySelector('#notification-styles')) {
        const styles = document.createElement('style');
        styles.id = 'notification-styles';
        styles.textContent = `
            .notification {
                position: fixed;
                top: 100px;
                right: 20px;
                padding: 1rem 1.5rem;
                border-radius: 5px;
                color: white;
                z-index: 2000;
                display: flex;
                align-items: center;
                gap: 1rem;
                animation: slideInRight 0.3s ease;
            }
            .notification-info { background: #667eea; }
            .notification-success { background: #28a745; }
            .notification-error { background: #dc3545; }
            .notification-warning { background: #ffc107; color: #333; }
            .notification button {
                background: none;
                border: none;
                color: inherit;
                font-size: 1.2rem;
                cursor: pointer;
                padding: 0;
                width: 20px;
                height: 20px;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(styles);
    }
    
    document.body.appendChild(notification);
    
    // Auto-remover después de 5 segundos
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Validar email
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Validar teléfono español
function validatePhone(phone) {
    const phoneRegex = /^[679][0-9]{8}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

// Validar solo letras
function validateLettersOnly(text) {
    const lettersRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
    return lettersRegex.test(text);
}

// Formatear fecha en español
function formatDateSpanish(date) {
    return new Date(date).toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Debounce function para optimizar eventos
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function para optimizar eventos de scroll
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Lazy loading para imágenes
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Manejar errores globales
window.addEventListener('error', function(e) {
    console.error('Error en el sitio web:', e.error);
});

// Manejar promesas rechazadas
window.addEventListener('unhandledrejection', function(e) {
    console.error('Promesa rechazada:', e.reason);
    e.preventDefault();
});

/**
 * CONFIGURACIÓN DE PERFORMANCE
 * Optimizaciones para mejorar el rendimiento
 */

// Precargar páginas importantes
function preloadPages() {
    const importantPages = ['galeria.html', 'presupuesto.html', 'contacto.html'];
    
    importantPages.forEach(page => {
        const link = document.createElement('link');
        link.rel = 'prefetch';
        link.href = page;
        document.head.appendChild(link);
    });
}

// Ejecutar precarga después de que la página esté completamente cargada
window.addEventListener('load', () => {
    setTimeout(preloadPages, 2000);
});

// Exportar funciones para uso en otros archivos
window.TechSolutions = {
    showNotification,
    validateEmail,
    validatePhone,
    validateLettersOnly,
    formatDateSpanish,
    debounce,
    throttle
};

/**
 * GALERÍA DE PROYECTOS
 */

// Datos de proyectos con imágenes reales
const projectsData = [
    {
        id: 1,
        title: "E-commerce ModernShop",
        category: "web",
        client: "ModernShop S.L.",
        description: "Plataforma de comercio electrónico completa con gestión de inventario, pagos seguros y panel de administración avanzado.",
        technologies: ["React", "Node.js", "MongoDB", "Stripe"],
        image: "https://images.unsplash.com/photo-1661956602116-aa6865609028?w=400&h=300&fit=crop",
        gallery: [
            "https://images.unsplash.com/photo-1661956602116-aa6865609028?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop"
        ],
        url: "https://modernshop-demo.com",
        year: "2024",
        duration: "4 meses",
        featured: true,
        stage: "Finalizado",
        progress: 100
    },
    {
        id: 2,
        title: "App FitTracker",
        category: "mobile",
        client: "FitLife Corp",
        description: "Aplicación móvil para seguimiento de ejercicios y nutrición con sincronización en tiempo real y análisis de progreso.",
        technologies: ["React Native", "Firebase", "Redux", "Charts.js"],
        image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=300&fit=crop",
        gallery: [
            "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=700&fit=crop",
            "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&h=700&fit=crop",
            "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=700&fit=crop"
        ],
        url: "https://fittracker-app.com",
        year: "2024",
        duration: "3 meses",
        featured: false,
        stage: "En progreso",
        progress: 65
    },
    {
        id: 3,
        title: "Sistema CRM CloudBiz",
        category: "cloud",
        client: "CloudBiz Solutions",
        description: "Sistema de gestión de relaciones con clientes escalable en AWS con análisis de datos en tiempo real.",
        technologies: ["Vue.js", "AWS Lambda", "DynamoDB", "API Gateway"],
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=300&fit=crop",
        gallery: [
            "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop"
        ],
        url: "https://cloudbiz-crm.com",
        year: "2023",
        duration: "6 meses",
        featured: true,
        stage: "En progreso",
        progress: 80
    },
    {
        id: 4,
        title: "Portal Corporativo TechCorp",
        category: "web",
        client: "TechCorp International",
        description: "Portal corporativo con intranet, gestión documental y sistema de comunicación interna para empresa multinacional.",
        technologies: ["Angular", "ASP.NET Core", "SQL Server", "Azure"],
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop",
        gallery: [
            "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop"
        ],
        url: "https://techcorp-portal.com",
        year: "2024",
        duration: "5 meses",
        featured: false,
        stage: "Inicio",
        progress: 20
    },
    {
        id: 5,
        title: "App DeliveryFast",
        category: "mobile",
        client: "DeliveryFast Ltd",
        description: "Aplicación de delivery con geolocalización en tiempo real, sistema de pagos integrado y notificaciones push.",
        technologies: ["Flutter", "Node.js", "PostgreSQL", "Google Maps API"],
        image: "https://images.unsplash.com/photo-1526367790999-0150786686a2?w=400&h=300&fit=crop",
        gallery: [
            "https://images.unsplash.com/photo-1526367790999-0150786686a2?w=400&h=700&fit=crop",
            "https://images.unsplash.com/photo-1476357471311-43c0db9fb2b4?w=400&h=700&fit=crop",
            "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=700&fit=crop"
        ],
        url: "https://deliveryfast-app.com",
        year: "2024",
        duration: "4 meses",
        featured: true,
        stage: "En progreso",
        progress: 50
    },
    {
        id: 6,
        title: "Infraestructura CloudScale",
        category: "cloud",
        client: "ScaleUp Ventures",
        description: "Migración completa a la nube con arquitectura de microservicios, auto-scaling y monitoreo 24/7.",
        technologies: ["Kubernetes", "Docker", "AWS ECS", "Terraform"],
        image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=300&fit=crop",
        gallery: [
            "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&h=600&fit=crop"
        ],
        url: "https://cloudscale-demo.com",
        year: "2023",
        duration: "8 meses",
        featured: false,
        stage: "Finalizado",
        progress: 100
    },
    {
        id: 7,
        title: "Landing VerdeEco",
        category: "web",
        client: "VerdeEco S.A.",
        description: "Landing informativa para iniciativa ambiental con formularios y secciones de impacto.",
        technologies: ["HTML", "CSS", "Vanilla JS"],
        image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=400&h=300&fit=crop",
        gallery: [
            "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=800&h=600&fit=crop"
        ],
        url: "https://verdeco-dummy.com",
        year: "2022",
        duration: "1 mes",
        featured: false,
        stage: "Finalizado",
        progress: 100
    },
    {
        id: 8,
        title: "App EduKids",
        category: "mobile",
        client: "EduKids Foundation",
        description: "Aplicación educativa para niños con minijuegos y seguimiento de progreso.",
        technologies: ["Flutter", "Firebase"],
        image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=300&fit=crop",
        gallery: [
            "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=700&fit=crop",
            "https://images.unsplash.com/photo-1596496181848-3091d4878b24?w=400&h=700&fit=crop"
        ],
        url: "",
        year: "2021",
        duration: "5 meses",
        featured: false,
        stage: "Finalizado",
        progress: 100
    }
];

// Inicializar galería si existe el contenedor
if (document.getElementById('gallery-container')) {
    document.addEventListener('DOMContentLoaded', function() {
        initializeFilters();
        const state = parseStateFromHash();
        applyFilters(state);
    });
}

// Cargar proyectos en la galería
function loadGallery(filterCategory = 'all', options = {}) {
    const galleryContainer = document.getElementById('gallery-container');
    if (!galleryContainer) return;
    
    galleryContainer.innerHTML = '';

    const searchTerm = (options.searchTerm || '').trim().toLowerCase();
    const sortOption = options.sortOption || 'default';
    const viewMode = options.view || 'grid';

    let filteredProjects = projectsData;
    if (filterCategory !== 'all') {
        filteredProjects = filteredProjects.filter(project => project.category === filterCategory);
    }

    if (searchTerm) {
        filteredProjects = filteredProjects.filter(project => {
            const inTitle = project.title.toLowerCase().includes(searchTerm);
            const inClient = project.client.toLowerCase().includes(searchTerm);
            const inTech = project.technologies.join(' ').toLowerCase().includes(searchTerm);
            return inTitle || inClient || inTech;
        });
    }

    switch (sortOption) {
        case 'featured':
            filteredProjects.sort((a, b) => (b.featured - a.featured) || (parseInt(b.year) - parseInt(a.year)));
            break;
        case 'alpha':
            filteredProjects.sort((a, b) => a.title.localeCompare(b.title));
            break;
        case 'newest':
            filteredProjects.sort((a, b) => parseInt(b.year) - parseInt(a.year));
            break;
        default:
            filteredProjects.sort((a, b) => (b.featured - a.featured) || (parseInt(b.year) - parseInt(a.year)));
    }

    galleryContainer.classList.remove('list-view');
    
    if (filteredProjects.length === 0) {
        galleryContainer.innerHTML = '<p class="no-results">No se han encontrado proyectos.</p>';
    } else {
        if (viewMode === 'list') {
            galleryContainer.classList.add('list-view');
            renderListView(filteredProjects);
        } else {
            filteredProjects.forEach((project, index) => {
                const projectCard = createProjectCard(project, index);
                galleryContainer.appendChild(projectCard);
            });
        }
    }

    updateFilterCounts(searchTerm);

    setTimeout(() => {
        initGalleryAnimations();
        initLazyLoading();
    }, 100);
}

function renderListView(projects) {
    const galleryContainer = document.getElementById('gallery-container');

    projects.forEach(project => {
        const item = document.createElement('div');
        item.className = 'list-item';
        item.innerHTML = `
            <div class="list-thumb"><img src="${project.image}" alt="${project.title}"></div>
            <div class="list-body">
                <h3>${project.title} <span class="list-client">— ${project.client}</span></h3>
                <p class="list-desc">${project.description}</p>
                <div class="list-meta">
                    <div class="list-techs">${project.technologies.map(t=>`<span class="tech-badge">${t}</span>`).join('')}</div>
                    <div class="list-year">${project.year} • ${project.duration}</div>
                </div>
                <div class="list-progress-row">
                    <div class="list-progress-bar"><div class="list-progress-fill" style="width:${project.progress}%"></div></div>
                    <div class="list-progress-text">${project.progress}% — ${project.stage}</div>
                </div>
                <div class="list-actions">
                    <button class="btn-view" onclick="openProjectModal(${project.id})"><i class="fa-solid fa-eye"></i> Ver</button>
                    ${project.url ? `<a class="btn-link" href="${project.url}" target="_blank"><i class="fa-solid fa-globe"></i> Sitio</a>` : ''}
                </div>
            </div>
        `;
        galleryContainer.appendChild(item);
    });
}

function createProjectCard(project, index) {
    const projectCard = document.createElement('div');
    projectCard.className = `gallery-item ${project.category}`;
    projectCard.setAttribute('data-project-id', project.id);
    projectCard.style.animationDelay = `${index * 0.1}s`;

    projectCard.innerHTML = `
        <div class="project-image">
            <img src="${project.image}" alt="${project.title}">
            <div class="project-overlay">
                <div class="project-info">
                    <h3>${project.title}</h3>
                    <p class="project-client">${project.client}</p>
                    <div class="project-technologies">
                        ${project.technologies.slice(0, 3).map(tech => `<span class="tech-badge">${tech}</span>`).join('')}
                    </div>
                </div>
                <div class="project-actions">
                    <button onclick="openProjectModal(${project.id})" class="btn-view">
                        <i class="fa-solid fa-eye"></i> Ver detalles
                    </button>
                    ${project.url ? `<a href="${project.url}" target="_blank" class="btn-link"><i class="fa-solid fa-globe"></i> Ver sitio</a>` : ''}
                </div>
                <div class="project-progress-bar">
                    <div class="progress" style="width:${project.progress}%"></div>
                </div>
            </div>
            ${project.featured ? '<div class="project-badge"><i class="fa-solid fa-star"></i> Destacado</div>' : ''}
            <div class="project-status">${project.stage} <span class="project-status-percent">${project.progress}%</span></div>
        </div>
    `;

    projectCard.addEventListener('click', function(e) {
        if (!e.target.closest('.btn-view') && !e.target.closest('.btn-link')) {
            openProjectModal(project.id);
        }
    });

    return projectCard;
}

function initializeFilters() {
    const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
    const searchInput = document.getElementById('gallery-search');
    const sortSelect = document.getElementById('gallery-sort');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            filterButtons.forEach(btn => {
                btn.classList.remove('active');
                btn.setAttribute('aria-pressed', 'false');
            });
            this.classList.add('active');
            this.setAttribute('aria-pressed', 'true');
            applyFilters();
        });
    });

    if (searchInput) {
        searchInput.addEventListener('input', debounce(() => {
            applyFilters();
        }, 300));
    }

    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            applyFilters();
        });
    }

    window.addEventListener('hashchange', function() {
        const state = parseStateFromHash();
        applyFilters(state, {replaceHash: false});
    });

    const viewGridBtn = document.getElementById('view-grid-btn');
    const viewListBtn = document.getElementById('view-list-btn');

    if (viewGridBtn && viewListBtn) {
        viewGridBtn.addEventListener('click', function() {
            viewGridBtn.classList.add('active');
            viewGridBtn.setAttribute('aria-pressed', 'true');
            viewListBtn.classList.remove('active');
            viewListBtn.setAttribute('aria-pressed', 'false');
            applyFilters(null, { replaceHash: true });
        });

        viewListBtn.addEventListener('click', function() {
            viewListBtn.classList.add('active');
            viewListBtn.setAttribute('aria-pressed', 'true');
            viewGridBtn.classList.remove('active');
            viewGridBtn.setAttribute('aria-pressed', 'false');
            applyFilters(null, { replaceHash: true });
        });
    }

    updateFilterCounts('');
}

function applyFilters(state = null, opts = { replaceHash: true }) {
    const searchInput = document.getElementById('gallery-search');
    const sortSelect = document.getElementById('gallery-sort');
    const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));

    let filter = 'all';
    let search = '';
    let sort = 'default';

    if (state) {
        filter = state.filter || 'all';
        search = state.search || '';
        sort = state.sort || 'default';
    } else {
        const activeBtn = document.querySelector('.filter-btn.active');
        if (activeBtn) filter = activeBtn.getAttribute('data-filter') || 'all';
        if (searchInput) search = searchInput.value || '';
        if (sortSelect) sort = sortSelect.value || 'default';
    }

    if (searchInput) searchInput.value = search;
    if (sortSelect) sortSelect.value = sort;
    filterButtons.forEach(btn => {
        const isActive = btn.getAttribute('data-filter') === filter;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    let viewUi = 'grid';
    const viewGridBtn = document.getElementById('view-grid-btn');
    const viewListBtn = document.getElementById('view-list-btn');
    if (viewGridBtn && viewGridBtn.classList.contains('active')) viewUi = 'grid';
    if (viewListBtn && viewListBtn.classList.contains('active')) viewUi = 'list';

    if (opts.replaceHash) {
        const hash = `#filter=${encodeURIComponent(filter)}&search=${encodeURIComponent(search)}&sort=${encodeURIComponent(sort)}&view=${encodeURIComponent(viewUi)}`;
        history.replaceState(null, '', hash);
    }

    loadGallery(filter, { searchTerm: search, sortOption: sort, view: viewUi });
}

function parseStateFromHash() {
    const raw = location.hash.replace(/^#/, '');
    const params = new URLSearchParams(raw);
    return {
        filter: params.get('filter') || 'all',
        search: params.get('search') ? decodeURIComponent(params.get('search')) : '',
        sort: params.get('sort') || 'default',
        view: params.get('view') || 'grid'
    };
}

function updateFilterCounts(searchTerm = '') {
    const counts = {
        all: 0,
        web: 0,
        mobile: 0,
        cloud: 0
    };

    projectsData.forEach(project => {
        const matchesSearch = !searchTerm || (
            project.title.toLowerCase().includes(searchTerm) ||
            project.client.toLowerCase().includes(searchTerm) ||
            project.technologies.join(' ').toLowerCase().includes(searchTerm)
        );

        if (matchesSearch) {
            counts.all++;
            if (counts[project.category] !== undefined) counts[project.category]++;
        }
    });

    document.querySelectorAll('.filter-btn').forEach(btn => {
        const key = btn.getAttribute('data-filter');
        const span = btn.querySelector('.filter-count');
        if (span) {
            span.textContent = `(${counts[key] !== undefined ? counts[key] : counts['all']})`;
        }
    });
}

function initGalleryAnimations() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px) scale(0.9)';
        
        setTimeout(() => {
            item.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0) scale(1)';
        }, index * 100);
    });
}

function openProjectModal(projectId) {
    const project = projectsData.find(p => p.id === projectId);
    if (!project) return;

    const modal = document.getElementById('project-modal');
    const modalBody = modal.querySelector('.modal-body');

    modalBody.innerHTML = `
        <div class="modal-header">
            <div class="modal-meta">
                <span class="modal-category">${getCategoryName(project.category)}</span>
                <span class="modal-year">${project.year}</span>
            </div>
            <h2>${project.title}</h2>
            <p class="modal-client">Cliente: ${project.client}</p>
        </div>
        
        <div class="modal-gallery">
            <div class="gallery-main">
                <img src="${project.gallery[0]}" alt="${project.title}" id="main-gallery-image">
            </div>
            <div class="gallery-thumbs">
                ${project.gallery.map((img, index) => `
                    <img src="${img}" alt="${project.title} ${index + 1}" 
                         onclick="changeMainImage('${img}')" 
                         class="gallery-thumb ${index === 0 ? 'active' : ''}">
                `).join('')}
            </div>
        </div>
        
        <div class="modal-content">
            <div class="project-description">
                <h3><i class="fa-solid fa-clipboard"></i> Descripción del Proyecto</h3>
                <p>${project.description}</p>
            </div>
            
            <div class="project-details">
                <div class="detail-item">
                    <h4><i class="fa-solid fa-tools"></i> Tecnologías Utilizadas</h4>
                    <div class="technologies-list">
                        ${project.technologies.map(tech => `<span class="tech-badge-large">${tech}</span>`).join('')}
                    </div>
                </div>
                
                <div class="detail-item">
                    <h4><i class="fa-solid fa-hourglass-half"></i> Duración del Proyecto</h4>
                    <p>${project.duration}</p>
                </div>

                <div class="detail-item">
                    <h4><i class="fa-solid fa-chart-simple"></i> Progreso</h4>
                    <div class="modal-progress">
                        <div class="modal-progress-bar"><div class="modal-progress-fill" style="width:${project.progress}%"></div></div>
                        <p class="modal-progress-text">${project.progress}% — <strong>${project.stage}</strong></p>
                    </div>
                </div>
                
                ${project.url ? `
                    <div class="detail-item">
                        <h4><i class="fa-solid fa-link"></i> Enlace al Proyecto</h4>
                        <a href="${project.url}" target="_blank" class="project-link">
                            Visitar ${project.title} →
                        </a>
                    </div>
                ` : ''}
            </div>
        </div>
    `;

    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
}

function closeProjectModal() {
    const modal = document.getElementById('project-modal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
    
    setTimeout(() => {
        modal.style.display = 'none';
    }, 300);
}

function changeMainImage(imageSrc) {
    const mainImage = document.getElementById('main-gallery-image');
    const thumbs = document.querySelectorAll('.gallery-thumb');
    
    mainImage.src = imageSrc;
    
    thumbs.forEach(thumb => {
        thumb.classList.remove('active');
        if (thumb.src === imageSrc) {
            thumb.classList.add('active');
        }
    });
}

function getCategoryName(category) {
    const categories = {
        'web': '<i class="fa-solid fa-globe"></i> Desarrollo Web',
        'mobile': '<i class="fa-solid fa-mobile-screen-button"></i> Apps Móviles',
        'cloud': '<i class="fa-solid fa-cloud"></i> Cloud Solutions'
    };
    return categories[category] || category;
}

// Cerrar modal con ESC
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeProjectModal();
    }
});

// Función para toggle FAQ
function toggleFaq(element) {
    const faqItem = element.parentElement;
    const faqAnswer = faqItem.querySelector('.faq-answer');
    const faqIcon = element.querySelector('.faq-icon');
    
    document.querySelectorAll('.faq-item').forEach(item => {
        if (item !== faqItem && item.classList.contains('active')) {
            item.classList.remove('active');
            item.querySelector('.faq-answer').style.maxHeight = null;
            item.querySelector('.faq-icon').textContent = '+';
        }
    });
    
    if (faqItem.classList.contains('active')) {
        faqItem.classList.remove('active');
        faqAnswer.style.maxHeight = null;
        faqIcon.textContent = '+';
    } else {
        faqItem.classList.add('active');
        faqAnswer.style.maxHeight = faqAnswer.scrollHeight + 'px';
        faqIcon.textContent = '−';
    }
}
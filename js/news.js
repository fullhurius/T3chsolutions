/**
 * GESTIÓN DE NOTICIAS
 * Carga y muestra noticias desde archivo JSON externo
 * Autor: TechSolutions
 * Fecha: 2025
 */

let newsData = [];

// Cargar noticias desde archivo JSON
async function loadNewsFromJSON() {
    try {
        console.log('📰 Cargando noticias desde JSON...');
        
        const response = await fetch('data/news.json');
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        newsData = data.noticias;
        
        console.log(`✅ ${newsData.length} noticias cargadas desde JSON`);
        
        // Cargar las noticias en la página
        displayNews();
        
    } catch (error) {
        console.error('❌ Error al cargar noticias desde JSON:', error);
        showNewsError();
    }
}

function displayNews() {
    const newsContainer = document.getElementById('news-container');
    
    if (!newsContainer) {
        console.warn('Contenedor de noticias no encontrado');
        return;
    }
    
    newsContainer.innerHTML = '';
    const displayNewsItems = newsData.slice(0, 3);
    
    displayNewsItems.forEach((news, index) => {
        const newsCard = createNewsCard(news, index);
        newsContainer.appendChild(newsCard);
    });
    
    setTimeout(() => {
        initNewsEffects();
    }, 100);
}

function createNewsCard(news, index) {
    const newsCard = document.createElement('div');
    newsCard.className = 'news-card';
    newsCard.setAttribute('data-news-id', news.id);
    newsCard.style.animationDelay = `${index * 0.2}s`;
    
    const formattedDate = formatDateSpanish(news.date);
    
    newsCard.innerHTML = `
        <div class="news-image-container">
            <img src="${news.image}" alt="${news.title}" loading="lazy" onerror="this.src='https://via.placeholder.com/800x500/0a0e27/00ff41?text=TechSolutions+News'">
            ${news.featured ? '<span class="news-badge">⭐ Destacado</span>' : ''}
            <div class="news-category">${news.category}</div>
        </div>
        <div class="news-content">
            <div class="news-meta">
                <span class="news-date">📅 ${formattedDate}</span>
                <span class="news-author">👤 ${news.author}</span>
            </div>
            <h3 class="news-title">${news.title}</h3>
            <p class="news-excerpt">${news.excerpt}</p>
            <div class="news-tags">
                ${news.tags.map(tag => `<span class="news-tag">#${tag}</span>`).join('')}
            </div>
            <button class="news-read-more" onclick="openNewsModal(${news.id})">
                Leer más <span class="arrow">→</span>
            </button>
        </div>
    `;
    
    newsCard.addEventListener('click', function(e) {
        if (!e.target.classList.contains('news-read-more')) {
            openNewsModal(news.id);
        }
    });
    
    return newsCard;
}

function showNewsError() {
    const newsContainer = document.getElementById('news-container');
    if (newsContainer) {
        newsContainer.innerHTML = `
            <div class="news-error">
                <div class="error-icon">⚠️</div>
                <h3>Error al cargar noticias</h3>
                <p>No se pudieron cargar las noticias en este momento. Por favor, inténtalo más tarde.</p>
                <button onclick="loadNewsFromJSON()" class="retry-btn">Reintentar</button>
            </div>
        `;
    }
}

function initNewsEffects() {
    const newsCards = document.querySelectorAll('.news-card');
    
    newsCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 200);
        
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

function openNewsModal(newsId) {
    const news = newsData.find(n => n.id === newsId);
    if (!news) return;
    
    let modal = document.getElementById('news-modal');
    if (!modal) {
        modal = createNewsModal();
        document.body.appendChild(modal);
    }
    
    const modalContent = modal.querySelector('.modal-body');
    modalContent.innerHTML = `
        <div class="modal-header">
            <div class="modal-meta">
                <span class="modal-category">${news.category}</span>
                <span class="modal-date">${formatDateSpanish(news.date)}</span>
            </div>
            <h2>${news.title}</h2>
            <div class="modal-author">Por ${news.author}</div>
        </div>
        <img src="${news.image}" alt="${news.title}" class="modal-image" onerror="this.src='https://via.placeholder.com/1200x600/0a0e27/00ff41?text=TechSolutions'">
        <div class="modal-text">
            <p class="modal-excerpt">${news.excerpt}</p>
            <div class="modal-content-text">
                ${news.content.split('\n').map(p => `<p>${p}</p>`).join('')}
            </div>
        </div>
        <div class="modal-tags">
            ${news.tags.map(tag => `<span class="modal-tag">#${tag}</span>`).join('')}
        </div>
    `;
    
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
}

function createNewsModal() {
    const modal = document.createElement('div');
    modal.id = 'news-modal';
    modal.className = 'news-modal';
    
    modal.innerHTML = `
        <div class="modal-overlay" onclick="closeNewsModal()"></div>
        <div class="modal-container">
            <button class="modal-close" onclick="closeNewsModal()" aria-label="Cerrar modal">×</button>
            <div class="modal-body"></div>
        </div>
    `;
    
    addNewsModalStyles();
    return modal;
}

function closeNewsModal() {
    const modal = document.getElementById('news-modal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
        
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300);
    }
}

function addNewsModalStyles() {
    if (document.getElementById('news-modal-styles')) return;
    
    const styles = document.createElement('style');
    styles.id = 'news-modal-styles';
    styles.textContent = `
        .news-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100vh;
            background: rgba(10, 14, 39, 0.95);
            display: none;
            justify-content: center;
            align-items: center;
            z-index: 3000;
            opacity: 0;
            transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
            backdrop-filter: blur(10px);
        }
        
        .news-modal.active {
            opacity: 1;
        }
        
        .modal-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
        }
        
        .modal-container {
            background: var(--card-bg);
            border-radius: 20px;
            max-width: 900px;
            max-height: 90vh;
            width: 90%;
            overflow-y: auto;
            position: relative;
            transform: scale(0.9);
            transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
            box-shadow: 0 25px 50px -12px rgba(0, 255, 65, 0.3);
            border: 2px solid rgba(0, 255, 65, 0.3);
        }
        
        .modal-container::-webkit-scrollbar {
            width: 10px;
        }
        
        .modal-container::-webkit-scrollbar-track {
            background: var(--darker-bg);
        }
        
        .modal-container::-webkit-scrollbar-thumb {
            background: var(--primary-neon);
            border-radius: 5px;
            box-shadow: 0 0 10px var(--primary-neon);
        }
        
        .news-modal.active .modal-container {
            transform: scale(1);
        }
        
        .modal-close {
            position: sticky;
            top: 15px;
            float: right;
            background: var(--primary-neon);
            border: none;
            font-size: 2rem;
            cursor: pointer;
            color: var(--dark-bg);
            z-index: 10;
            width: 40px;
            height: 40px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s ease;
            box-shadow: 0 0 20px var(--primary-neon);
            margin: 10px 10px 0 0;
        }
        
        .modal-close:hover {
            transform: rotate(90deg);
            box-shadow: 0 0 30px var(--primary-neon);
        }
        
        .modal-body {
            padding: 2rem;
            color: var(--text-primary);
        }
        
        .modal-header {
            margin-bottom: 1.5rem;
        }
        
        .modal-meta {
            display: flex;
            gap: 1rem;
            margin-bottom: 1rem;
        }
        
        .modal-category {
            background: var(--primary-neon);
            color: var(--dark-bg);
            padding: 0.25rem 0.75rem;
            border-radius: 15px;
            font-size: 0.8rem;
            font-weight: bold;
            box-shadow: 0 0 10px var(--primary-neon);
        }
        
        .modal-date {
            color: var(--text-secondary);
            font-size: 0.9rem;
        }
        
        .modal-header h2 {
            font-size: 2rem;
            color: var(--primary-neon);
            margin-bottom: 0.5rem;
            line-height: 1.3;
            text-shadow: 0 0 10px var(--glow-color);
        }
        
        .modal-author {
            color: var(--accent);
            font-weight: 500;
        }
        
        .modal-image {
            width: 100%;
            height: 400px;
            object-fit: cover;
            border-radius: 10px;
            margin-bottom: 1.5rem;
            border: 2px solid rgba(0, 255, 65, 0.2);
            box-shadow: 0 10px 30px rgba(0, 255, 65, 0.2);
        }
        
        .modal-excerpt {
            font-size: 1.1rem;
            color: var(--text-secondary);
            font-style: italic;
            margin-bottom: 1.5rem;
            padding: 1rem;
            background: rgba(0, 255, 65, 0.05);
            border-left: 4px solid var(--primary-neon);
            border-radius: 5px;
        }
        
        .modal-content-text p {
            margin-bottom: 1rem;
            line-height: 1.8;
            color: var(--text-secondary);
        }
        
        .modal-tags {
            margin-top: 2rem;
            padding-top: 1rem;
            border-top: 1px solid rgba(0, 255, 65, 0.2);
        }
        
        .modal-tag {
            display: inline-block;
            background: rgba(0, 255, 65, 0.1);
            color: var(--primary-neon);
            padding: 0.25rem 0.5rem;
            border-radius: 10px;
            font-size: 0.8rem;
            margin-right: 0.5rem;
            margin-bottom: 0.5rem;
            border: 1px solid rgba(0, 255, 65, 0.3);
        }
        
        .news-image-container {
            position: relative;
            overflow: hidden;
            border-radius: 15px 15px 0 0;
        }
        
        .news-badge {
            position: absolute;
            top: 10px;
            left: 10px;
            background: var(--primary-neon);
            color: var(--dark-bg);
            padding: 0.25rem 0.75rem;
            border-radius: 15px;
            font-size: 0.8rem;
            font-weight: bold;
            z-index: 2;
            box-shadow: 0 0 20px var(--primary-neon);
        }
        
        .news-category {
            position: absolute;
            top: 10px;
            right: 10px;
            background: rgba(0, 255, 65, 0.9);
            color: var(--dark-bg);
            padding: 0.25rem 0.75rem;
            border-radius: 15px;
            font-size: 0.8rem;
            font-weight: bold;
            box-shadow: 0 0 15px var(--primary-neon);
        }
        
        .news-meta {
            display: flex;
            gap: 1rem;
            margin-bottom: 0.75rem;
            font-size: 0.85rem;
        }
        
        .news-date, .news-author {
            color: var(--primary-neon);
        }
        
        .news-tags {
            margin: 1rem 0;
        }
        
        .news-tag {
            display: inline-block;
            background: rgba(0, 255, 65, 0.1);
            color: var(--primary-neon);
            padding: 0.2rem 0.5rem;
            border-radius: 10px;
            font-size: 0.75rem;
            margin-right: 0.5rem;
            margin-bottom: 0.25rem;
            border: 1px solid rgba(0, 255, 65, 0.3);
        }
        
        .news-read-more {
            background: transparent;
            color: var(--primary-neon);
            border: 2px solid var(--primary-neon);
            padding: 0.75rem 1.5rem;
            border-radius: 25px;
            cursor: pointer;
            font-weight: 500;
            transition: all 0.3s ease;
            margin-top: 1rem;
            box-shadow: 0 0 20px rgba(0, 255, 65, 0.2);
        }
        
        .news-read-more:hover {
            background: var(--primary-neon);
            color: var(--dark-bg);
            transform: translateY(-2px);
            box-shadow: 0 5px 25px rgba(0, 255, 65, 0.5);
        }
        
        .news-read-more .arrow {
            margin-left: 0.5rem;
            transition: transform 0.3s ease;
        }
        
        .news-read-more:hover .arrow {
            transform: translateX(5px);
        }

        .news-error {
            text-align: center;
            padding: 3rem;
            background: var(--card-bg);
            border-radius: 15px;
            border: 2px solid rgba(255, 65, 65, 0.3);
        }

        .error-icon {
            font-size: 3rem;
            margin-bottom: 1rem;
        }

        .retry-btn {
            background: var(--primary-neon);
            color: var(--dark-bg);
            border: none;
            padding: 0.75rem 1.5rem;
            border-radius: 25px;
            cursor: pointer;
            font-weight: bold;
            margin-top: 1rem;
            transition: all 0.3s ease;
        }

        .retry-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 25px rgba(0, 255, 65, 0.5);
        }
    `;
    
    document.head.appendChild(styles);
}

function formatDateSpanish(dateString) {
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    return new Date(dateString).toLocaleDateString('es-ES', options);
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    loadNewsFromJSON();
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeNewsModal();
        }
    });
});

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        loadNewsFromJSON,
        openNewsModal,
        closeNewsModal
    };
}
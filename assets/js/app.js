/**
 * ANNIE STUDIO - APP LOGIC
 * Alpine.js components y lógica de la aplicación
 */

document.addEventListener('alpine:init', () => {
    
    // Componente principal de datos
    Alpine.data('annieData', () => ({
        
        // ==========================================
        // ESTADO
        // ==========================================
        
        // Navegación
        scrolled: false,
        mobileMenuOpen: false,
        
        // Servicios
        activeService: 'corte',
        
        // Artistas
        currentSlide: 0,
        showArtistModal: false,
        selectedArtist: null,
        
        // Reviews
        currentReview: 0,
        
        // ==========================================
        // DATOS
        // ==========================================
        
        services: ANNIE_DATA.services,
        artists: ANNIE_DATA.artists,
        reviews: ANNIE_DATA.reviews,
        
        // ==========================================
        // COMPUTED / GETTERS
        // ==========================================
        
        /**
         * Calcula cuántos artistas mostrar según el ancho de pantalla
         */
        get visibleArtists() {
            if (window.innerWidth >= 1024) return 3;
            if (window.innerWidth >= 768) return 2;
            return 1;
        },
        
        /**
         * Calcula cuántas reviews mostrar según el ancho de pantalla
         */
        get visibleReviews() {
            if (window.innerWidth >= 1024) return 3;
            if (window.innerWidth >= 768) return 2;
            return 1;
        },
        
        // ==========================================
        // MÉTODOS DE INICIALIZACIÓN
        // ==========================================
        
        init() {
            // Watch para cambios en scroll (ya manejado por @scroll.window)
            this.$watch('scrolled', (value) => {
                // Aquí puedes agregar lógica adicional cuando cambia el scroll
                // console.log('Scrolled:', value);
            });
            
            // Reset carruseles al cambiar tamaño de pantalla
            window.addEventListener('resize', () => {
                this.currentSlide = 0;
                this.currentReview = 0;
            });
        },
        
        // ==========================================
        // MÉTODOS - CARRUSEL ARTISTAS
        // ==========================================
        
        /**
         * Avanza al siguiente slide de artistas
         */
        next() {
            const maxSlide = this.artists.length - this.visibleArtists;
            this.currentSlide = (this.currentSlide + 1) % (maxSlide + 1);
        },
        
        /**
         * Retrocede al slide anterior de artistas
         */
        prev() {
            const maxSlide = this.artists.length - this.visibleArtists;
            this.currentSlide = this.currentSlide === 0 
                ? maxSlide 
                : this.currentSlide - 1;
        },
        
        // ==========================================
        // MÉTODOS - MODAL ARTISTAS
        // ==========================================
        
        /**
         * Abre el modal con la información del artista
         * @param {Object} artist - Datos del artista
         */
        openModal(artist) {
            this.selectedArtist = artist;
            this.showArtistModal = true;
            document.body.style.overflow = 'hidden'; // Prevenir scroll
            
            // Anunciar a lectores de pantalla
            this.announceToScreenReader(`Abierto perfil de ${artist.name}`);
        },
        
        /**
         * Cierra el modal del artista
         */
        closeModal() {
            this.showArtistModal = false;
            this.selectedArtist = null;
            document.body.style.overflow = 'auto'; // Restaurar scroll
            
            // Retornar foco al elemento que abrió el modal (mejora accesibilidad)
            setTimeout(() => {
                document.querySelector('[aria-label="Artista anterior"]')?.focus();
            }, 100);
        },
        
        // ==========================================
        // MÉTODOS - CARRUSEL REVIEWS
        // ==========================================
        
        /**
         * Avanza al siguiente slide de reviews
         */
        nextReview() {
            const maxSlide = this.reviews.length - this.visibleReviews;
            this.currentReview = (this.currentReview + 1) % (maxSlide + 1);
        },
        
        /**
         * Retrocede al slide anterior de reviews
         */
        prevReview() {
            const maxSlide = this.reviews.length - this.visibleReviews;
            this.currentReview = this.currentReview === 0 
                ? maxSlide 
                : this.currentReview - 1;
        },
        
        // ==========================================
        // UTILIDADES
        // ==========================================
        
        /**
         * Anuncia mensajes a lectores de pantalla (accesibilidad)
         * @param {string} message - Mensaje a anunciar
         */
        announceToScreenReader(message) {
            const announcer = document.createElement('div');
            announcer.setAttribute('aria-live', 'polite');
            announcer.setAttribute('aria-atomic', 'true');
            announcer.className = 'sr-only';
            announcer.textContent = message;
            document.body.appendChild(announcer);
            
            setTimeout(() => {
                document.body.removeChild(announcer);
            }, 1000);
        }
    }));
    
});

// ==========================================
// UTILIDADES GLOBALES
// ==========================================

/**
 * Scroll suave para enlaces internos
 */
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

/**
 * Lazy loading de imágenes (fallback para navegadores antiguos)
 */
if ('loading' in HTMLImageElement.prototype) {
    // El navegador soporta lazy loading nativo
    console.log('Lazy loading nativo soportado');
} else {
    // Fallback: cargar imágenes inmediatamente
    console.log('Lazy loading no soportado, cargando imágenes inmediatamente');
    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
        img.src = img.dataset.src || img.src;
    });
}

/**
 * Precarga de imágenes críticas
 */
window.addEventListener('load', () => {
    const criticalImages = [
        'assets/images/hero/hero-bg.jpg'
    ];
    
    criticalImages.forEach(src => {
        const img = new Image();
        img.src = src;
    });
});
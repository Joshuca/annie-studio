/**
 * ANNIE STUDIO - DATA
 * Datos estáticos del sitio web
 */

const ANNIE_DATA = {
    // ==========================================
    // SERVICIOS
    // ==========================================
    services: {
        corte: {
            title: 'CORTE DE CABELLO',
            description: 'Nuestros cortes de cabello son diseñados para resaltar tu belleza natural y adaptarse a tu estilo de vida. Utilizamos técnicas de vanguardia y análisis de rostro para crear un look personalizado que realce tus facciones. Desde cortes clásicos hasta las últimas tendencias, nuestros estilistas expertos te asesorarán para encontrar el estilo perfecto que se ajuste a tu personalidad y tipo de cabello.',
            items: [
                { name: 'Corte de cabello en el interno', price: '199 PEN' },
                { name: 'Corte de cabello por un profesional', price: '229 PEN' },
                { name: 'Corte puntas', price: '99 PEN' }
            ],
            image: 'assets/images/servicios/corte.webp'
        },
        colocacion: {
            title: 'COLOCACIÓN',
            description: 'Extensiones de alta calidad para dar volumen y longitud a tu cabello. Utilizamos técnicas avanzadas que no dañan tu cabello natural, con resultados naturales y duraderos. Disponemos de diferentes métodos de colocación adaptados a tus necesidades y estilo de vida.',
            items: [
                { name: 'Extensiones tape', price: '350 PEN' },
                { name: 'Extensiones queratina', price: '450 PEN' },
                { name: 'Extensiones cosidas', price: '550 PEN' }
            ],
            image: 'assets/images/servicios/colocacion.webp'
        },
        colorante: {
            title: 'COLORANTE',
            description: 'Coloración profesional con productos de primera línea. Desde tonos naturales hasta los más atrevidos, nuestros coloristas crearán el look perfecto para ti. Utilizamos técnicas como balayage, mechas, reflejos y tinte global para lograr resultados espectaculares.',
            items: [
                { name: 'Tinte completo', price: '180 PEN' },
                { name: 'Mechas/balayage', price: '280 PEN' },
                { name: 'Retoque de raíz', price: '120 PEN' }
            ],
            image: 'assets/images/servicios/colorante.webp'
        },
        tratamiento: {
            title: 'TRATAMIENTO',
            description: 'Tratamientos capilares intensivos para restaurar, hidratar y fortalecer tu cabello. Utilizamos tecnología de punta y productos de alta gama para resultados visibles desde la primera sesión. Ideal para cabellos dañados, secos o que necesitan un extra de cuidado.',
            items: [
                { name: 'Hidratación profunda', price: '150 PEN' },
                { name: 'Keratina brasileña', price: '380 PEN' },
                { name: 'Botox capilar', price: '280 PEN' }
            ],
            image: 'assets/images/servicios/tratamiento.webp'
        }
    },

    // ==========================================
    // ARTISTAS
    // ==========================================
    artists: [
        {
            id: 1,
            name: 'ANA MARÍA PEÑALOZA',
            role: 'Estilista - Peluquera',
            specialty: 'Experta en tintura',
            experience: '8 años de experiencia',
            bio: 'Especialista en coloración avanzada y técnicas de balayage. Certificada por L\'Oréal Professionnel y con formación continua en las últimas tendencias internacionales. Su pasión por el color la ha convertido en una de las coloristas más solicitadas de Arequipa.',
            image: 'assets/images/artistas/ana-maria.webp',
            social: { 
                instagram: 'https://instagram.com/anamaria', 
                facebook: 'https://facebook.com/anamaria', 
                twitter: 'https://twitter.com/anamaria' 
            }
        },
        {
            id: 2,
            name: 'ROCIO HIGUERA',
            role: 'Maquilladora - Estilista',
            specialty: 'Experta en tintura',
            experience: '6 años de experiencia',
            bio: 'Maquilladora profesional y estilista capilar. Especialista en novias y eventos especiales. Combina su talento para el maquillaje con técnicas de peinado para crear looks completos y armoniosos que destacan la belleza natural de cada cliente.',
            image: 'assets/images/artistas/rocio.webp',
            social: { 
                instagram: 'https://instagram.com/rocioh', 
                facebook: 'https://facebook.com/rocioh', 
                twitter: 'https://twitter.com/rocioh' 
            }
        },
        {
            id: 3,
            name: 'ROLANDO PADILLA',
            role: 'Estilista - Barbero',
            specialty: 'Experiencia en degradado',
            experience: '10 años de experiencia',
            bio: 'Barbero profesional especializado en cortes clásicos y modernos. Experto en degradados y diseño de barba. Su precisión y atención al detalle han hecho que sea el favorito de los clientes más exigentes que buscan un look impecable.',
            image: 'assets/images/artistas/rolando.webp',
            social: { 
                instagram: 'https://instagram.com/rolandop', 
                facebook: 'https://facebook.com/rolandop', 
                twitter: 'https://twitter.com/rolandop' 
            }
        },
        {
            id: 4,
            name: 'LUCIA FERNÁNDEZ',
            role: 'Especialista en tratamientos',
            specialty: 'Keratina y botox capilar',
            experience: '7 años de experiencia',
            bio: 'Especialista en tratamientos capilares reconstructivos. Experta en keratina brasileña y botox capilar. Su conocimiento profundo de la química capilar permite recuperar incluso los cabellos más dañados, devolviéndoles vida y brillo.',
            image: 'assets/images/artistas/lucia.webp',
            social: { 
                instagram: 'https://instagram.com/luciaf', 
                facebook: 'https://facebook.com/luciaf', 
                twitter: 'https://twitter.com/luciaf' 
            }
        },
        {
            id: 5,
            name: 'CARLOS MENDOZA',
            role: 'Barbero - Estilista',
            specialty: 'Cortes clásicos y modernos',
            experience: '9 años de experiencia',
            bio: 'Barbero y estilista versátil. Especialista en cortes undercut, fades y estilos urbanos. Su creatividad y dominio de las técnicas modernas lo convierten en el referente para los clientes jóvenes que buscan looks atrevidos y trendy.',
            image: 'assets/images/artistas/carlos.webp',
            social: { 
                instagram: 'https://instagram.com/carlosm', 
                facebook: 'https://facebook.com/carlosm', 
                twitter: 'https://twitter.com/carlosm' 
            }
        }
    ],

    // ==========================================
    // REVIEWS / OPINIONES
    // ==========================================
    reviews: [
        { 
            image: 'assets/images/reviews/review-1.webp', 
            client: 'María G.',
            text: 'Excelente servicio, mi cabello quedó increíble'
        },
        { 
            image: 'assets/images/reviews/review-2.webp', 
            client: 'Carlos R.',
            text: 'El mejor corte que he tenido en años'
        },
        { 
            image: 'assets/images/reviews/review-3.webp', 
            client: 'Lucía M.',
            text: 'Ambiente premium y atención de primera'
        },
        { 
            image: 'assets/images/reviews/review-4.webp', 
            client: 'Ana P.',
            text: 'Volveré sin duda, muy recomendado'
        },
        { 
            image: 'assets/images/reviews/review-5.webp', 
            client: 'Pedro S.',
            text: 'Profesionales de verdad, gran trabajo'
        }
    ]
};

// Exportar para uso global
window.ANNIE_DATA = ANNIE_DATA;
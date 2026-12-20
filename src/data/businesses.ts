
export type SubscriptionStatus =
    | 'active'
    | 'expired'
    | 'suspended';

export interface Business {
    // Información del negocio
    id: string;
    name: string;
    category: string;
    description: string;
    address: string;
    rating: number;
    emoji: string;
    latitude: number;
    longitude: number;
    images?: string[];

    // Relación con el propietario
    ownerId?: string;

    // Información de la suscripción
    subscriptionStatus?: SubscriptionStatus;
    subscriptionExpiresAt?: string;
    subscriptionPriceCOP?: number;

    // Estado de publicación
    isPublished?: boolean;
}

const businesses: Business[] = [
    {
        id: '1',
        name: 'Panadería La Esquina',
        category: 'Comida',
        description: 'Pan fresco, pasteles y productos recién horneados.',
        address: 'Centro del municipio',
        rating: 4.8,
        emoji: '🥐',
        latitude: 5.7780,
        longitude: -73.1170,
    },
    {
        id: '2',
        name: 'Moda Urbana',
        category: 'Moda',
        description: 'Ropa y accesorios para toda la familia.',
        address: 'Barrio Central',
        rating: 4.5,
        emoji: '👗',
        latitude: 5.7785352,
        longitude: -73.117452,
    },
    {
        id: '3',
        name: 'Estilo y Belleza',
        category: 'Belleza',
        description: 'Peluquería, cortes y tratamientos capilares.',
        address: 'Cerca al parque principal',
        rating: 4.9,
        emoji: '💇',
        latitude: 5.7778129,
        longitude: -73.1184666,
    },
    {
        id: '4',
        name: 'Soluciones Técnicas',
        category: 'Servicios',
        description: 'Mantenimiento y reparación de equipos.',
        address: 'Barrio El Progreso',
        rating: 4.6,
        emoji: '🔧',
        latitude: 5.7774113,
        longitude: -73.1184505,
    },
    {
        id: '5',
        name: 'Artesanías Mi Tierra',
        category: 'Artesanías',
        description: 'Productos artesanales elaborados localmente.',
        address: 'Sector comercial',
        rating: 4.7,
        emoji: '🎨',
        latitude: 5.7777932,
        longitude: -73.1174625,
    },
];

export default businesses;

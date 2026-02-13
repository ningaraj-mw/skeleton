export interface Product {
    id: string;
    name: string;
    price: number;
    category: string;
    image: string;
    description: string;
    rating: number;
    reviews: number;
    featured: boolean;
}

export const products: Product[] = [
    {
        id: '1',
        name: 'Organic Red Onions (1kg)',
        price: 45,
        category: 'Vegetables',
        image: 'https://images.unsplash.com/photo-1620574387735-3624d75b2dbc?auto=format&fit=crop&q=80&w=400',
        description: 'Fresh, organic red onions sourced directly from farmers in Nashik. Perfect for salads and cooking.',
        rating: 4.5,
        reviews: 120,
        featured: true,
    },
    {
        id: '2',
        name: 'Fresh Tomatoes (1kg)',
        price: 30,
        category: 'Vegetables',
        image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=400',
        description: 'Juicy, vine-ripened tomatoes grown in rich soil without pesticides.',
        rating: 4.8,
        reviews: 85,
        featured: true,
    },
    {
        id: '3',
        name: 'Premium Basmati Rice (5kg)',
        price: 650,
        category: 'Grains',
        image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=400',
        description: 'Long-grain aromatic Basmati rice, aged for 2 years for the perfect texture.',
        rating: 4.9,
        reviews: 210,
        featured: true,
    },
    {
        id: '4',
        name: 'Desi Cow Ghee (500ml)',
        price: 550,
        category: 'Dairy',
        image: 'https://images.unsplash.com/photo-1631451095765-2c91616fc9e6?auto=format&fit=crop&q=80&w=400',
        description: 'Pure A2 Desi Cow Ghee made using the traditional Bilona method.',
        rating: 5.0,
        reviews: 56,
        featured: false,
    },
    {
        id: '5',
        name: 'Green Capsicum (500g)',
        price: 40,
        category: 'Vegetables',
        image: 'https://images.unsplash.com/photo-1563565375-f3fdf5efe269?auto=format&fit=crop&q=80&w=400',
        description: 'Crunchy and fresh green capsicum, ideal for stir-fries and salads.',
        rating: 4.2,
        reviews: 30,
        featured: false,
    },
    {
        id: '6',
        name: 'Organic Vermicompost (5kg)',
        price: 250,
        category: 'Fertilizers',
        image: 'https://images.unsplash.com/photo-1628676348873-1496aeb32832?auto=format&fit=crop&q=80&w=400',
        description: 'High-quality organic fertilizer to boost plant growth naturally.',
        rating: 4.7,
        reviews: 92,
        featured: true,
    },
];

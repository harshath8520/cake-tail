// Cake Image Mapping - Premium images from Unsplash
const cakeImages = {
    'Red Velvet': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80',
    'Chocolate': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80',
    'Double Chocolate': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80',
    'Chocolate Truffle': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80',
    'Chocolate Excess': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80',
    'Death By Chocolate': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80',
    'Black Forest': 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&q=80',
    'White Forest': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80',
    'Strawberry': 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&q=80',
    'Fruit': 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&q=80',
    'Fresh Fruit': 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&q=80',
    'Vanilla': 'https://images.unsplash.com/photo-1587668178277-295251f900ce?w=600&q=80',
    'Cheese Cakes': 'https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=600&q=80',
    'Butterscotch': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80',
    'Praline Butterscotch': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80',
    'Almond Chocolate': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80',
    'Almond White Chocolate': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80',
    'White Chocoberry': 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&q=80',
    'Blueberry': 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&q=80',
    'Mango': 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&q=80',
    'Pineapple': 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&q=80',
    'Rainbow': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80',
    'Vancho': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80',
    'Oreo Chocolate': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80',
    'Bounty Chocolate': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80',
    'German Choco': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80',
    'Cappuccino': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80',
    'Irish Coffee': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80',
    'Caramel Toffee': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80',
    'Hazelnut': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80',
    'Praline Truffle': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80',
    'Passion Fruit': 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&q=80',
    'Fig & Mel': 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&q=80',
    'Nutty Bubble': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80',
    'Milkynut': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80',
    'Lotus Biscoff': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80',
    'Snickers': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80',
    'Ferrero rocher': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80',
    'Milk Chocolate': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80',
    'Choco Metilda': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80',
    'Spanish Delight': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80',
    'Picture Cakes': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80',
    'Shape & Character': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80',
    'Christmas': 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=600&q=80',
    'Plum Cake': 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=600&q=80',
    'Gift Hamper': 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=600&q=80'
};

function getCakeImage(cakeName) {
    const lowerName = cakeName.toLowerCase();
    
    // Try exact match first
    for (const [key, url] of Object.entries(cakeImages)) {
        if (lowerName.includes(key.toLowerCase())) {
            return url;
        }
    }
    
    // Default premium cake image
    return 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80';
}


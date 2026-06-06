// ==========================================
// 1. DATABASE TABLES (Mock Data)
// ==========================================

const categories = [
    { id: 1, name: 'Steel' },
    { id: 2, name: 'Cement' },
    { id: 3, name: 'Paints & Finishes' },
    { id: 4, name: 'Electrical' }
];

const materials = [
    { id: 101, categoryId: 1, name: 'Ezz Steel (12-16mm)', unit: 'Ton', isPremium: false, basePrice: 41500 },
    { id: 102, categoryId: 1, name: 'El Garhy Steel', unit: 'Ton', isPremium: false, basePrice: 40800 },
    { id: 201, categoryId: 2, name: 'Suez Cement (Armed)', unit: 'Ton', isPremium: false, basePrice: 2150 },
    { id: 202, categoryId: 2, name: 'White Cement (Sinai)', unit: 'Ton', isPremium: true, basePrice: 3900 },
    { id: 301, categoryId: 3, name: 'Jotun Fenomastic (Silk)', unit: 'Gallon', isPremium: true, basePrice: 1850 },
    { id: 302, categoryId: 3, name: 'GLC Storm (Matte)', unit: 'Bucket', isPremium: false, basePrice: 950 },
    { id: 401, categoryId: 4, name: 'El Sewedy Cables (4mm)', unit: 'Roll', isPremium: true, basePrice: 2400 }
];

const vendors = [
    { id: 501, name: 'El-Sabtiya Steel & Trading', address: 'Sabtiya Street, Cairo', rating: 4.9, phone: '+201023456789' },
    { id: 502, name: 'Al-Nile Cement Distributors', address: 'El-Weili, Cairo', rating: 4.7, phone: '+201119876543' },
    { id: 503, name: 'Delta Finishing Hub', address: 'Maadi, Cairo', rating: 4.8, phone: '+201223344556' },
    { id: 504, name: 'Giza Wholesale Materials', address: 'Faisal, Giza', rating: 4.5, phone: '+201554433221' }
];

// Active marketplace inventory listings with pricing and specific dispatch locations
const vendorListings = [
    // Ezz Steel Listings
    { materialId: 101, vendorId: 501, price: 41200, stock: 'In Stock', location: 'Sabtiya Depot' },
    { materialId: 101, vendorId: 503, price: 41900, stock: 'In Stock', location: 'Maadi Showroom' },
    { materialId: 101, vendorId: 504, price: 41000, stock: 'Limited Stock', location: 'Giza Warehouse' },

    // El Garhy Steel Listings
    { materialId: 102, vendorId: 501, price: 40500, stock: 'In Stock', location: 'Sabtiya Depot' },
    { materialId: 102, vendorId: 504, price: 40900, stock: 'In Stock', location: 'Giza Warehouse' },

    // Suez Cement Listings
    { materialId: 201, vendorId: 502, price: 2100, stock: 'In Stock', location: 'Suez Factory Direct' },
    { materialId: 201, vendorId: 504, price: 2200, stock: 'Ships in 24h', location: 'Giza Warehouse' },

    // White Cement Listings (Premium)
    { materialId: 202, vendorId: 502, price: 3850, stock: 'In Stock', location: 'Suez Factory Direct' },
    { materialId: 202, vendorId: 504, price: 3950, stock: 'In Stock', location: 'Giza Warehouse' },

    // Jotun Paint Listings (Premium)
    { materialId: 301, vendorId: 503, price: 1800, stock: 'In Stock', location: 'Maadi Depot' },
    { materialId: 301, vendorId: 504, price: 1900, stock: 'Ships in 48h', location: 'Giza Warehouse' },

    // GLC Storm Paint Listings
    { materialId: 302, vendorId: 503, price: 900, stock: 'In Stock', location: 'Maadi Depot' },
    { materialId: 302, vendorId: 504, price: 980, stock: 'In Stock', location: 'Giza Warehouse' },

    // El Sewedy Cables (Premium)
    { materialId: 401, vendorId: 501, price: 2350, stock: 'In Stock', location: 'Sabtiya Depot' },
    { materialId: 401, vendorId: 503, price: 2450, stock: 'Limited Stock', location: 'Maadi Showroom' }
];

// ==========================================
// 2. MARKET ANALYTICS ENGINE
// ==========================================

function getMaterialStats(materialId) {
    const item = materials.find(m => m.id === materialId);
    if (!item) return null;

    // Filter active listings from vendors
    const activeOffers = vendorListings.filter(l => l.materialId === materialId);

    if (activeOffers.length === 0) {
        return {
            min: item.basePrice,
            max: item.basePrice,
            avg: item.basePrice,
            recMin: Math.round(item.basePrice * 0.98),
            recMax: Math.round(item.basePrice * 1.02),
            offersCount: 0
        };
    }

    const prices = activeOffers.map(o => o.price);
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    
    // Average
    const sum = prices.reduce((acc, curr) => acc + curr, 0);
    const avg = Math.round(sum / prices.length);

    // Recommended Selling Price Range (TTC Algorithm Style)
    const recMin = Math.round(min * 1.01);
    const recMax = Math.round(avg * 0.99) > recMin ? Math.round(avg * 0.99) : Math.round(max * 1.01);

    return {
        min,
        max,
        avg,
        recMin,
        recMax,
        offersCount: prices.length
    };
}
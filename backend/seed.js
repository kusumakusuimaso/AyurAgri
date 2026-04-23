const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');
const User = require('./models/User');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const seedProducts = [
    // Agriculture Category
    {
        name: 'Jaivik Khad (Organic Fertilizer)',
        price: 55,
        category: 'Agriculture',
        description: 'Premium quality organic compost made from fermented plant waste. Enhances soil fertility naturally.',
        imageUrl: 'https://images.pexels.com/photos/1300972/pexels-photo-1300972.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
        name: 'Vedic Neem Tel (Pure Neem Oil)',
        price: 120,
        category: 'Agriculture',
        description: 'Traditional cold-pressed neem oil for natural pest control. Safe for all organic farming practices.',
        imageUrl: 'https://images.pexels.com/photos/33545/pouring-a-glass-of-water.jpg?auto=compress&cs=tinysrgb&w=800'
    },
    {
        name: 'Desi Beej (Heirloom Seeds)',
        price: 60,
        category: 'Agriculture',
        description: 'A collection of traditional Indian vegetable seeds preserved for generations. High germination rate.',
        imageUrl: 'https://images.pexels.com/photos/1084540/pexels-photo-1084540.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
        name: 'Sookha Gobar Khad (Cow Dung Compost)',
        price: 25,
        category: 'Agriculture',
        description: 'Naturally composted cow dung for rich soil enrichment. Traditional organic farming staple.',
        imageUrl: 'https://images.pexels.com/photos/2132250/pexels-photo-2132250.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
        name: 'Krishi Yantra (Farming Tools Kit)',
        price: 150,
        category: 'Agriculture',
        description: 'Set of essential hand tools for organic gardening and small-scale farming.',
        imageUrl: 'https://images.pexels.com/photos/440731/pexels-photo-440731.jpeg?auto=compress&cs=tinysrgb&w=800'
    },

    // Ayurveda Category
    {
        name: 'Shuddh Ashwagandha Churna',
        price: 85,
        category: 'Ayurveda',
        description: 'Authentic Ashwagandha root powder to boost immunity and reduce stress. 100% pure and organic.',
        imageUrl: 'https://images.pexels.com/photos/6693655/pexels-photo-6693655.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
        name: 'Ayurvedic Kadha (Herbal Kwath)',
        price: 75,
        category: 'Ayurveda',
        description: 'A potent blend of Giloy, Tulsi, and Cinnamon for daily wellness and respiratory health.',
        imageUrl: 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
        name: 'Pavitra Tulsi Ark (Tulsi Extract)',
        price: 45,
        category: 'Ayurveda',
        description: 'Concentrated extract of five types of Tulsi leaves. Pure and healing for immunity.',
        imageUrl: 'https://images.pexels.com/photos/5938371/pexels-photo-5938371.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
        name: 'Amrit Chyawanprash',
        price: 110,
        category: 'Ayurveda',
        description: 'Rich herbal jam with Amla and 40+ medicinal herbs for vitality and strength.',
        imageUrl: 'https://images.pexels.com/photos/4498176/pexels-photo-4498176.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
        name: 'Brahmi Kesh Tel (Brahmi Hair Oil)',
        price: 90,
        category: 'Ayurveda',
        description: 'Calming hair and scalp oil infused with Brahmi for mental clarity and healthy hair.',
        imageUrl: 'https://images.pexels.com/photos/3622608/pexels-photo-3622608.jpeg?auto=compress&cs=tinysrgb&w=800'
    }
];

const importData = async () => {
    try {
        await Product.deleteMany();
        
        const admin = await User.findOne({ role: 'admin' }) || await User.findOne({ role: 'user' });
        
        if (!admin) {
            console.log('No user found to assign products to. Please register a user first.');
            process.exit();
        }

        const sampleProducts = seedProducts.map(product => {
            return { ...product, createdBy: admin._id };
        });

        await Product.insertMany(sampleProducts);

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

importData();

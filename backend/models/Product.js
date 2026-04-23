const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: String, enum: ['Ayurveda', 'Agriculture'], required: true },
    description: { type: String },
    imageUrl: { type: String },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { 
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

// Authenticity Logic
productSchema.virtual('authenticity').get(function() {
    return this.price < 50 ? 'Suspicious' : 'Normal';
});

module.exports = mongoose.model('Product', productSchema);

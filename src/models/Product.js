const mongoose = require('mongoose');
const productSchema = new mongoose.Schema({
    name:{
        type: String,
        required: [true, 'El nombre es obligatorio'],

        trim: true
    },
    
    description: {
        type: String,

        require: true
    },

    price: {
        type: Number,

        require: true,

        min: [0, 'El precio no puede ser negativo']
    },

    stock: {
        type: Number,

        required: true,

        min: [0, 'El stock no puede ser negativo'],

        default: 0
    },

    category: {
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Category',
        required: true
    },
    imageUrl: {
        type: String,
        default: 'https://via.placeholder.com/150'
    },
    isActive: {
        type: Boolean,
        default: true
        }
    }, {
        timestamps: true
    
});

module.exports = mongoose.model('Product', productSchema);
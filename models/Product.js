const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please add a name'],
        trim: true,
        maxlength: [100, 'Name cannot be more than 100 characters'],
    },
    price: {
        type: Number,
        required: [true, 'Please add a price'],
        maxlength: [6, 'Price cannot be more than 6 characters'],
        default: 0.0,
    },
    description: {
        type: String,
        required: [false, 'Please add a description'],
        maxlength: [1000, 'Description cannot be more than 1000 characters'],
    },
    photo: {
        type: String,
        default: 'no-photo.jpg',
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('Product', productSchema);
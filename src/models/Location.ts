import mongoose, { Schema, model, models } from 'mongoose';

const LocationSchema = new Schema({
    name: {
        type: String,
        required: true,
        unique: true,
    },
    locationType: {
        type: String,
        enum: ['Rekreasi', 'Mall', 'Umum'], // Tipe lokasi: untuk menentukan harga
        required: true,
    },
    pricePerHour: {
        type: Number,
        required: true,
    },
    pricePerDay: {
        type: Number,
        required: true,
    },
    totalUnits: { // Total unit yang dimiliki (tetap)
        type: Number,
        required: true,
        default: 0,
    },
    availableUnits: { // Unit yang tersedia saat ini (dinamis)
        type: Number,
        required: true,
        default: 0,
    },
});

const Location = models.Location || model('Location', LocationSchema);

export default Location;
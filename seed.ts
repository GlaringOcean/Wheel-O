// seed.ts
// Menggunakan sintaks require() karena CommonJS lebih stabil untuk script seeder.

// Catatan: Karena ini adalah file TS, kita menggunakan require() untuk Mongoose, 
// dan asumsikan file yang diimpor (mongodb dan Location) diekspor sebagai 'default'.
import dbConnect from './src/lib/mongodb';
import Location from './src/models/Location';
import mongoose from 'mongoose';

// --- DATA AWAL LOKASI ---
const initialLocations = [
    // REKREASI (Rp250k/jam, Rp1jt/hari)
    {
        name: 'Dufan Ancol',
        locationType: 'Rekreasi',
        pricePerHour: 250000,
        pricePerDay: 1000000,
        totalUnits: 10,
        availableUnits: 8,
    },
    {
        name: 'Kebun Binatang Ragunan',
        locationType: 'Rekreasi',
        pricePerHour: 250000,
        pricePerDay: 1000000,
        totalUnits: 8,
        availableUnits: 5,
    },
    
    // MALL (Rp150k/jam, Rp800k/hari)
    {
        name: 'Mall Grand Indonesia',
        locationType: 'Mall',
        pricePerHour: 150000,
        pricePerDay: 800000,
        totalUnits: 15,
        availableUnits: 14,
    },
    {
        name: 'Mall FX Sudirman',
        locationType: 'Mall',
        pricePerHour: 150000,
        pricePerDay: 800000,
        totalUnits: 12,
        availableUnits: 10,
    },
    
    // UMUM (Harga disesuaikan)
    {
        name: 'Bandara Soekarno-Hatta (Terminal 3)',
        locationType: 'Umum',
        pricePerHour: 200000, 
        pricePerDay: 900000,
        totalUnits: 20,
        availableUnits: 20,
    },
    {
        name: 'Taman Impian Jaya Ancol',
        locationType: 'Rekreasi',
        pricePerHour: 250000,
        pricePerDay: 1000000,
        totalUnits: 10,
        availableUnits: 10,
    },
    {
        name: 'Stasiun Kereta Gambir',
        locationType: 'Umum',
        pricePerHour: 180000,
        pricePerDay: 850000,
        totalUnits: 15,
        availableUnits: 12,
    },
];
// ------------------------------

async function seedDatabase() {
    console.log('Memulai proses seeding database MongoDB...');
    
    // Asumsi: dbConnect mengembalikan instance mongoose setelah koneksi
    const db = await dbConnect();

    try {
        // 1. Hapus data lama di koleksi 'locations'
        await Location.deleteMany({}); 
        console.log('🗑️ Data lokasi lama berhasil dihapus.');

        // 2. Masukkan data baru
        await Location.insertMany(initialLocations);
        console.log(`✅ Berhasil memasukkan ${initialLocations.length} lokasi ke database.`);

    } catch (error) {
        console.error('❌ Error saat seeding data:', error);
    } finally {
        // 3. Tutup koneksi Mongoose
        if (db && db.connection && db.connection.close) {
            await db.connection.close();
            console.log('Koneksi database ditutup.');
        } else {
             console.log('Tidak dapat menutup koneksi (Mongoose instance tidak valid).');
        }
    }
}

seedDatabase();

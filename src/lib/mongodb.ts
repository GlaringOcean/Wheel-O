import mongoose from "mongoose";

// --- GLOBAL DECLARATION MERGING UNTUK NEXT.JS ---
declare global {
  var mongoose: {
    conn: typeof mongoose | null;
    promise: Promise<typeof mongoose> | null;
  } | undefined;
}
// ------------------------------------------------

// Menggunakan variabel MONGO
const MONGODB_URI = process.env.MONGO; 
let cached = global.mongoose;

if (!MONGODB_URI){
    throw new Error ("please define MONGO environment variable in .env.local") 
}

/**
 * Fungsi ini memastikan koneksi database tunggal (caching)
 */
async function connectToDatabase() {
    if (cached && cached.conn) {
        return cached.conn;
    }
    
    // Inisialisasi cache jika belum ada
    if (!cached) {
        cached = global.mongoose = { conn: null, promise: null };
    }

    const opts = { bufferCommands: false };
    
    // Jika belum ada Promise koneksi, buat Promise baru
    if (!cached.promise) {
        cached.promise = mongoose.connect(MONGODB_URI!, opts);
    }

    try {
        cached.conn = await cached.promise;
        return cached.conn;
    } catch (error) {
        cached.promise = null; // Reset promise jika gagal
        throw new Error("Gagal koneksi database.");
    }
}

// Ekspor fungsi untuk dipanggil
export default connectToDatabase;
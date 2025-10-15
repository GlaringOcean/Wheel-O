// // app/api/signup/route.ts

// import dbConnect from '../../../lib/mongodb';
// import User from '../../../models/user';
// import { NextResponse } from 'next/server';
// // 1. TAMBAHKAN IMPOR MONGODB DI SINI
// import mongoose from 'mongoose'; 

// // Fungsi POST untuk menangani permintaan pendaftaran
// export async function POST(request: Request) {
//   await dbConnect(); // Hubungkan ke database

//   try {
//     const body = await request.json();
//     
//     // Cek apakah email sudah terdaftar
//     const existingUser = await User.findOne({ email: body.email });
//     if (existingUser) {
//         return NextResponse.json(
//             { success: false, message: 'Email sudah terdaftar.' }, 
//             { status: 409 } // Conflict
//         );
//     }
//     
//     // PENTING: Dalam aplikasi nyata, hash password sebelum menyimpan!
//     
//     const newUser = await User.create({
//         ...body,
//     });

//     // Berhasil membuat pengguna baru
//     return NextResponse.json(
//       { success: true, message: 'Pendaftaran berhasil!', user: { id: newUser._id, name: newUser.name, email: newUser.email } },
//       { status: 201 } // Created
//     );

//   } catch (error) {
//     console.error('Error saat pendaftaran:', error);
//     let errorMessage = 'Gagal mendaftar.';
    
//     // Asumsikan 'error' adalah objek yang memiliki properti 'errors'
//     const mongooseError = error as any; // Gunakan 'any' untuk mengakses properti yang tidak ada di objek Error standar

//     // 2. Gunakan 'mongooseError.errors' untuk mengakses detail validasi.
//     // Pastikan itu adalah Mongoose ValidationError.
//     if (mongooseError.name === 'ValidationError') {
//         // Mengambil pesan dari setiap field yang gagal validasi
//         const messages = Object.values(mongooseError.errors).map((err: any) => err.message);
//         errorMessage = messages.join(', ');
//         return NextResponse.json(
//             { success: false, message: errorMessage }, 
//             { status: 400 } // Bad Request
//         );
//     }

//     // Penanganan error duplikasi (misalnya unique: true pada email)
//     if (mongooseError.code === 11000) {
//         errorMessage = "Data duplikat terdeteksi (mungkin email sudah terdaftar).";
//         return NextResponse.json(
//             { success: false, message: errorMessage }, 
//             { status: 409 } // Conflict
//         );
//     }


//     return NextResponse.json(
//       { success: false, message: errorMessage },
//       { status: 500 } // Internal Server Error
//     );
//   }
// }
import { NextResponse } from 'next/server';
import dbConnect from '../../../lib/mongodb';
import Location from '../../../models/Location';

// Route handler ini menangani logika utama pemesanan
export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { locationId, totalPrice } = body;

        if (totalPrice <= 0) {
            return NextResponse.json({ success: false, message: 'Total harga harus lebih dari nol.' }, { status: 400 });
        }

        // --- SIMULASI PEMESANAN ---
        // 1. Simpan booking ke database (Asumsi model Booking ada)
        // await dbConnect();
        // await Booking.create(body); 

        // 2. Kurangi ketersediaan unit di lokasi
        const updateResponse = await fetch(`http://localhost:3000/api/availability/update`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ locationId: locationId, change: -1 }), // Kurangi 1 unit
        });

        if (!updateResponse.ok) {
            const updateResult = await updateResponse.json();
            throw new Error(updateResult.message || 'Gagal memperbarui ketersediaan unit.');
        }

        return NextResponse.json({ success: true, message: 'Pemesanan berhasil dan unit telah dikurangi.' }, { status: 201 });

    } catch (error) {
        console.error('Error saat memproses pemesanan:', error);
        return NextResponse.json({ success: false, message: (error as Error).message || 'Pemesanan Gagal.' }, { status: 500 });
    }
}

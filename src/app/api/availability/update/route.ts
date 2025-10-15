import { NextResponse } from 'next/server';
import dbConnect from '../../../../lib/mongodb'; // Sesuaikan path
import Location from '../../../../models/Location'; // Sesuaikan path

// Route handler ini menangani pembaruan ketersediaan
export async function POST(request: Request) {
    await dbConnect();
    
    try {
        const { locationId, change } = await request.json(); // change bisa -1 (sewa) atau +1 (kembali)

        if (!locationId || typeof change !== 'number') {
            return NextResponse.json({ success: false, message: 'ID Lokasi dan Perubahan (change) wajib diisi.' }, { status: 400 });
        }

        const location = await Location.findById(locationId);

        if (!location) {
            return NextResponse.json({ success: false, message: 'Lokasi tidak ditemukan.' }, { status: 404 });
        }

        const newAvailableUnits = location.availableUnits + change;

        if (newAvailableUnits < 0) {
            return NextResponse.json({ success: false, message: 'Unit tidak cukup untuk disewa.' }, { status: 409 });
        }
        
        // Update unit yang tersedia
        location.availableUnits = newAvailableUnits;
        await location.save();

        return NextResponse.json({ success: true, message: 'Ketersediaan unit berhasil diperbarui.' }, { status: 200 });

    } catch (error) {
        console.error('Error saat update ketersediaan:', error);
        return NextResponse.json({ success: false, message: 'Gagal memperbarui ketersediaan unit di database.' }, { status: 500 });
    }
}

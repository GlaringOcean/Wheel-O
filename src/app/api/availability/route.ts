// app/api/availability/route.ts

import dbConnect from '../../../lib/mongodb';
import Location from '../../../models/Location';
import { NextResponse } from 'next/server';

// Fungsi GET untuk mengambil daftar lokasi, harga, dan ketersediaan
export async function GET() {
    await dbConnect();

    try {
        const locations = await Location.find({}, 
            'name availableUnits pricePerHour pricePerDay' // Hanya ambil field yang relevan
        );

        return NextResponse.json({ 
            success: true, 
            data: locations 
        }, { status: 200 });
        
    } catch (error) {
        console.error('Error fetching availability:', error);
        return NextResponse.json({ 
            success: false, 
            message: 'Gagal mengambil data ketersediaan.' 
        }, { status: 500 });
    }
}
"use client";

import Link from 'next/link'; // Import komponen Link dari Next.js

const LandingPage = () => {
    // Menghapus penggunaan useRouter dan fungsi handleNavigateToAvailability

    return (
        <div className="min-h-screen bg-gray-50 font-sans">
            {/* Navigasi Header */}
            <header className="absolute top-0 left-0 right-0 z-10 flex justify-between items-center py-6 px-4 md:px-12 text-white">
                <div className="text-3xl font-bold tracking-wider">Wheel-O</div>
                <nav className="hidden md:flex space-x-8 text-sm font-semibold">
                    {/* Mengubah <a> menjadi <Link> */}
                    <Link href="/" className="hover:text-red-300 transition duration-150">HOME</Link>
                    <Link href="/availability" className="hover:text-red-300 transition duration-150">KETERSEDIAAN</Link>
                    {/* Link ke # harus tetap berupa <Link> dengan href="#" untuk mencegah error, meskipun ini adalah placeholder */}
                    <Link href="#" className="hover:text-red-300 transition duration-150">TESTIMONI</Link> 
                    <Link href="#" className="hover:text-red-300 transition duration-150">LAYANAN</Link>
                </nav>
                {/* Mengubah <a> menjadi <Link> */}
                <Link 
                    href="/availability" // Menggunakan link Next.js
                    className="hidden sm:block bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded transition duration-150"
                >
                    RENTAL SEKARANG
                </Link>
            </header>

            {/* Hero Section */}
            <section 
                className="relative h-[80vh] flex items-center justify-start px-4 md:px-12"
                style={{
                    backgroundImage: "url('/Gemini_Generated_Image_ie1y2rie1y2rie1y.png')", 
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            >
                <div className="absolute inset-0 bg-black/40 z-0"></div>
                
                <div className="relative z-10 text-white max-w-lg md:ml-10">
                    <h1 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight">
                        Rental Kursi Roda Elektrik Terbaik
                    </h1>
                    <p className="text-lg md:text-xl mb-8">
                        Dapatkan mobilitas maksimal dengan layanan sewa harian/mingguan di berbagai lokasi.
                    </p>
                    {/* Mengubah <a> menjadi <Link> */}
                    <Link 
                        href="/availability" // Menggunakan link Next.js
                        className="inline-block bg-white text-gray-800 hover:bg-gray-100 font-semibold py-3 px-6 border border-gray-400 rounded transition duration-150"
                    >
                        CEK KETERSEDIAAN SEKARANG
                    </Link>
                </div>
            </section>

            {/* Feature Section (Sederhana) */}
            <section className="bg-white py-16 px-4 md:px-12">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                    {[1].map(i => (
                        <div key={i} className="flex flex-col items-center text-center">
                            <div className="w-full h-52 mb-5 rounded-lg overflow-hidden border border-gray-200 shadow-md">
                                <img src={`\Gemini_Generated_Image_mezq84mezq84mezq.png`} alt={`Fitur ${i}`} className="w-full h-full object-cover" /> 
                            </div>
                            <h3 className="text-xl font-bold mb-2 text-gray-800">Keunggulan #{i}</h3>
                            <p className="text-gray-600 mb-4">Mobilitas tanpa batas dan layanan purna jual yang cepat.</p>
                            <button className="text-red-500 hover:text-red-700 font-semibold py-2 px-4 border border-red-500 hover:border-red-700 rounded transition duration-150 w-full">
                                LIHAT DETAIL
                            </button>
                        </div>
                    ))}
                    {[2].map(i => (
                        <div key={i} className="flex flex-col items-center text-center">
                            <div className="w-full h-52 mb-5 rounded-lg overflow-hidden border border-gray-200 shadow-md">
                                <img src={`/Gemini_Generated_Image_tk10fptk10fptk10.png`} alt={`Fitur ${i}`} className="w-full h-full object-cover" /> 
                            </div>
                            <h3 className="text-xl font-bold mb-2 text-gray-800">Keunggulan #{i}</h3>
                            <p className="text-gray-600 mb-4">Mobilitas tanpa batas dan layanan purna jual yang cepat.</p>
                            <button className="text-red-500 hover:text-red-700 font-semibold py-2 px-4 border border-red-500 hover:border-red-700 rounded transition duration-150 w-full">
                                LIHAT DETAIL
                            </button>
                        </div>
                    ))}
                    {[3].map(i => (
                        <div key={i} className="flex flex-col items-center text-center">
                            <div className="w-full h-52 mb-5 rounded-lg overflow-hidden border border-gray-200 shadow-md">
                                <img src={`\image.png`} alt={`Fitur ${i}`} className="w-full h-full object-cover" /> 
                            </div>
                            <h3 className="text-xl font-bold mb-2 text-gray-800">Keunggulan #{i}</h3>
                            <p className="text-gray-600 mb-4">Mobilitas tanpa batas dan layanan purna jual yang cepat.</p>
                            <button className="text-red-500 hover:text-red-700 font-semibold py-2 px-4 border border-red-500 hover:border-red-700 rounded transition duration-150 w-full">
                                LIHAT DETAIL
                            </button>
                        </div>
                    ))}
                </div>
            </section>
            
            {/* --- BAGIAN BARU: MAP LOKASI --- */}
            <section className="py-16 px-4 md:px-12 bg-gray-100">
                <div className="max-w-7xl mx-auto text-center">
                    <h2 className="text-4xl font-extrabold text-gray-800 mb-4">Temukan Titik Peminjaman Kami</h2>
                    <p className="text-lg text-gray-600 mb-10">Klik peta untuk melihat ketersediaan unit di lokasi-lokasi ini.</p>
                    <br></br>
                    
                    {/* Mengubah <a> menjadi <Link> */}
                    <Link href="/availability" className="inline-block w-full rounded-xl overflow-hidden shadow-2xl border-4 border-white transition duration-300 hover:scale-[1.01] cursor-pointer">
                        <div className="relative w-full h-[500px] bg-blue-100">
                            {/* Gambar Peta Placeholder */}
                            <img 
                                src="https://placehold.co/1200x500/AEC9FF/1A1A1A?text=PETA+JABODETABEK+DENGAN+TITIK+LOKASI" 
                                alt="Peta Lokasi WheelGo" 
                                className="w-full h-full object-cover" 
                            />
                            
                            {/* Placeholder Markers (Titik Lokasi) */}
                            {/* Titik 1: Mall Grand Indonesia */}
                            <div title="Mall Grand Indonesia" className="absolute top-[40%] left-[35%] w-5 h-5 bg-red-600 rounded-full border-2 border-white animate-pulse" />
                            {/* Titik 2: Dufan */}
                            <div title="Dufan Ancol" className="absolute top-[35%] left-[45%] w-5 h-5 bg-red-600 rounded-full border-2 border-white animate-pulse" />
                            {/* Titik 3: Bandara Soetta */}
                            <div title="Bandara Soetta (T3)" className="absolute top-[55%] left-[20%] w-5 h-5 bg-red-600 rounded-full border-2 border-white animate-pulse" />
                            {/* Titik 4: Ragunan */}
                            <div title="Kebun Binatang Ragunan" className="absolute top-[65%] left-[40%] w-5 h-5 bg-red-600 rounded-full border-2 border-white animate-pulse" />
                            {/* Titik 5: Stasiun Gambir */}
                            <div title="Stasiun Kereta Gambir" className="absolute top-[50%] left-[40%] w-5 h-5 bg-red-600 rounded-full border-2 border-white animate-pulse" />
                        </div>
                    </Link>
                </div>
            </section>
            {/* --- AKHIR BAGIAN MAP LOKASI --- */}
        </div>
    );
}

export default LandingPage;
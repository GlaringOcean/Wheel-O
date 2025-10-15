"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { Calendar, Clock, MapPin, User, Phone, CheckSquare, ArrowLeft, ArrowRight, DollarSign, XCircle, CheckCircle } from 'lucide-react'; 

// --- FIX: URL BASE UNTUK FETCH API ---
// Gunakan URL lengkap karena fetch di sandbox seringkali gagal dengan path relatif.
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3000';
// ------------------------------------

// Tipe Data untuk ketersediaan (diambil dari API)
interface LocationData {
  _id: string;
  name: string;
  availableUnits: number;
  pricePerHour: number;
  pricePerDay: number;
}

// Tipe Data untuk Form Booking
interface BookingFormState {
  name: string;
  phone: string;
  startDate: string; 
  rentalType: 'hourly' | 'daily'; 
  startTime: string; 
  endTime?: string; 
  agreeIdCard: boolean; 
}

type BookingStep = 'form' | 'qrisPayment' | 'success' | 'failed';

// Ambil tanggal hari ini dalam format YYYY-MM-DD
const getTodayDate = () => {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
};

// Fungsi format mata uang
const formatCurrency = (amount: number) => 
    new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(amount);

// -----------------------------------------------------------------
// KOMPONEN FORMULIR PEMESANAN (Full Page)
// -----------------------------------------------------------------
interface BookingFormPageProps {
  location: LocationData;
  onBack: () => void;
  onSuccess: () => void; // Fungsi untuk refresh data setelah sukses
}

const BookingFormPage: React.FC<BookingFormPageProps> = ({ location, onBack, onSuccess }) => {
  const initialFormState: BookingFormState = {
    name: '',
    phone: '',
    startDate: getTodayDate(),
    rentalType: 'daily',
    startTime: '09:00',
    endTime: '17:00',
    agreeIdCard: false,
  };

  const [form, setForm] = useState<BookingFormState>(initialFormState);
  const [currentStep, setCurrentStep] = useState<BookingStep>('form');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionMessage, setSubmissionMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  const [qrisTimer, setQrisTimer] = useState(120); // 2 menit = 120 detik

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };
  
  // LOGIKA PERHITUNGAN HARGA (Sama seperti sebelumnya)
  const totalPrice = useMemo(() => {
    const { rentalType, startTime, endTime } = form;
    
    if (rentalType === 'daily') {
      return location.pricePerDay;
    } 
    
    // Logika Harga Per Jam
    if (startTime && endTime) {
      const [startHour, startMinute] = startTime.split(':').map(Number);
      const [endHour, endMinute] = endTime.split(':').map(Number);

      const startTotalMinutes = startHour * 60 + startMinute;
      let endTotalMinutes = endHour * 60 + endMinute;

      if (endTotalMinutes <= startTotalMinutes) {
          endTotalMinutes += 24 * 60; 
      }

      const durationMinutes = endTotalMinutes - startTotalMinutes;
      const durationHours = Math.ceil(durationMinutes / 60); 

      if (durationHours === 0) return 0;

      return durationHours * location.pricePerHour;
    }
    return 0;
  }, [form.rentalType, form.startTime, form.endTime, location.pricePerDay, location.pricePerHour]);

  // --- useEffect untuk Timer QRIS ---
  useEffect(() => {
    let timer: NodeJS.Timeout | undefined;
    if (currentStep === 'qrisPayment' && qrisTimer > 0) {
      timer = setInterval(() => {
        setQrisTimer((prev) => prev - 1);
      }, 1000);
    } else if (qrisTimer === 0) {
      // Waktu habis, pindah ke Failed
      clearInterval(timer);
      setCurrentStep('failed');
      setSubmissionMessage({ type: 'error', text: 'Waktu pembayaran telah habis. Silakan coba memesan kembali.' });
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [currentStep, qrisTimer]);
  
  // Fungsi untuk mensimulasikan konfirmasi pembayaran dari QRIS
  const simulatePaymentConfirmation = async () => {
      // Simulasi jeda 3 detik sebelum konfirmasi berhasil
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Setelah simulasi konfirmasi pembayaran berhasil, baru konfirmasi unit ke backend
      try {
          // Data pemesanan (dikirim ke API /api/booking)
          const bookingData = {
              ...form,
              locationId: location._id,
              locationName: location.name,
              totalPrice: totalPrice,
          };
          
          const response = await fetch(`${API_BASE_URL}/api/booking`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(bookingData),
          });

          const result = await response.json();

          if (response.ok && result.success) {
              setCurrentStep('success'); // Pindah ke halaman Sukses
              onSuccess(); // Refresh data ketersediaan
          } else {
              throw new Error(result.message || 'Konfirmasi unit gagal di sisi server.');
          }
          
      } catch (error) {
          console.error("Error confirming booking after payment:", error);
          setCurrentStep('failed');
          setSubmissionMessage({ type: 'error', text: (error as Error).message || 'Pembayaran berhasil, namun konfirmasi unit gagal.' });
      }
  };


  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!form.agreeIdCard) {
        setSubmissionMessage({ type: 'error', text: 'Anda harus menyetujui persyaratan ID Card.' });
        return;
    }
    
    // Langsung pindah ke langkah pembayaran QRIS
    setSubmissionMessage(null);
    setQrisTimer(120); // Reset timer 2 menit
    setCurrentStep('qrisPayment');
    
    // Simulasikan pembayaran otomatis (contoh: berhasil 5 detik setelah modal muncul)
    setTimeout(() => {
        simulatePaymentConfirmation();
    }, 5000); // Simulasi: Pembayaran terkonfirmasi setelah 5 detik
  };
  
  // --- Render Langkah Formulir ---
  const renderFormStep = () => (
    <div className="bg-white rounded-xl shadow-2xl p-6 md:p-10">
      <h2 className="text-3xl font-bold text-gray-900 mb-6 border-b pb-3">1. Isi Data Pemesanan</h2>
      
      {submissionMessage && (
          <div className={`p-4 mb-5 rounded-lg font-semibold ${submissionMessage.type === 'error' ? 'bg-red-100 text-red-800' : ''}`}>
              {submissionMessage.text}
          </div>
      )}
      
      <form onSubmit={handleFormSubmit} className="space-y-6">

        {/* BARIS 1: NAMA & TELEPON */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="relative">
            <label className="text-sm font-semibold text-gray-600 mb-1 block">Nama Lengkap</label>
            <input 
              type="text" 
              name="name" 
              value={form.name} 
              onChange={handleChange} 
              placeholder="Pavel Zverlan" // Placeholder seperti di contoh
              required 
              className="w-full p-3 border border-gray-300 rounded focus:ring-red-500 focus:border-red-500 pl-4" 
            />
          </div>
          <div className="relative">
            <label className="text-sm font-semibold text-gray-600 mb-1 block">Nomor Telepon</label>
            <input 
              type="tel" 
              name="phone" 
              value={form.phone} 
              onChange={handleChange} 
              placeholder="08xxxxxxxxxx"
              required 
              className="w-full p-3 border border-gray-300 rounded focus:ring-red-500 focus:border-red-500 pl-4" 
            />
          </div>
        </div>

        {/* BARIS 2: LOKASI & TANGGAL */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
                <label className="text-sm font-semibold text-gray-600 mb-1 block">Lokasi Peminjaman</label>
                <div className="flex items-center p-3 bg-gray-100 border border-red-300 rounded">
                    <MapPin className="w-5 h-5 text-red-500 mr-2" />
                    <span className="font-medium text-gray-700">{location.name}</span>
                </div>
            </div>
            <div className="relative">
                <label className="text-sm font-semibold text-gray-600 mb-1 block">Tanggal Mulai</label>
                <input 
                    type="date" 
                    name="startDate"
                    value={form.startDate}
                    onChange={handleChange}
                    min={getTodayDate()} 
                    required 
                    className="w-full p-3 border border-gray-300 rounded focus:ring-red-500 focus:border-red-500 pl-4" 
                />
            </div>
        </div>
        
        {/* BARIS 3: TIPE SEWA & WAKTU */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="relative">
                <label className="text-sm font-semibold text-gray-600 mb-1 block">Tipe Sewa</label>
                <select 
                    name="rentalType"
                    value={form.rentalType}
                    onChange={handleChange}
                    required
                    className="w-full p-3 border border-gray-300 rounded focus:ring-red-500 focus:border-red-500 bg-white"
                >
                    <option value="daily">Harian ({formatCurrency(location.pricePerDay)})</option>
                    <option value="hourly">Per Jam ({formatCurrency(location.pricePerHour)})</option>
                </select>
            </div>

            {form.rentalType === 'daily' ? (
            <div className="relative col-span-2">
                <label className="text-sm font-semibold text-gray-600 mb-1 block">Jam Mulai (Ambil Unit)</label>
                <input 
                type="time" 
                name="startTime"
                value={form.startTime}
                onChange={handleChange}
                required 
                className="w-full p-3 border border-gray-300 rounded focus:ring-red-500 focus:border-red-500 pl-4" 
                />
            </div>
            ) : (
            <>
                <div className="relative">
                <label className="text-sm font-semibold text-gray-600 mb-1 block">Jam Mulai</label>
                <input 
                    type="time" 
                    name="startTime"
                    value={form.startTime}
                    onChange={handleChange}
                    required 
                    className="w-full p-3 border border-gray-300 rounded focus:ring-red-500 focus:border-red-500 pl-4" 
                />
                </div>
                <div className="relative">
                <label className="text-sm font-semibold text-gray-600 mb-1 block">Jam Selesai</label>
                <input 
                    type="time" 
                    name="endTime"
                    value={form.endTime}
                    onChange={handleChange}
                    required 
                    className="w-full p-3 border border-gray-300 rounded focus:ring-red-500 focus:border-red-500 pl-4" 
                />
                </div>
            </>
            )}
        </div>
        
        {/* BARIS 4: CHECKBOX PERSETUJUAN ID CARD */}
        <div className="flex items-start pt-3">
            <input 
            type="checkbox" 
            id="agreeIdCard" 
            name="agreeIdCard"
            checked={form.agreeIdCard}
            onChange={handleChange}
            required
            className="mt-1 h-5 w-5 text-red-600 border-gray-300 rounded focus:ring-red-500"
            />
            <label htmlFor="agreeIdCard" className="ml-3 text-sm text-gray-700 cursor-pointer">
            Saya setuju untuk meninggalkan **ID Card (KTP/SIM/Paspor)** sebagai jaminan selama masa peminjaman.
            </label>
        </div>

        {/* BARIS 5: TOTAL HARGA & TOMBOL SUBMIT */}
        <div className="pt-6 border-t mt-6">
            <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-bold text-gray-800">TOTAL HARGA:</span>
                <span className="text-2xl font-extrabold text-red-600">
                    {formatCurrency(totalPrice)}
                </span>
            </div>

            <button 
                type="submit" 
                className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3 rounded-lg transition duration-150 flex items-center justify-center space-x-2 disabled:bg-red-300"
                disabled={!form.agreeIdCard || location.availableUnits === 0 || totalPrice <= 0}
            >
                <CheckSquare className="w-5 h-5" />
                <span>KONFIRMASI PEMESANAN & LANJUT KE PEMBAYARAN</span>
            </button>
        </div>
      </form>
    </div>
  );
  
  // --- Render Langkah Pembayaran QRIS ---
  const renderQrisPaymentStep = () => (
    <div className="bg-white rounded-xl shadow-2xl p-6 md:p-10 text-center">
      <h2 className="text-3xl font-bold text-gray-900 mb-4">2. Selesaikan Pembayaran</h2>
      <p className="text-gray-600 mb-8">Pindai kode QRIS di bawah ini untuk menyelesaikan pembayaran Anda.</p>
      
      {/* Timer Display */}
      <div className="text-xl font-mono mb-6 text-red-600">
          Waktu tersisa: <span className="text-3xl font-extrabold">{Math.floor(qrisTimer / 60).toString().padStart(2, '0')}:{qrisTimer % 60 < 10 ? '0' : ''}{qrisTimer % 60}</span>
      </div>

      {/* QRIS Code Placeholder */}
      <div className="mx-auto w-64 h-64 border-8 border-gray-200 rounded-lg overflow-hidden mb-6">
          <img 
            src={`https://placehold.co/256x256/28B463/FFFFFF?text=QRIS+${formatCurrency(totalPrice).replace(/\s/g, '+')}`} 
            alt="QRIS Payment Code" 
            className="w-full h-full object-cover" 
          />
      </div>

      <div className="flex justify-between items-center bg-blue-50 p-3 rounded-lg border border-blue-200 mb-6">
          <span className="font-semibold text-gray-800">Jumlah Pembayaran:</span>
          <span className="text-xl font-extrabold text-blue-600">{formatCurrency(totalPrice)}</span>
      </div>

      <p className="text-sm text-gray-500">
          *Pemesanan akan otomatis terkonfirmasi setelah pembayaran terverifikasi.
          Simulasi konfirmasi pembayaran otomatis setelah 5 detik.
      </p>

    </div>
  );
  
  // --- Render Langkah Sukses/Gagal ---
  const renderResultStep = () => (
      <div className="bg-white rounded-xl shadow-2xl p-6 md:p-10 text-center">
          {currentStep === 'success' ? (
              <>
                  <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h2 className="text-3xl font-bold text-green-700 mb-2">Pemesanan Berhasil!</h2>
                  <p className="text-lg text-gray-700 mb-6">Unit telah dipesan atas nama **{form.name}** di lokasi **{location.name}**.</p>
                  <p className="text-2xl font-extrabold mb-8">{formatCurrency(totalPrice)} telah terbayarkan.</p>
                  <button onClick={onBack} className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition duration-150">
                      Selesai & Kembali ke Daftar
                  </button>
              </>
          ) : (
              <>
                  <XCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
                  <h2 className="text-3xl font-bold text-red-700 mb-2">Pemesanan Gagal / Waktu Habis!</h2>
                  <p className="text-lg text-gray-700 mb-6">{submissionMessage?.text || 'Terjadi kesalahan atau waktu pembayaran telah habis.'}</p>
                  <button onClick={onBack} className="bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-6 rounded-lg transition duration-150">
                      Coba Pesan Lagi
                  </button>
              </>
          )}
      </div>
  );


  const renderStepContent = () => {
    switch (currentStep) {
      case 'qrisPayment':
        return renderQrisPaymentStep();
      case 'success':
      case 'failed':
          return renderResultStep();
      case 'form':
      default:
        return renderFormStep();
    }
  }


  return (
    <div className="min-h-screen bg-gray-50 pt-10 pb-10 px-4 md:px-12">
      <div className='max-w-4xl mx-auto'>
        {currentStep === 'form' && (
            <button onClick={onBack} className="flex items-center text-red-500 hover:text-red-700 transition mb-6 font-semibold">
                <ArrowLeft className="w-5 h-5 mr-2" /> Kembali ke Daftar Ketersediaan
            </button>
        )}
        
        {/* Konten Langkah (Form, QRIS, Sukses/Gagal) */}
        {renderStepContent()}
        
      </div>
    </div>
  );
};


// -----------------------------------------------------------------
// KOMPONEN UTAMA: AvailabilityCheck (Tidak Berubah)
// -----------------------------------------------------------------
const AvailabilityCheck: React.FC = () => {
  const [locations, setLocations] = useState<LocationData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<LocationData | null>(null);

  const fetchAvailability = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/availability`); 
      
      if (!response.ok) {
        throw new Error('Gagal mengambil data dari server.');
      }
      
      const result = await response.json();
      
      if (result.success) {
        setLocations(result.data);
        setError(null);
      } else {
        setError(result.message || 'Data ketersediaan tidak ditemukan.');
      }
    } catch (err) {
      console.error(err);
      setError('Terjadi kesalahan jaringan atau server saat memuat data.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAvailability();
  }, []);

  const handleOpenBooking = (location: LocationData) => {
    setSelectedLocation(location);
    setIsBookingOpen(true);
  };
  
  const handleCloseBooking = () => {
      setSelectedLocation(null);
      setIsBookingOpen(false);
  }
  
  const handleBookingSuccess = () => {
      fetchAvailability();
      handleCloseBooking();
  }
  
  if (isBookingOpen && selectedLocation) {
      return (
          <BookingFormPage 
              location={selectedLocation} 
              onBack={handleCloseBooking} 
              onSuccess={handleBookingSuccess}
          />
      );
  }

  if (isLoading) {
    return (
        <div className="min-h-screen p-8 flex items-center justify-center">
            <div className="p-8 text-center text-gray-500">Memuat data ketersediaan...</div>
        </div>
    );
  }

  if (error) {
    return (
        <div className="min-h-screen p-8 flex items-center justify-center">
            <div className="p-8 text-center text-red-600 border border-red-300 bg-red-50 rounded-lg max-w-lg">Error: {error}</div>
        </div>
    );
  }
  
  return (
    <div className="min-h-screen pt-20 pb-10 px-4 md:px-12 bg-gray-50">
      <div className='max-w-4xl mx-auto bg-white shadow-xl rounded-xl p-6 md:p-8'>
        <h2 className="text-3xl font-bold text-gray-800 mb-6 border-b pb-2">Daftar Harga & Ketersediaan Unit</h2>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nama Tempat</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Harga/Jam</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Harga/Hari</th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Ketersediaan</th>
                <th className="px-6 py-3"></th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {locations.map((loc) => (
                <tr key={loc._id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {loc.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    {formatCurrency(loc.pricePerHour)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    {formatCurrency(loc.pricePerDay)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center text-sm">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                      ${loc.availableUnits > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {loc.availableUnits > 0 
                        ? `Tersedia ${loc.availableUnits} Unit` 
                        : 'Unit Habis'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    {loc.availableUnits > 0 && (
                      <button 
                          onClick={() => handleOpenBooking(loc)} // Memicu form pemesanan
                          className="text-red-600 hover:text-red-900 font-semibold text-xs border border-red-600 px-3 py-1 rounded transition duration-150"
                      >
                        Pesan
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <p className="mt-8 text-sm text-gray-500">
          *Harga sudah termasuk pengisian daya baterai dan layanan darurat. Ketersediaan diperbarui secara real-time.
        </p>
      </div>
    </div>
  );
};

export default AvailabilityCheck;
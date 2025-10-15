"use client";

import { useState } from 'react';

// --- PALET WARNA ---
const COLORS = {
  SandBeige: '#EED9C4',
  Terracotta: '#D99873',
  OliveGreen: '#7A8450',
  ClayBrown: '#8B5E3C',
  CreamWhite: '#F7F4EF',
};
// --------------------

// Tipe untuk data formulir (Umur dihapus)
interface FormData {
  name: string;
  dob: string;
  email: string;
  phone: string;
  password: string;
}

const SignUpPage = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    dob: '',
    email: '',
    phone: '',
    password: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value,
    }));
  };

 const handleSubmit = async (e: React.FormEvent) => { // Pastikan fungsi ini async!
    e.preventDefault();

    if (formData.password.length < 8) {
      alert('Password minimal 8 karakter!');
      return;
    }

    // Mengirim data ke Route Handler POST yang baru dibuat
    try {
        const response = await fetch('/api/auth/signup', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData),
        });

        const data = await response.json();

        if (response.ok) {
            // Pendaftaran berhasil (misalnya, status 201 Created)
            console.log('Pendaftaran berhasil:', data);
            setIsSubmitted(true);
        } else {
            // Pendaftaran gagal (misalnya, error validasi, email sudah terdaftar)
            console.error('Pendaftaran gagal:', data.message);
            alert(`Pendaftaran Gagal: ${data.message || 'Terjadi kesalahan pada server.'}`);
        }
    } catch (error) {
        console.error('Error saat fetch:', error);
        alert('Terjadi kesalahan jaringan atau server.');
    }
  };

  // --- TAMPILAN PESAN SUKSES ---
  if (isSubmitted) {
    return (
      <div style={styles.container}>
        <div style={styles.successBox}>
            <h2 style={{color: COLORS.ClayBrown}}>🎉 Pendaftaran Berhasil!</h2>
            <p style={{color: COLORS.OliveGreen}}>Akun Anda telah dibuat. Selamat datang!</p>
            <button 
                onClick={() => setIsSubmitted(false)} 
                style={{...styles.button, backgroundColor: COLORS.OliveGreen, color: COLORS.OliveGreen}} // Tombol Sukses: Sand Beige
            >
                Kembali ke Formulir
            </button>
        </div>
      </div>
    );
  }

  // --- TAMPILAN FORMULIR PENGGUNAAN UTAMA ---
  return (
    <div style={styles.container}>
      <div style={styles.card}>
          <h2 style={{...styles.heading, color: COLORS.ClayBrown}}>Buat Akun Baru</h2>
          <form onSubmit={handleSubmit} style={styles.form}>
              
              {/* Nama Lengkap */}
              <div style={styles.formGroup}>
                  <label htmlFor="name" style={{...styles.label, color: COLORS.OliveGreen}}>Nama Lengkap:</label>
                  <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required style={styles.input} />
              </div>

              {/* Email */}
              <div style={styles.formGroup}>
                  <label htmlFor="email" style={{...styles.label, color: COLORS.OliveGreen}}>Email:</label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required style={styles.input} />
              </div>

              {/* Nomor Telepon */}
              <div style={styles.formGroup}>
                  <label htmlFor="phone" style={{...styles.label, color: COLORS.OliveGreen}}>Nomor Telepon:</label>
                  <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} required style={styles.input} />
              </div>

              {/* Tanggal Lahir */}
              <div style={styles.formGroup}>
                  <label htmlFor="dob" style={{...styles.label, color: COLORS.OliveGreen}}>Tanggal Lahir:</label>
                  <input type="date" id="dob" name="dob" value={formData.dob} onChange={handleChange} required style={styles.input} />
              </div>
              
              {/* Password */}
              <div style={styles.formGroup}>
                  <label htmlFor="password" style={{...styles.label, color: COLORS.OliveGreen}}>Password:</label>
                  <input 
                      type="password" 
                      id="password" 
                      name="password" 
                      value={formData.password} 
                      onChange={handleChange} 
                      required 
                      minLength={8} 
                      placeholder="Minimal 8 karakter"
                      style={styles.input}
                  />
              </div>
              
              <button 
                type="submit" 
                style={{...styles.button, backgroundColor: COLORS.OliveGreen, color: COLORS.SandBeige, border: `1px solid ${COLORS.OliveGreen}`}} // Tombol utama: Sand Beige & Olive Green
              >
                DAFTAR SEKARANG
              </button>
          </form>
      </div>
    </div>
  );
};

// --- STYLING (Diadaptasi dengan palet warna) ---
const styles: { [key: string]: React.CSSProperties } = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.CreamWhite,
    padding: '20px',
  },
  card: {
    maxWidth: '450px',
    width: '100%',
    padding: '30px',
    backgroundColor: COLORS.CreamWhite,
    borderRadius: '10px',
    boxShadow: `0 6px 15px ${COLORS.OliveGreen}`,
    border: `1px solid ${COLORS.OliveGreen}`
  },
  successBox: {
    textAlign: 'center',
    padding: '40px',
    backgroundColor: COLORS.SandBeige,
    borderRadius: '8px',
    border: `1px solid ${COLORS.OliveGreen}`,
  },
  heading: {
    textAlign: 'center',
    marginBottom: '30px',
    fontSize: '26px',
    fontWeight: '700',
  },
  formGroup: {
    marginBottom: '18px',
  },
  label: {
    marginBottom: '6px',
    display: 'block',
    fontWeight: '600',
    fontSize: '15px',
  },
  input: {
    width: '100%',
    padding: '12px',
    border: `1px solid ${COLORS.OliveGreen}`,
    borderRadius: '5px',
    boxSizing: 'border-box',
    fontSize: '16px',
    backgroundColor: COLORS.CreamWhite,
    color: COLORS.OliveGreen,
  },
  button: {
    width: '100%',
    padding: '12px 15px',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '17px',
    fontWeight: '700',
    marginTop: '25px',
    transition: 'background-color 0.2s',
  },
};

export default SignUpPage;
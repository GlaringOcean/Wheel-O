// "use client";

// import { useState } from 'react';

// // --- PALET WARNA ---
// const COLORS = {
//   SandBeige: '#EED9C4',
//   Terracotta: '#D99873',
//   OliveGreen: '#7A8450',
//   ClayBrown: '#8B5E3C',
//   CreamWhite: '#F7F4EF',
// };
// // --------------------

// // Tipe untuk data formulir Login
// interface LoginForm {
//   email: string;
//   password: string;
// }

// const LoginPage = () => {
//   const [formData, setFormData] = useState<LoginForm>({
//     email: '',
//     password: '',
//   });

//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;
//     setFormData(prevData => ({
//       ...prevData,
//       [name]: value,
//     }));
//     if (error) setError(null);
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsLoading(true);
//     setError(null);

//     // --- LOGIKA OTENTIKASI (SIMULASI) ---
//     try {
//       await new Promise(resolve => setTimeout(resolve, 1500));
//       if (formData.email === 'user@example.com' && formData.password === 'password123') {
//          console.log('Simulasi Login berhasil!');
//       } else {
//         throw new Error('Email atau password yang Anda masukkan salah.');
//       }
//     } catch (err: any) {
//       setError(err.message || 'Terjadi kesalahan saat mencoba login.');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // --- TAMPILAN FORMULIR LOGIN ---
//   return (
//     <div style={styles.container}>
//       <div style={styles.card}>
//           <h2 style={{...styles.heading, color: COLORS.ClayBrown}}>Masuk ke Akun Anda</h2>
//           <form onSubmit={handleSubmit} style={styles.form}>
              
//               {/* Input Email */}
//               <div style={styles.formGroup}>
//                   <label htmlFor="email" style={{...styles.label, color: COLORS.OliveGreen}}>Email:</label>
//                   <input 
//                       type="email" 
//                       id="email" 
//                       name="email" 
//                       value={formData.email} 
//                       onChange={handleChange} 
//                       required 
//                       style={styles.input} 
//                       placeholder="Masukkan alamat email Anda"
//                   />
//               </div>
              
//               {/* Input Password */}
//               <div style={styles.formGroup}>
//                   <label htmlFor="password" style={{...styles.label, color: COLORS.OliveGreen}}>Password:</label>
//                   <input 
//                       type="password" 
//                       id="password" 
//                       name="password" 
//                       value={formData.password} 
//                       onChange={handleChange} 
//                       required 
//                       style={styles.input} 
//                       placeholder="Masukkan password Anda"
//                   />
//               </div>

//               {/* Tampilkan Pesan Error (jika ada) */}
//               {error && (
//                 <p style={{...styles.errorText, backgroundColor: COLORS.Terracotta, color: COLORS.CreamWhite, border: `1px solid ${COLORS.ClayBrown}`}}>
//                     ⚠️ {error}
//                 </p>
//               )}
              
//               <button 
//                 type="submit" 
//                 style={{...styles.button, backgroundColor: COLORS.SandBeige, color: COLORS.OliveGreen, border: `1px solid ${COLORS.OliveGreen}`}} // Tombol utama: Sand Beige & Olive Green
//                 disabled={isLoading}
//               >
//                 {isLoading ? 'Memproses...' : 'MASUK'}
//               </button>
//           </form>

//           <p style={{...styles.footerText, color: COLORS.ClayBrown}}>
//             Belum punya akun? <a href="/sign-up" style={{...styles.link, color: COLORS.OliveGreen}}>Daftar di sini</a>
//           </p>
//       </div>
//     </div>
//   );
// };

// // --- STYLING (Diadaptasi dengan palet warna) ---
// const styles: { [key: string]: React.CSSProperties } = {
//   container: {
//     minHeight: '100vh',
//     display: 'flex',
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: COLORS.CreamWhite,
//     padding: '20px',
//   },
//   card: {
//     maxWidth: '400px',
//     width: '100%',
//     padding: '30px',
//     backgroundColor: COLORS.CreamWhite,
//     borderRadius: '10px',
//     boxShadow: `0 4px 12px ${COLORS.SandBeige}`,
//     border: `1px solid ${COLORS.SandBeige}`
//   },
//   heading: {
//     textAlign: 'center',
//     marginBottom: '25px',
//     fontSize: '24px',
//     fontWeight: '700',
//   },
//   formGroup: {
//     marginBottom: '20px',
//   },
//   label: {
//     marginBottom: '8px',
//     display: 'block',
//     fontWeight: '600',
//     fontSize: '15px',
//   },
//   input: {
//     width: '100%',
//     padding: '12px',
//     border: `1px solid ${COLORS.SandBeige}`,
//     borderRadius: '6px',
//     boxSizing: 'border-box',
//     fontSize: '16px',
//     backgroundColor: COLORS.CreamWhite,
//     color: COLORS.ClayBrown,
//   },
//   button: {
//     width: '100%',
//     padding: '12px 15px',
//     border: 'none',
//     borderRadius: '6px',
//     cursor: 'pointer',
//     fontSize: '17px',
//     fontWeight: '700',
//     marginTop: '10px',
//     transition: 'background-color 0.2s',
//   },
//   errorText: {
//     padding: '10px',
//     borderRadius: '5px',
//     textAlign: 'center',
//     marginBottom: '15px',
//     fontSize: '14px',
//     fontWeight: '600',
//   },
//   footerText: {
//     textAlign: 'center',
//     marginTop: '20px',
//     fontSize: '14px',
//   },
//   link: {
//     textDecoration: 'none',
//     fontWeight: '600',
//   }
// };

// export default LoginPage;
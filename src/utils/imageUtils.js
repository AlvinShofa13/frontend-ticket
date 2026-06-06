// ✅ Konfigurasi Base URL (Pastikan port 5000)
const API_BASE_URL = import.meta.env.VITE_API_URL?.replace('/api', '') || 'https://api-gateway-production-c896.up.railway.app';

export const getImageUrl = (imagePath) => {
  // Gambar fallback default jika path kosong/null/undefined
  const defaultImage = '/event1.jpg'; 
  
  if (!imagePath || imagePath === "null" || imagePath === "") {
    return defaultImage;
  }
  
  // 1. Jika imagePath adalah URL lengkap (misal dari Google login), gunakan langsung.
  if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
    return imagePath;
  }
  
  // 2. ✅ LOGIKA BARU: Deteksi file upload backend
  // Backend Anda menyimpan file dengan awalan "user-" atau "event-" atau "profile-"
  // Jika nama file cocok pattern ini, arahkan ke folder uploads di port 5000
  if (
    imagePath.startsWith('user-') || 
    imagePath.startsWith('event-') || 
    imagePath.startsWith('profile-') ||
    imagePath.startsWith('uploads/')
  ) {
    // Hapus prefix 'uploads/' jika tidak sengaja tersimpan ganda di DB (jaga-jaga)
    const cleanName = imagePath.replace('uploads/', '');
    return `${API_BASE_URL}/uploads/${cleanName}`;
  }

  // 3. Jika tidak memenuhi kriteria di atas, anggap file statis di folder /public frontend
  // (Contoh: "hero.jpg", "icon.png")
  return `/${imagePath}`;
};

// Fungsi helper untuk menangani error pemuatan gambar (opsional)
export const handleImageError = (e) => {
  e.target.src = 'data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22150%22%20height%3D%22150%22%20viewBox%3D%220%200%20150%20150%22%3E%3Crect%20fill%3D%22%23ddd%22%20width%3D%22150%22%20height%3D%22150%22%2F%3E%3Ctext%20fill%3D%22%23555%22%20font-family%3D%22sans-serif%22%20font-size%3D%2216%22%20dy%3D%2210.5%22%20font-weight%3D%22bold%22%20x%3D%2250%25%22%20y%3D%2250%25%22%20text-anchor%3D%22middle%22%3ENo%20Image%3C%2Ftext%3E%3C%2Fsvg%3E';
};
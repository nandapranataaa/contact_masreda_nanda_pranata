// Data profil yang bisa diubah sesuai kebutuhan
const profileData = {
    name: "Masreda Nanda Pranata",
    description: "Penyedia Jasa layanan IoT smarthome, smart farming, smart cage, dan pembuatan web UI untuk umkm",
    email: "masredanandapranata81@gmail.com",
    instagram: "@nandapranataaa",
    tiktok: "@nanddddd_13",
    whatsapp: "088991712754",
    profileImage: "https://p16-sign-sg.tiktokcdn.com/tos-alisg-avt-0068/93bdc778e77cfba0ae8343c899c34c10~tplv-tiktokx-cropcenter:1080:1080.jpeg?dr=14579&refresh_token=d6c42d34&x-expires=1765425600&x-signature=iO3ZgZbl%2B9v7b0fuRdyf38tqYnA%3D&t=4d5b0474&ps=13740610&shp=a5d48078&shcp=81f88b70&idc=my"
};

// Fungsi untuk memuat data profil ke halaman
function loadProfileData() {
    // Update informasi profil
    document.getElementById('profileName').textContent = profileData.name;
    document.getElementById('profileDesc').textContent = profileData.description;
    document.getElementById('profileImage').src = profileData.profileImage;
    
    // Update informasi kontak
    document.getElementById('emailValue').textContent = profileData.email;
    document.getElementById('instagramValue').textContent = profileData.instagram;
    document.getElementById('tiktokValue').textContent = profileData.tiktok;
    document.getElementById('youtubeValue').textContent = profileData.youtube;
    document.getElementById('whatsappValue').textContent = profileData.whatsapp;
    
    // Update link kontak
    updateContactLinks();
    
    console.log('Data profil berhasil dimuat!');
}

// Fungsi untuk memperbarui link kontak
function updateContactLinks() {
    // Email
    document.querySelector('.email').href = `mailto:${profileData.email}`;
    
    // Instagram
    const instagramUsername = profileData.instagram.replace('@', '');
    document.querySelector('.instagram').href = `https://instagram.com/${instagramUsername}`;
    
    // TikTok
    const tiktokUsername = profileData.tiktok.replace('@', '');
    document.querySelector('.tiktok').href = `https://tiktok.com/@${tiktokUsername}`;
    
    // YouTube
    const youtubeUsername = profileData.youtube.replace('@', '');
    document.querySelector('.youtube').href = `https://youtube.com/@${youtubeUsername}`;
    
    // WhatsApp (hapus semua karakter non-digit)
    const whatsappNumber = profileData.whatsapp.replace(/\D/g, '');
    document.querySelector('.whatsapp').href = `https://wa.me/${whatsappNumber}`;
}

// Fungsi untuk mengganti foto profil
function changeProfileImage() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.style.display = 'none';
    
    // Ketika file dipilih
    input.onchange = function(event) {
        const file = event.target.files[0];
        if (file) {
            // Validasi tipe file
            if (!file.type.match('image.*')) {
                alert('Harap pilih file gambar (JPG, PNG, dll)');
                return;
            }
            
            // Validasi ukuran file (maks 5MB)
            if (file.size > 5 * 1024 * 1024) {
                alert('Ukuran file terlalu besar. Maksimal 5MB');
                return;
            }
            
            // Membaca file sebagai URL data
            const reader = new FileReader();
            reader.onload = function(e) {
                // Update gambar profil
                document.getElementById('profileImage').src = e.target.result;
                
                // Simpan ke localStorage (opsional)
                try {
                    localStorage.setItem('profileImage', e.target.result);
                    console.log('Foto profil berhasil disimpan di localStorage');
                } catch (error) {
                    console.log('Tidak dapat menyimpan foto ke localStorage');
                }
            };
            reader.readAsDataURL(file);
        }
    };
    
    // Tambahkan ke dokumen dan klik
    document.body.appendChild(input);
    input.click();
    document.body.removeChild(input);
}

// Fungsi untuk mengatur efek hover pada item kontak
function setupContactHoverEffects() {
    const contactItems = document.querySelectorAll('.contact-item');
    
    contactItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(5px)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
        });
    });
}

// Fungsi untuk memeriksa dan memuat foto dari localStorage
function loadProfileImageFromStorage() {
    try {
        const savedImage = localStorage.getItem('profileImage');
        if (savedImage) {
            document.getElementById('profileImage').src = savedImage;
            console.log('Foto profil dimuat dari localStorage');
        }
    } catch (error) {
        console.log('Tidak dapat memuat foto dari localStorage');
    }
}

// Fungsi untuk mengedit data profil (contoh fitur)
function setupProfileEdit() {
    // Klik pada nama untuk mengedit
    document.getElementById('profileName').addEventListener('click', function() {
        const newName = prompt('Masukkan nama baru:', this.textContent);
        if (newName && newName.trim() !== '') {
            this.textContent = newName.trim();
            profileData.name = newName.trim();
            console.log('Nama diperbarui:', newName);
        }
    });
    
    // Klik pada deskripsi untuk mengedit
    document.getElementById('profileDesc').addEventListener('click', function() {
        const newDesc = prompt('Masukkan deskripsi baru:', this.textContent);
        if (newDesc && newDesc.trim() !== '') {
            this.textContent = newDesc.trim();
            profileData.description = newDesc.trim();
            console.log('Deskripsi diperbarui');
        }
    });
}

// Fungsi untuk inisialisasi semua fitur
function initializePage() {
    // Muat foto dari localStorage jika ada
    loadProfileImageFromStorage();
    
    // Muat data profil
    loadProfileData();
    
    // Atur efek hover pada kontak
    setupContactHoverEffects();
    
    // Atur fitur edit profil (opsional)
    setupProfileEdit();
    
    // Event listener untuk foto profil
    document.getElementById('profileImage').addEventListener('click', changeProfileImage);
    
    // Tambahkan animasi saat halaman dimuat
    document.querySelector('.container').style.opacity = '0';
    document.querySelector('.container').style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        document.querySelector('.container').style.transition = 'opacity 0.5s, transform 0.5s';
        document.querySelector('.container').style.opacity = '1';
        document.querySelector('.container').style.transform = 'translateY(0)';
    }, 100);
    
    console.log('Halaman berhasil diinisialisasi!');
}

// Jalankan inisialisasi saat halaman selesai dimuat
document.addEventListener('DOMContentLoaded', initializePage);

// Export data untuk digunakan di file lain (jika diperlukan)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { profileData, loadProfileData };
}
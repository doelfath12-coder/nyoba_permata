document.addEventListener('DOMContentLoaded', () => {
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    const navbar = document.getElementById('navbar');
    const contactForm = document.getElementById('contact-form');

    // 1. Toggle Menu Mobile
    mobileMenuButton.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    // Menutup menu mobile ketika salah satu link diklik
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
        });
    });

    // 2. Efek Scroll (Opsional: Membuat Navbar lebih solid saat di-scroll)
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('shadow-lg', 'bg-opacity-95'); // Menambah bayangan dan sedikit transparansi
        } else {
            navbar.classList.remove('shadow-lg', 'bg-opacity-95');
        }
    });

    // 3. Penanganan Formulir Kontak (Contoh sederhana)
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Dapatkan data formulir (Contoh: hanya nama)
        const nama = document.getElementById('nama').value;
        
        // Logika pengiriman data (Biasanya menggunakan AJAX/Fetch ke backend)
        console.log(`Formulir dikirim oleh: ${nama}`);
        
        // Tampilkan pesan sukses sederhana
        alert(`Terima kasih ${nama}! Pesan Anda telah kami terima dan akan segera kami proses.`);
        
        // Reset formulir
        contactForm.reset();
    });
});
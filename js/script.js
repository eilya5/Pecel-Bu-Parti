
// ========================================
// DATA MENU RUMAH MAKAN BU PARTI
// Total: 24 produk
// ========================================

const menuMakanan = [
    {
        nama: "Nasi Pecel",
        harga: 7000,
        deskripsi: "Nasi dengan sayuran dan sambal pecel.",
        gambar: "image/Makanan/Nasi Pecel.jpg"
    },
    {
        nama: "Nasi Putih",
        harga: 5000,
        deskripsi: "Nasi putih hangat.",
        gambar: "image/Makanan/Nasi Putih.jpg"
    },
    {
        nama: "Nasi Campur",
        harga: 8000,
        deskripsi: "Nasi dengan aneka lauk pilihan.",
        gambar: "image/Makanan/Nasi Campur.jpg"
    },
    {
        nama: "Nasi Pecel Campur",
        harga: 10000,
        deskripsi: "Perpaduan nasi pecel dan lauk campur.",
        gambar: "image/Makanan/Nasi Pecel Campur.jpg"
    },
    {
        nama: "Nasi Sayur",
        harga: 8000,
        deskripsi: "Nasi dengan sayur pilihan.",
        gambar: "image/Makanan/Nasi Sayur.jpeg"
    }
];

const menuLauk = [
    {
        nama: "Telur Sayur",
        harga: 5000,
        deskripsi: "Telur dengan olahan sayur.",
        gambar: "image/Makanan/Telur Sayur.jpg"
    },
    {
        nama: "Paru",
        harga: 12000,
        deskripsi: "Olahan paru dengan bumbu pilihan.",
        gambar: "image/Makanan/Paru.jpg"
    },
    {
        nama: "Ayam Bakar/Goreng",
        harga: 14000,
        deskripsi: "Ayam bakar atau ayam goreng.",
        gambar: "image/Makanan/Ayam Bakar,Goreng.jpg"
    },
    {
        nama: "Udang Goreng",
        harga: 4000,
        deskripsi: "Udang goreng gurih.",
        gambar: "image/Makanan/Udang Goreng.jpg"
    },
    {
        nama: "Bandeng Presto",
        harga: 20000,
        deskripsi: "Ikan bandeng presto.",
        gambar: "image/Makanan/Bandeng Presto.jpg"
    },
    {
        nama: "Lele Goreng Tepung",
        harga: 13000,
        deskripsi: "Lele goreng dengan lapisan tepung.",
        gambar: "image/Makanan/Lele Goreng Tepung.jpg"
    },
    {
        nama: "Ayam Asam Manis",
        harga: 14000,
        deskripsi: "Ayam dengan saus asam manis.",
        gambar: "image/Makanan/Ayam Asam Manis.jpg"
    },
    {
        nama: "Kikil Sapi",
        harga: 10000,
        deskripsi: "Kikil sapi dengan bumbu pilihan.",
        gambar: "image/Makanan/Kikil Sapi.jpg"
    },
    {
        nama: "Rempelo Ati (1 pasang)",
        harga: 7000,
        deskripsi: "Rempelo ati satu pasang.",
        gambar: "image/Makanan/Rempelo Ati.jpg"
    },
    {
        nama: "Wader (1 porsi)",
        harga: 10000,
        deskripsi: "Wader goreng satu porsi.",
        gambar: "image/Makanan/Wader.jpg"
    },
    {
        nama: "Bakso",
        harga: 6000,
        deskripsi: "Bakso dengan kuah gurih.",
        gambar: "image/Makanan/Bakso.jpg"
    },
    {
        nama: "Gorengan",
        harga: 2000,
        deskripsi: "Gorengan pilihan.",
        gambar: "image/Makanan/Gorengan.jpg"
    },
    {
        nama: "Tahu Bacem",
        harga: 4000,
        deskripsi: "Tahu bacem dengan rasa manis gurih.",
        gambar: "image/Makanan/Tahu Bacem.jpg"
    }
];

const menuMinuman = [
    {
        nama: "Teh Es/Panas",
        harga: 4000,
        deskripsi: "Teh hangat atau dingin.",
        gambar: "image/Minuman/Es Teh.jpg"
    },
    {
        nama: "Jeruk",
        harga: 7000,
        deskripsi: "Minuman jeruk segar.",
        gambar: "image/Minuman/Es Jeruk.jpg"
    },
    {
        nama: "Es Dawet",
        harga: 7000,
        deskripsi: "Minuman dawet segar.",
        gambar: "image/Minuman/Es Dawet.jpg"
    },
    {
        nama: "Es Jenang",
        harga: 8000,
        deskripsi: "Minuman es jenang.",
        gambar: "image/Minuman/Jenang.jpg"
    },
    {
        nama: "Es Jenang Campur",
        harga: 8000,
        deskripsi: "Es jenang dengan aneka campuran.",
        gambar: "image/Minuman/Jenang Campur.jpg"
    },
    {
        nama: "Kopi",
        harga: 5000,
        deskripsi: "Kopi hangat.",
        gambar: "image/Minuman/Kopi.jpg"
    }
];

// ========================================
// FORMAT HARGA RUPIAH
// ========================================

function formatRupiah(angka) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(angka);
}

// ========================================
// MENAMPILKAN KARTU MENU
// ========================================

function tampilkanMenu(dataMenu, idSlider) {
    const slider = document.getElementById(idSlider);

    slider.innerHTML = dataMenu.map(menu => `
        <article class="menu-card">
            <div class="menu-photo">
                <img
                    src="${menu.gambar}"
                    alt="${menu.nama}"
                    loading="lazy"
                    onerror="
                        this.style.display='none';
                        this.nextElementSibling.style.display='flex';
                    "
                >
                <div class="photo-placeholder" style="display:none">
                    Foto ${menu.nama}
                </div>
            </div>

            <div class="menu-info">
                <h3>${menu.nama}</h3>
                <p>${menu.deskripsi}</p>
                <span class="menu-price">
                    ${formatRupiah(menu.harga)}
                </span>
            </div>
        </article>
    `).join("");
}

// ========================================
// MENAMPILKAN 3 KATEGORI
// ========================================

tampilkanMenu(menuMakanan, "makanan-slider");
tampilkanMenu(menuLauk, "lauk-slider");
tampilkanMenu(menuMinuman, "minuman-slider");

// ========================================
// FUNGSI TOMBOL SLIDER
// ========================================

document.querySelectorAll(".slider-wrapper").forEach(wrapper => {
    const slider = wrapper.querySelector(".menu-slider");
    const tombolKiri = wrapper.querySelector(".prev");
    const tombolKanan = wrapper.querySelector(".next");

    tombolKiri.addEventListener("click", () => {
        slider.scrollBy({
            left: -slider.clientWidth * 0.8,
            behavior: "smooth"
        });
    });

    tombolKanan.addEventListener("click", () => {
        slider.scrollBy({
            left: slider.clientWidth * 0.8,
            behavior: "smooth"
        });
    });
});

// ========================================
// CEK JUMLAH MENU
// ========================================

console.log("Jumlah Menu Makanan:", menuMakanan.length);
console.log("Jumlah Menu Lauk:", menuLauk.length);
console.log("Jumlah Menu Minuman:", menuMinuman.length);
console.log(
    "Total seluruh menu:",
    menuMakanan.length + menuLauk.length + menuMinuman.length
);


        
// DATA SISWA
let dataSiswa = JSON.parse(localStorage.getItem("dataSiswa")) || [
    {
        id: 1,
        nama: "Mei",
        nis: "001",
        kelas: "XI TKJ",
        foto: ""
    }
];

// DATA GURU
// Perbaikan khusus agar data guru lama yang salah diganti.
if (localStorage.getItem("perbaikanDataGuruV2") !== "1") {
    localStorage.removeItem("dataGuru");
    localStorage.setItem("perbaikanDataGuruV2", "1");
}

let dataGuru = JSON.parse(localStorage.getItem("dataGuru")) || [
    {
        id: 1,
        nama: "Yasir",
        mapel: "Produktif TKJ",
        foto: ""
    }
];

// SIMPAN DATA
function simpanPenyimpanan() {
    try {
        localStorage.setItem("dataSiswa", JSON.stringify(dataSiswa));
        localStorage.setItem("dataGuru", JSON.stringify(dataGuru));
    } catch (error) {
        alert("Penyimpanan penuh. Gunakan foto yang lebih kecil.");
    }
}

// PINDAH HALAMAN
function tampilkanHalaman(nama) {
    document.querySelectorAll(".halaman").forEach(function(halaman) {
        halaman.style.display = "none";
    });

    document.getElementById(nama).style.display = "block";

    if (nama === "siswa") tampilkanSiswa();
    if (nama === "guru") tampilkanGuru();

    perbaruiStatistik();
}

// STATISTIK
function perbaruiStatistik() {
    document.getElementById("jumlahSiswa").textContent = dataSiswa.length;
    document.getElementById("jumlahGuru").textContent = dataGuru.length;
}

// TUTUP FORM
function tutupForm(id) {
    document.getElementById(id).style.display = "none";
}

// BACA FOTO
function bacaFoto(input, callback) {
    let file = input.files[0];

    if (!file) {
        callback(null);
        return;
    }

    if (!file.type.startsWith("image/")) {
        alert("File harus berupa gambar!");
        callback(undefined);
        return;
    }

    if (file.size > 2 * 1024 * 1024) {
        alert("Ukuran foto maksimal 2 MB!");
        callback(undefined);
        return;
    }

    let reader = new FileReader();

    reader.onload = function(e) {
        callback(e.target.result);
    };

    reader.onerror = function() {
        alert("Foto gagal dibaca!");
        callback(undefined);
    };

    reader.readAsDataURL(file);
}

// ========================
// FITUR SISWA
// ========================

function bukaFormSiswa() {
    document.getElementById("idSiswa").value = "";
    document.getElementById("namaSiswa").value = "";
    document.getElementById("nisSiswa").value = "";
    document.getElementById("kelasSiswa").value = "";
    document.getElementById("fotoSiswa").value = "";

    document.getElementById("judulFormSiswa").textContent = "Tambah Siswa";
    document.getElementById("formSiswa").style.display = "block";
}

function simpanSiswa() {
    let id = document.getElementById("idSiswa").value;
    let nama = document.getElementById("namaSiswa").value.trim();
    let nis = document.getElementById("nisSiswa").value.trim();
    let kelas = document.getElementById("kelasSiswa").value.trim();
    let inputFoto = document.getElementById("fotoSiswa");

    if (!nama || !nis || !kelas) {
        alert("Nama, NIS, dan kelas harus diisi!");
        return;
    }

    if (dataSiswa.some(s => s.nis === nis && String(s.id) !== id)) {
        alert("NIS sudah digunakan!");
        return;
    }

    let indeks = dataSiswa.findIndex(s => String(s.id) === id);

    function lanjutkan(foto) {
        if (foto === undefined) return;

        if (indeks >= 0) {
            dataSiswa[indeks].nama = nama;
            dataSiswa[indeks].nis = nis;
            dataSiswa[indeks].kelas = kelas;

            if (foto !== null) {
                dataSiswa[indeks].foto = foto;
            }
        } else {
            dataSiswa.push({
                id: Date.now(),
                nama: nama,
                nis: nis,
                kelas: kelas,
                foto: foto || ""
            });
        }

        simpanPenyimpanan();
        tutupForm("formSiswa");
        tampilkanSiswa();
        perbaruiStatistik();

        alert("Data siswa berhasil disimpan!");
    }

    if (inputFoto.files[0]) {
        bacaFoto(inputFoto, lanjutkan);
    } else if (indeks >= 0) {
        lanjutkan(null);
    } else {
        lanjutkan("");
    }
}

function tampilkanSiswa() {
    let isi = document.getElementById("isiSiswa");
    let cari = document.getElementById("cariSiswa").value.toLowerCase();

    isi.innerHTML = "";

    let hasil = dataSiswa.filter(function(s) {
        return s.nama.toLowerCase().includes(cari) ||
            s.nis.toLowerCase().includes(cari) ||
            s.kelas.toLowerCase().includes(cari);
    });

    document.getElementById("kosongSiswa").textContent =
        hasil.length === 0 ? "Data siswa tidak ditemukan." : "";

    hasil.forEach(function(s, index) {
        let tr = document.createElement("tr");

        let nomor = document.createElement("td");
        nomor.textContent = index + 1;

        let selFoto = document.createElement("td");

        if (s.foto) {
            let gambar = document.createElement("img");
            gambar.src = s.foto;
            gambar.alt = "Foto siswa";
            selFoto.appendChild(gambar);
        } else {
            selFoto.textContent = "Belum ada foto";
        }

        let nama = document.createElement("td");
        nama.textContent = s.nama;

        let nis = document.createElement("td");
        nis.textContent = s.nis;

        let kelas = document.createElement("td");
        kelas.textContent = s.kelas;

        let aksi = document.createElement("td");
        aksi.className = "aksi";

        let tombolEdit = document.createElement("button");
        tombolEdit.textContent = "Edit";
        tombolEdit.className = "edit";
        tombolEdit.onclick = function() {
            editSiswa(s.id);
        };

        let tombolHapus = document.createElement("button");
        tombolHapus.textContent = "Hapus";
        tombolHapus.className = "hapus";
        tombolHapus.onclick = function() {
            hapusSiswa(s.id);
        };

        aksi.appendChild(tombolEdit);
        aksi.appendChild(tombolHapus);

        tr.append(nomor, selFoto, nama, nis, kelas, aksi);
        isi.appendChild(tr);
    });
}

function editSiswa(id) {
    let s = dataSiswa.find(s => s.id === id);
    if (!s) return;

    document.getElementById("idSiswa").value = s.id;
    document.getElementById("namaSiswa").value = s.nama;
    document.getElementById("nisSiswa").value = s.nis;
    document.getElementById("kelasSiswa").value = s.kelas;
    document.getElementById("fotoSiswa").value = "";

    document.getElementById("judulFormSiswa").textContent = "Edit Siswa";
    document.getElementById("formSiswa").style.display = "block";
}

function hapusSiswa(id) {
    if (!confirm("Yakin ingin menghapus data siswa ini?")) return;

    dataSiswa = dataSiswa.filter(s => s.id !== id);

    simpanPenyimpanan();
    tampilkanSiswa();
    perbaruiStatistik();
}

// ========================
// FITUR GURU
// ========================

function bukaFormGuru() {
    document.getElementById("idGuru").value = "";
    document.getElementById("namaGuru").value = "";
    document.getElementById("mapelGuru").value = "";
    document.getElementById("fotoGuru").value = "";

    document.getElementById("judulFormGuru").textContent = "Tambah Guru";
    document.getElementById("formGuru").style.display = "block";
}

function simpanGuru() {
    let id = document.getElementById("idGuru").value;
    let nama = document.getElementById("namaGuru").value.trim();
    let mapel = document.getElementById("mapelGuru").value.trim();
    let inputFoto = document.getElementById("fotoGuru");

    if (!nama || !mapel) {
        alert("Nama guru dan mata pelajaran harus diisi!");
        return;
    }

    let indeks = dataGuru.findIndex(g => String(g.id) === id);

    function lanjutkan(foto) {
        if (foto === undefined) return;

        if (indeks >= 0) {
            dataGuru[indeks].nama = nama;
            dataGuru[indeks].mapel = mapel;

            if (foto !== null) {
                dataGuru[indeks].foto = foto;
            }
        } else {
            dataGuru.push({
                id: Date.now(),
                nama: nama,
                mapel: mapel,
                foto: foto || ""
            });
        }

        simpanPenyimpanan();
        tutupForm("formGuru");
        tampilkanGuru();
        perbaruiStatistik();

        alert("Data guru berhasil disimpan!");
    }

    if (inputFoto.files[0]) {
        bacaFoto(inputFoto, lanjutkan);
    } else if (indeks >= 0) {
        lanjutkan(null);
    } else {
        lanjutkan("");
    }
}

function tampilkanGuru() {
    let isi = document.getElementById("isiGuru");
    let cari = document.getElementById("cariGuru").value.toLowerCase();

    isi.innerHTML = "";

    let hasil = dataGuru.filter(function(g) {
        return g.nama.toLowerCase().includes(cari) ||
            g.mapel.toLowerCase().includes(cari);
    });

    document.getElementById("kosongGuru").textContent =
        hasil.length === 0 ? "Data guru tidak ditemukan." : "";

    hasil.forEach(function(g, index) {
        let tr = document.createElement("tr");

        let nomor = document.createElement("td");
        nomor.textContent = index + 1;

        let selFoto = document.createElement("td");

        if (g.foto) {
            let gambar = document.createElement("img");
            gambar.src = g.foto;
            gambar.alt = "Foto guru";
            selFoto.appendChild(gambar);
        } else {
            selFoto.textContent = "Belum ada foto";
        }

        let nama = document.createElement("td");
        nama.textContent = g.nama;

        let mapel = document.createElement("td");
        mapel.textContent = g.mapel;

        let aksi = document.createElement("td");
        aksi.className = "aksi";

        let tombolEdit = document.createElement("button");
        tombolEdit.textContent = "Edit";
        tombolEdit.className = "edit";
        tombolEdit.onclick = function() {
            editGuru(g.id);
        };

        let tombolHapus = document.createElement("button");
        tombolHapus.textContent = "Hapus";
        tombolHapus.className = "hapus";
        tombolHapus.onclick = function() {
            hapusGuru(g.id);
        };

        aksi.appendChild(tombolEdit);
        aksi.appendChild(tombolHapus);

        tr.append(nomor, selFoto, nama, mapel, aksi);
        isi.appendChild(tr);
    });
}

function editGuru(id) {
    let g = dataGuru.find(g => g.id === id);
    if (!g) return;

    document.getElementById("idGuru").value = g.id;
    document.getElementById("namaGuru").value = g.nama;
    document.getElementById("mapelGuru").value = g.mapel;
    document.getElementById("fotoGuru").value = "";

    document.getElementById("judulFormGuru").textContent = "Edit Guru";
    document.getElementById("formGuru").style.display = "block";
}

function hapusGuru(id) {
    if (!confirm("Yakin ingin menghapus data guru ini?")) return;

    dataGuru = dataGuru.filter(g => g.id !== id);

    simpanPenyimpanan();
    tampilkanGuru();
    perbaruiStatistik();
}

// TAMPILAN AWAL
perbaruiStatistik();
tampilkanSiswa();


const tombol = document.querySelectorAll("button");
const input = document.querySelector("input");
const tabel = document.querySelector("table");

const dataSiswa = [
    ["1", "Mei", "001", "XI TKJ"],
    ["2", "Andi", "002", "XI TKJ"],
    ["3", "Sinta", "003", "XI TKJ"]
];

function tampilkanSiswa() {
    tabel.innerHTML = `
        <tr>
            <th>No</th>
            <th>Nama</th>
            <th>NIS</th>
            <th>Kelas</th>
        </tr>
    `;

    dataSiswa.forEach(data => {
        tabel.innerHTML += `
            <tr>
                <td>${data[0]}</td>
                <td>${data[1]}</td>
                <td>${data[2]}</td>
                <td>${data[3]}</td>
            </tr>
        `;
    });
}

input.addEventListener("input", function() {
    const cari = input.value.toLowerCase();

    document.querySelectorAll("table tr").forEach((baris, index) => {
        if (index === 0) return;

        baris.style.display =
            baris.textContent.toLowerCase().includes(cari)
            ? ""
            : "none";
    });
});

tombol.forEach(button => {
    if (button.textContent.trim() === "Tambah Siswa") {
        button.addEventListener("click", function() {
            const nama = prompt("Masukkan nama siswa:");
            if (!nama) return;

            const nis = prompt("Masukkan NIS:");
            if (!nis) return;

            const kelas = prompt("Masukkan kelas:");
            if (!kelas) return;

            dataSiswa.push([
                String(dataSiswa.length + 1),
                nama,
                nis,
                kelas
            ]);

            tampilkanSiswa();
        });
    }
});

// Fungsi pembantu untuk menghitung rata-rata
function hitungRataRata(tugas, ujian, praktik) {
    let t = Number(tugas) || 0;
    let u = Number(ujian) || 0;
    let p = Number(praktik) || 0;
    let rata = (t + u + p) / 3;
    return Math.round(rata); // Dibulatkan agar tidak ada desimal panjang
}

function generateRapot() {
    // 1. Ambil & Masukkan Identitas
    document.getElementById('pNama').innerText = document.getElementById('iNama').value;
    document.getElementById('pNisn').innerText = document.getElementById('iNisn').value;
    document.getElementById('pKelas').innerText = document.getElementById('iKelas').value;
    document.getElementById('pSemester').innerText = document.getElementById('iSemester').value;
    document.getElementById('pSekolah').innerText = document.getElementById('iSekolah').value.toUpperCase();

    // 2. Ambil & Hitung Nilai Agama
    let agmT = document.getElementById('iAgamaTugas').value;
    let agmU = document.getElementById('iAgamaUjian').value;
    let agmP = document.getElementById('iAgamaPraktik').value;
    document.getElementById('pAgamaNilai').innerText = hitungRataRata(agmT, agmU, agmP);
    document.getElementById('pAgamaDeskripsi').innerText = document.getElementById('iAgamaDeskripsi').value;

    // Ambil & Hitung Nilai Matematika
    let mtkT = document.getElementById('iMtkTugas').value;
    let mtkU = document.getElementById('iMtkUjian').value;
    let mtkP = document.getElementById('iMtkPraktik').value;
    document.getElementById('pMtkNilai').innerText = hitungRataRata(mtkT, mtkU, mtkP);
    document.getElementById('pMtkDeskripsi').innerText = document.getElementById('iMtkDeskripsi').value;

    // 3. Kehadiran
    document.getElementById('pSakit').innerText = document.getElementById('iSakit').value + " Hari";
    document.getElementById('pIzin').innerText = document.getElementById('iIzin').value + " Hari";
    document.getElementById('pAlfa').innerText = document.getElementById('iAlfa').value + " Hari";

    // 4. Sikap, Ekskul, Prestasi
    document.getElementById('pSikap').innerText = document.getElementById('iSikap').value || "-";
    document.getElementById('pEkskul').innerText = document.getElementById('iEkskul').value || "-";
    document.getElementById('pPrestasi').innerText = document.getElementById('iPrestasi').value || "-";

    // 5. Catatan & Kenaikan
    document.getElementById('pCatatan').innerText = document.getElementById('iCatatan').value;
    document.getElementById('pKenaikan').innerText = document.getElementById('iKenaikan').value;

    // Set tanggal hari ini otomatis untuk ttd
    let opsiTanggal = { year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('tanggalHariIni').innerText = new Date().toLocaleDateString('id-ID', opsiTanggal);

    // Sembunyikan Form, Tampilkan Area Print
    document.querySelector('.container.hide-on-print').style.display = 'none';
    document.getElementById('printArea').style.display = 'block';
}

function tutupRapot() {
    // Kembalikan ke form input jika ada yang salah ketik
    document.querySelector('.container.hide-on-print').style.display = 'block';
    document.getElementById('printArea').style.display = 'none';
}
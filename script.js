const SemuaTombol = document.querySelectorAll(".btn-tambah");

SemuaTombol.forEach(function(tombol) {
    tombol.addEventListener("click", function () {
        tombol.textContent = "✅ ditambahkan" 

        setTimeout(function() {
            tombol.textContent = "+ Tambah"
        }, 1500);
    });
});

// fitur kirim pesan sukses
const formkontak = document.getElementById("form-kontak");
const pesanSukses = document.getElementById("pesan-sukses");

formkontak.addEventListener("submit", function(event) {
    event.preventDefault(); 
    pesanSukses.style.display = "block";
    formkontak.reset();

    setTimeout(function() {
        pesanSukses.style.display = "none";
    }, 15000);
});
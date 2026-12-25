document.addEventListener("DOMContentLoaded", function () {
  const nama = document.getElementById("boothName");
  const timer = document.getElementById("countdown");
  const jumlah = document.getElementById("photoCount");
  const tombol = document.getElementById("saveBtn");

  if (!nama || !timer || !jumlah || !tombol) {
    alert("ID pada admin.html tidak sesuai.");
    return;
  }

  const status = document.createElement("p");
  status.style.textAlign = "center";
  tombol.insertAdjacentElement("afterend", status);

  try {
    const data = JSON.parse(
      localStorage.getItem("boothSettings") || "{}"
    );

    nama.value = data.name || "Korean Photo Booth";
    timer.value = data.timer || 3;
    jumlah.value = data.count || 4;
  } catch (error) {
    status.textContent = "Pengaturan lama gagal dibaca.";
  }

  tombol.addEventListener("click", function () {
    if (!timer.reportValidity() ||
        !jumlah.reportValidity()) return;

    const pengaturan = {
      name: nama.value.trim() || "Korean Photo Booth",
      timer: Number(timer.value),
      count: Number(jumlah.value)
    };

    try {
      localStorage.setItem(
        "boothSettings",
        JSON.stringify(pengaturan)
      );

      status.textContent = "Pengaturan berhasil disimpan!";
      status.style.color = "green";
    } catch (error) {
      status.textContent = "Gagal menyimpan pengaturan.";
      status.style.color = "red";
    }
  });
});

const nameInput = document.getElementById("boothName");
const timerInput = document.getElementById("countdown");
const countInput = document.getElementById("photoCount");
const saveBtn = document.getElementById("saveBtn");

const saved = JSON.parse(
  localStorage.getItem("boothSettings") || "{}"
);

nameInput.value = saved.name || "Korean Photo Booth";
timerInput.value = saved.timer || 3;
countInput.value = saved.count || 4;

saveBtn.addEventListener("click", function () {
  if (!timerInput.reportValidity() ||
      !countInput.reportValidity()) {
    return;
  }

  const settings = {
    name: nameInput.value.trim() || "Korean Photo Booth",
    timer: Number(timerInput.value),
    count: Number(countInput.value)
  };

  localStorage.setItem(
    "boothSettings",
    JSON.stringify(settings)
  );

  alert("Pengaturan berhasil disimpan!");
});

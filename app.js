const videoInput = document.getElementById("videoFile");
const preview = document.getElementById("preview");
const fileInfo = document.getElementById("fileInfo");
const startBtn = document.getElementById("startBtn");
const notice = document.getElementById("notice");
let currentVideoUrl = null;

videoInput.addEventListener("change", () => {
  const file = videoInput.files && videoInput.files[0];
  if (!file) {
    startBtn.disabled = true;
    preview.hidden = true;
    fileInfo.textContent = "មិនទាន់បានជ្រើសរើសឯកសារទេ";
    return;
  }
  if (!file.type.startsWith("video/")) {
    fileInfo.textContent = "សូមជ្រើសរើសឯកសារវីដេអូ។";
    startBtn.disabled = true;
    return;
  }
  if (currentVideoUrl) URL.revokeObjectURL(currentVideoUrl);
  currentVideoUrl = URL.createObjectURL(file);
  preview.src = currentVideoUrl;
  preview.hidden = false;
  fileInfo.textContent = `${file.name} · ${(file.size / (1024 * 1024)).toFixed(1)} MB`;
  startBtn.disabled = false;
  notice.textContent = "បានជ្រើសរើសវីដេអូរួចរាល់។ ការបកប្រែ AI នឹងដំណើរការនៅជំហានបន្ទាប់។";
});

startBtn.addEventListener("click", () => {
  notice.textContent = "នេះជាកំណែ Step 1 សម្រាប់សាកល្បង UI ប៉ុណ្ណោះ។ មិនទាន់បានបញ្ជូនវីដេអូទៅ server ឬដំណើរការ AI ទេ។";
});

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(err => console.log("PWA setup:", err));
  });
}
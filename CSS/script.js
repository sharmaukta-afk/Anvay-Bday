let currentSlot = 1;

function showSlide(num) {
  document.querySelectorAll('.slide').forEach(slide => {
    slide.classList.remove('active');
  });

  document.querySelectorAll('.controls button').forEach(btn => {
    btn.classList.remove('active-btn');
  });

  document.getElementById('slide' + num).classList.add('active');
  document.getElementById('btn' + num).classList.add('active-btn');
}

function triggerUpload(slot) {
  currentSlot = slot;
  document.getElementById('fileInput').click();
}

function loadImage(event) {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function (e) {
      const img = document.getElementById('img' + currentSlot);
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }
}
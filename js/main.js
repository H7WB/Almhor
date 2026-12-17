// Contact form (contact page)
const form = document.getElementById('contact-form');

if (form) {
  // the browser checks "required" and the email format before this runs
  form.addEventListener('submit', function (event) {
    event.preventDefault(); // no page reload
    const name = document.getElementById('name').value;
    document.getElementById('result').textContent = 'شكراً ' + name + '، هذا نموذج تجريبي ولم تُرسل الرسالة.';
    form.reset();
  });
}
// show the clicked phone picture bigger
const zoom = document.getElementById('zoom');

if (zoom) {
  const big = document.getElementById('zoom-img');
  document.querySelectorAll('.phone img').forEach(function (img) {
    img.addEventListener('click', function () {
      big.src = img.src;
      big.alt = img.alt;
      zoom.showModal();
    });
  });
  document.getElementById('close-zoom').addEventListener('click', function () {
    zoom.close();
  });
}

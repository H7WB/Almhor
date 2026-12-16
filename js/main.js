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

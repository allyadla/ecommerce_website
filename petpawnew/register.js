function register(){
  const user = document.getElementById('username').value.trim();
  const pw = document.getElementById('password').value.trim();

  if (!user || !pw) {
    alert('Isi username & pw, goblok');
    return;
  }

  const fd = new FormData();
  fd.append('username', user);
  fd.append('password', pw);

 fetch('api/register.php', { method: 'POST', body: fd })
  .then(r => r.json())
  .then(data => {
    if (data.status === "success") {
      alert('Akun dibuat – login sekarang, bro');
      window.location.href = 'login.html';
    } else {
      alert(data.message || 'Registrasi gagal – cek PHP log');
    }
  })
  .catch(err => {
    console.error(err);
    alert('Server gagal – cek console atau XAMPP log');
  });
}
const $ = id => document.getElementById(id);

$('guestBtn').addEventListener('click', () => {
  window.location.href = '../CustomerPage/Main.html';
});

$('showPw').addEventListener('change', e => {
  $('password').type = e.target.checked ? 'text' : 'password';
});

$('signInForm').addEventListener('submit', e => {
  e.preventDefault();
  $('message').textContent = 'Staff sign-in isn’t connected to a server yet.';
});
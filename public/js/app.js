const loginForm = document.getElementById('loginForm');
const message = document.getElementById('message');

loginForm?.addEventListener('submit', async event => {
  event.preventDefault();
  message.textContent = '';

  try {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: document.getElementById('email').value,
        password: document.getElementById('password').value
      })
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Login failed');

    localStorage.setItem('token', data.token);
    window.location.href = '/pages/dashboard.html';
  } catch (error) {
    message.textContent = error.message;
  }
});

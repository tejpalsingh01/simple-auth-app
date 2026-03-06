document.getElementById('loginForm').addEventListener('submit', async function (event) {
    event.preventDefault(); // Prevent default form submission
  
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
  
    // Send POST request to the backend login API
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });
  
    const data = await response.json();
    const messageElement = document.getElementById('loginMessage');
  
    // Handle the response based on status code
    if (response.ok) {
      messageElement.textContent = data.msg;
      messageElement.style.color = 'green';
      // Redirect user to the main page or dashboard
      setTimeout(() => {
        window.location.href = '/index.html'; // Redirect to home or dashboard
      }, 2000);
    } else {
      messageElement.textContent = data.msg || 'Login failed';
      messageElement.style.color = 'red';
    }
  });
  
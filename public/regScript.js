

// login form event listener
// document.getElementById('loginForm').addEventListener('submit', async function(event) {
//     event.preventDefault();

//     const email = document.getElementById('loginEmail').value;
//     const password = document.getElementById('loginPassword').value;

//     try {
//         const response = await fetch('/api/auth/login', {
//             method: 'POST',
//             headers: { 'Content-Type': 'application/json' },
//             body: JSON.stringify({ email, password })
//         });

//         const data = await response.json(); // ✅ This will now work

//         if (response.ok) {
//             alert('Login successful!');
//             window.location.href = data.redirectUrl; // Redirect to index.html
//         } else {
//             document.getElementById('loginMessage').textContent = data.msg;
//         }
//     } catch (error) {
//         console.error('Error:', error);
//     }
// });


// Register form event listener
document.getElementById('registerForm').addEventListener('submit', async function (event) {
    event.preventDefault(); // Prevent the default form submission
  
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
  
    const response = await fetch('/api/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, email, password }),
    });
  
    const data = await response.json();
    const messageElement = document.getElementById('registerMessage');
    if (response.ok) {
      messageElement.textContent = data.msg;
      messageElement.style.color = 'green';
    } else {
      messageElement.textContent = data.msg;
      messageElement.style.color = 'red';
    }
  });
  

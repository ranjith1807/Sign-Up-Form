const form = document.getElementById('signupForm');
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const emailError = document.getElementById('emailError');
  const passwordError = document.getElementById('passwordError');
  const successMessage = document.getElementById('successMessage');

  let isEmailValid = false;
  let isPasswordValid = false;

 
  function checkAllGood() {
    if (isEmailValid && isPasswordValid && emailInput.value && passwordInput.value) {
      successMessage.style.display = 'block';
    } else {
      successMessage.style.display = 'none';
    }
  }


  emailInput.addEventListener('input', (e) => {
    const value = e.target.value;
    isEmailValid = false; 

    if (value.length <= 3) {
      emailError.textContent = 'Make sure your email is more than 3 characters and has @ and a .';
      emailError.style.display = 'block';
    } else if (!value.includes('@') || !value.includes('.')) {
      emailError.textContent = 'Make sure your email is more than 3 characters and has @ and a .';
      emailError.style.display = 'block';
    } else {
      emailError.style.display = 'none'; 
      isEmailValid = true;               
    }
    
    checkAllGood();
  });


  passwordInput.addEventListener('input', (e) => {
    const value = e.target.value;
    isPasswordValid = false; 

    if (value.length <= 8) {
      passwordError.textContent = 'Make sure your password is more than 8 characters';
      passwordError.style.display = 'block';
    } else {
      passwordError.style.display = 'none'; 
      isPasswordValid = true;               
    }

    checkAllGood();
  });


  form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!isEmailValid || !isPasswordValid || !emailInput.value || !passwordInput.value) {
      alert("Invalid Details");
      return;
    }

    const userConfirmed = window.confirm('Successfull SignUp');

    if (userConfirmed) {
      window.alert('Successful signup!');
    } else {
      form.reset(); 
      emailError.style.display = 'none';
      passwordError.style.display = 'none';
      successMessage.style.display = 'none';
      isEmailValid = false;
      isPasswordValid = false;
    }
  });
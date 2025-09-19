let phoneNumber = document.querySelector('.phoneNumber');
let password = document.querySelector('.password');
let btnReg = document.querySelector('.btnReg');


document.addEventListener('DOMContentLoaded', () => {
  let burger = document.querySelector('.burgers');
  let nav2 = document.querySelector('.nav2');

  burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    nav2.classList.toggle('show');
  });
});
btnReg.addEventListener('click', function (e) {
  e.preventDefault();
  fetch('https://rentcar.stepprojects.ge/api/Users/register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      "phoneNumber": phoneNumber.value,
      "password": password.value,

    })
  }).then(resp => resp.json())
    .then(data => {
      console.log(data)
      window.location.href = "../login/login.html";
    })
    .catch(er => console.log(er));
})
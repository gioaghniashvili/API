let phoneNumber = document.querySelector('.phoneNumber');
let password = document.querySelector('.password');
let btnReg = document.querySelector('.btnReg');


let logOutBtn = document.querySelector(".LogOut");
let registerLink = document.querySelector(".register-link");
let isAuth = localStorage.getItem("token");

if (isAuth) {
    logOutBtn.style.display = "inline-block";
    registerLink.style.display = "none";
}
else {
    logOutBtn.style.display = "none";
    registerLink.style.display = "inline-block";
}

logOutBtn.addEventListener("click", function () {
    localStorage.removeItem("token");
    window.location.reload(); 
});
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
  fetch('https://rentcar.stepprojects.ge/api/Users/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      "phoneNumber": phoneNumber.value,
      "password": password.value
    })
  })
  .then(resp => resp.json())
  .then(data => {
      console.log(data)
      window.location.href = "../rooms/rooms.html"; 
      localStorage.setItem("token", data.token);
    })
  })
  .catch(er => console.log(er));
function renderNav() {
  let nav = document.getElementById('nav');
  let token = localStorage.getItem('token');
  if (token) {
    nav.innerHTML = `
      <button id="logoutBtn">Logout</button>
    `;
    document.getElementById('logoutBtn').addEventListener('click', () => {
      localStorage.removeItem('token');
      window.location.reload();
    });
  }
}

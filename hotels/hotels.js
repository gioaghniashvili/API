let main = document.querySelector('.main')
let cities = document.querySelector('.cities')
let Cities = document.querySelector('.Cities')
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

function renderHTML(arr) {
    arr.forEach(el => {
        main.innerHTML += `
        <div class="card" style="width: 18rem;">
            <img src="${el.featuredImage}" class="card-img-top" alt="${el.name}">
            <div class="card-bodything">
                <div class="card-body">
                    <h5 class="card-title">${el.name}</h5>
                </div>
                <button class="btn-booked">View Rooms</button>
            </div>
        </div>`
    });

    attachViewRoomsListeners(arr)
}

function renderCities(arr) {
    arr.forEach(el => {
        Cities.innerHTML += `<button class="btnElement">${el}</button>`
    });
}

function attachViewRoomsListeners(arr) {
    let btns = document.querySelectorAll('.btn-booked');
    btns.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            localStorage.setItem('selectedHotelId', arr[index].id);
            window.location.href = '../hotelID/hotelID.html'; 
        });
    });
}

fetch('https://hotelbooking.stepprojects.ge/api/Hotels/GetAll')
.then(resp => resp.json())
.then(data => {
    renderHTML(data)
})
.catch(er => console.log(er));

fetch('https://hotelbooking.stepprojects.ge/api/Hotels/GetCities')
.then(resp => resp.json())
.then(data => {
    renderCities(data)
})
.catch(er => console.log(er));

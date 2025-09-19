let main = document.querySelector(".main");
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


function randerHtml(arr){
    for(let i = 0; i <6; i++){


    console.log(arr[i])  
    main.innerHTML+=`
    <div class="card">
        <img src="${arr[i].images[0].source}" class="card-img-top" alt="${arr[i].name}">
        <div class="card-bodything">
          <div class="card-body">
            <h5 class="card-title">${arr[i].name}</h5>
            <h5 class="card-title">€${arr[i].pricePerNight}</h5>
          </div>
          <button class="btn-booked" data-id="${arr[i].id}">Book Now</button>
        </div>
      </div>
    `

    let bookButtons = document.querySelectorAll(".btn-booked");
    bookButtons.forEach( btn => {
    btn.addEventListener("click",  ()=> {
      let roomId = btn.getAttribute("data-id");
      window.location.href = `../booked/booked.html?roomId=${roomId}`;
    });
  });
}}


fetch("https://hotelbooking.stepprojects.ge/api/Rooms/GetAll")
.then(resp => resp.json())
.then(data =>{
  console.log(data)
  randerHtml(data)
})    
.catch(er => console.log(er));

    
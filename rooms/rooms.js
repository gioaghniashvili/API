let main = document.querySelector(".mn");
let GetRoomTypes = document.querySelector(".roomTypeSelect");
let checkInDate = document.querySelector(".checkInDate");
let checkOutDate = document.querySelector(".checkOutDate");
let filterBtn = document.querySelector(".filterBtn");
let rest = document.querySelector(".reset");
let guestCount = document.querySelector(".guestCount");
let priceRange = document.querySelector(".priceRANGER");
let priceValue = document.querySelector(".pricevalue");
let logOutBtn = document.querySelector(".LogOut");
let registerLink = document.querySelector(".register-link");
let isAuth = localStorage.getItem("token");


document.addEventListener('DOMContentLoaded', () => {
  let burger = document.querySelector('.burgers');
  let nav2 = document.querySelector('.nav2');

  burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    nav2.classList.toggle('show');
  });
});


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



let today = new Date().toISOString().split("T")[0];
checkInDate.setAttribute("min", today);



checkInDate.addEventListener("change",  () =>{
  if (checkInDate.value) {
    let minDate = new Date(checkInDate.value);
    minDate.setDate(minDate.getDate() + 1);
    let minStr = minDate.toISOString().split("T")[0];
    checkOutDate.setAttribute("min", minStr);

    if (checkOutDate.value && checkOutDate.value < minStr) {
      checkOutDate.value = "";
    }
  } 
  else {
    checkOutDate.removeAttribute("min");
  }
});



checkOutDate.addEventListener("change",  () =>{
  if (checkInDate.value && checkOutDate.value <= checkInDate.value) {
    alert("Check-out date must be after check-in date.");
    checkOutDate.value = "";
  }
});



priceRange.addEventListener("input", function () {
  priceValue.innerHTML = `€0 - €${priceRange.value}`;
});


function randerHtml(rooms) {
  main.innerHTML = "";
  for (let el of rooms) {
    main.innerHTML += `
      <div class="card">
        <img src="${el.images[0].source}" class="card-img-top" alt="${el.name}">
        <div class="card-bodything">
          <div class="card-body">
            <h5 class="card-title">${el.name}</h5>
            <h5 class="card-title">€${el.pricePerNight}</h5>
          </div>
          <button class="btn-booked" data-id="${el.id}">Book Now</button>
        </div>
      </div>`;
  }



  let bookButtons = document.querySelectorAll(".btn-booked");
  bookButtons.forEach(btn => {
    btn.addEventListener("click", ()=> {
      let roomId = btn.getAttribute("data-id");
      window.location.href = `../booked/booked.html?roomId=${roomId}`;
    });
  });
}

function btnTypeFilterFunction(arr){
  arr.forEach(el => {
    btnTypeFilter.innerHTML +=` <button class="btnTypeFilter" data-id="${el.id}">${el.name}</button>`;
  });
}

function fetchFilteredRooms() {
  let token = localStorage.getItem("token");
  


  if (token) headers.Authorization = "Bearer " + token;

  fetch("https://hotelbooking.stepprojects.ge/api/Rooms/GetFiltered", {
    method: "POST",
    headers: {
       "Content-Type": "application/json"
       },
    body: JSON.stringify({
      roomTypeId: GetRoomTypes.value !== "-1" ? Number(GetRoomTypes.value) : null,
      priceFrom: 0,
      priceTo: Number(priceRange.value),
      maximumGuests: Number(guestCount.value),
      checkIn: checkInDate.value || null,
      checkOut: checkOutDate.value || null
    })
  })
  .then(resp => resp.json())
  .then(data => { 
     randerHtml(data)
     btnTypeFilterFunction(data);
  })
  .catch(er => console.log(er));
}

function fillRoomTypeOptions(roomTypes) {
  GetRoomTypes.innerHTML = '<option value="-1">All Room Types</option>';
  roomTypes.forEach(el => {
    GetRoomTypes.innerHTML += `<option value="${el.id}">${el.name}</option>`;
  });
}


rest.addEventListener("click",  () => {
  priceRange.value = 1000;
  priceValue.textContent = "€0 - €1000";
  checkInDate.value = "";
  checkOutDate.value = "";
  guestCount.value = "1";
  GetRoomTypes.value = "-1";
  fetchAllRooms();
});


filterBtn.addEventListener("click", fetchFilteredRooms);
fetch('https://hotelbooking.stepprojects.ge/api/Rooms/GetRoomTypes')
.then(resp => resp.json())
.then( data => {
  fillRoomTypeOptions(data)
  console.log(data);  
})
.catch(er => console.log(er));



function fetchAllRooms() {
  fetch("https://hotelbooking.stepprojects.ge/api/Rooms/GetAll")
  .then(resp => resp.json())
  .then(data => {
    console.log(data)
    randerHtml(data);
  })
  .catch(er => console.log(er));

}

fetchAllRooms();

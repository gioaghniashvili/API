let roomId = new URLSearchParams(window.location.search).get("roomId");

let checkIn = document.querySelector("#checkIn");
let checkOut = document.querySelector("#checkOut");
let custName = document.querySelector("#custName");
let custPhone = document.querySelector("#custPhone");
let btnBooked = document.querySelector(".btn-booked");
let carouselInner = document.getElementById("carouselInner");
let detailsTableBody = document.getElementById("detailsTableBody");
let otherRoomList = document.getElementById("otherRoomList");
let LogOut = document.querySelector(".LogOut");

let isAuth = localStorage.getItem("token");
if (!isAuth) {
  LogOut.style.display = "none";
}
LogOut.addEventListener("click", () => {
  localStorage.removeItem("token");
  window.location.href = "../login/login.html";
});


let today = new Date().toISOString().split("T")[0];
checkIn.setAttribute("min", today);



checkIn.addEventListener("change", function () {
  if (checkIn.value) {
    let minDate = new Date(checkIn.value);
    minDate.setDate(minDate.getDate() + 1);
    let minStr = minDate.toISOString().split("T")[0];
    checkOut.setAttribute("min", minStr);

    if (checkOut.value && checkOut.value < minStr) {
      checkOut.value = "";
    }
  } 
  else {
    checkOut.removeAttribute("min");
  }
});



checkOut.addEventListener("change", function () {
  if (checkIn.value && checkOut.value <= checkIn.value) {
    alert("Check-out date must be after check-in date.");
    checkOut.value = "";
  }
});


function createCarousel(images) {
  carouselInner.innerHTML = "";
  images.forEach((img, index) => {
    let div = document.createElement("div");
    div.className = "carousel-item" + (index === 0 ? " active" : "");
    div.innerHTML = `<img src="${img.source}" class="d-block w-100" alt="Room Image">`;
    carouselInner.appendChild(div);
  });
}

function fillDetailsTable(room) {
  detailsTableBody.innerHTML = `
    <tr><td><strong>Name:</strong></td><td>${room.name}</td></tr>
    <tr><td><strong>Price per night:</strong></td><td>€${room.pricePerNight}</td></tr>
    <tr><td><strong>Max Guests:</strong></td><td>${room.maximumGuests}</td></tr>
  `;
}

function renderOtherRooms(rooms) {
  otherRoomList.innerHTML = "";
  for (let i = 0; i < 3; i++) {
    let div = document.createElement("div");
    div.innerHTML += `
      <div class="card">
        <img src="${rooms[i].images[0].source}" class="card-img-top" alt="${rooms[i].name}">
        <div class="card-bodything">
          <div class="card-body">
            <h5 class="card-title">${rooms[i].name}</h5>
            <h5 class="card-title">€${rooms[i].pricePerNight}</h5>
          </div>
          <button class="btn-booked" data-id="${rooms[i].id}">Book Now</button>
        </div>
      </div>`;
    otherRoomList.appendChild(div);
  }
}

function fetchRoomDetails() {
  fetch("https://hotelbooking.stepprojects.ge/api/Rooms/GetAll")
    .then(res => res.json())
    .then(rooms => {
      let room = rooms.find(r => r.id == roomId)
      if (!room) {
        alert("Room not found")
        return
      }

      createCarousel(room.images)
      fillDetailsTable(room)
      renderOtherRooms(rooms)

      btnBooked.dataset.price = room.pricePerNight
    })
    .catch(er => console.log(er));
    
}

let bookedRooms


if (localStorage.getItem("bookedRoom") ==null && localStorage.getItem("bookedRoom") ==undefined) {
  bookedRooms =[]
}
else{
  bookedRooms = Array(localStorage.getItem('bookedRoom'))
}
document.addEventListener('DOMContentLoaded', () => {
  let burger = document.querySelector('.burgers');
  let nav2 = document.querySelector('.nav2');

  burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    nav2.classList.toggle('show');
  });
});
btnBooked.addEventListener("click", (e) => {
  e.preventDefault();

  let token = localStorage.getItem("token")

  if (!token) {
    localStorage.setItem("redirectAfterLogin", window.location.href)
    window.location.href = "../login/login.html"
    return
  }

  fetch("https://hotelbooking.stepprojects.ge/api/Booking", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      roomID: Number(roomId),
      checkInDate: checkIn.value,
      checkOutDate: checkOut.value,
      totalPrice: Number(btnBooked.dataset.price || 0),
      isConfirmed: true,
      customerName: custName.value,
      customerId: "string",
      customerPhone: custPhone.value,
    }),
  })
    .then((resp) => resp.text())
    .then((data) => {
      console.log(data);
      let id = data.split(" ")[5];
      bookedRooms.push(id);
      localStorage.setItem("bookedRoom", bookedRooms);
      window.location.href = "../booking/booking.html";
    })
    .catch(er => console.log(er));
  })


fetchRoomDetails();


let main = document.querySelector(".rooms-container");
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

if (isAuth) {
    logOutBtn.style.display = "inline-block";
    registerLink.style.display = "none";
}
else {
    logOutBtn.style.display = "none";
    registerLink.style.display = "inline-block";
}

logOutBtn.addEventListener("click",  () => {
    localStorage.removeItem("token");
    window.location.reload(); 
});

let today = new Date().toISOString().split("T")[0];
checkInDate.setAttribute("min", today);

checkInDate.addEventListener("change",  () => {
  if (checkInDate.value) {
    let minDate = new Date(checkInDate.value);
    minDate.setDate(minDate.getDate() + 1);
    let minStr = minDate.toISOString().split("T")[0];
    checkOutDate.setAttribute("min", minStr);

    if (checkOutDate.value && checkOutDate.value < minStr) {
      checkOutDate.value = "";
    }
  } else {
    checkOutDate.removeAttribute("min");
  }
});

checkOutDate.addEventListener("change",  () => {
  if (checkInDate.value && checkOutDate.value <= checkInDate.value) {
    alert("Check-out date must be after check-in date.");
    checkOutDate.value = "";
  }
});

priceRange.addEventListener("input",  () => {
  priceValue.innerHTML = `€0 - €${priceRange.value}`;
});

let hotelId = localStorage.getItem("selectedHotelId");

if (!hotelId) {
  alert("No hotel selected.");
  window.location.href = "../hotels/hotels.html";
}

let allRooms = [];

function renderHtml(rooms) {
  main.innerHTML = "";
  rooms.forEach(el => {
    main.innerHTML += `
      <div class="card">
        <img src="${el.images[0]?.source}" class="card-img-top" alt="${el.name}">
        <div class="card-bodything">
          <div class="card-body">
            <h5 class="card-title">${el.name}</h5>
            <h5 class="card-title">€${el.pricePerNight}</h5>
          </div>
          <button class="btn-booked" data-id="${el.id}">Book Now</button>
        </div>
      </div>`;
  });

  let bookButtons = document.querySelectorAll(".btn-booked");
  bookButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      let roomId = btn.getAttribute("data-id");
      window.location.href = `../booked/booked.html?roomId=${roomId}`;
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  let burger = document.querySelector('.burgers');
  let nav2 = document.querySelector('.nav2');

  burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    nav2.classList.toggle('show');
  });
});

  document.querySelectorAll(".btnTypeFilter").forEach(btn => {
    btn.addEventListener("click", () => {
      let typeId = btn.getAttribute("data-id");
      let filtered = typeId === "-1" ? allRooms : allRooms.filter(room => room.roomType.id == typeId);
      renderHtml(filtered);
    });
  });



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
  renderHtml(allRooms);
});

filterBtn.addEventListener("click", ()=>{
    filterBtn.addEventListener("click", () => {
  let token = localStorage.getItem("token");
  let filters = {
    roomTypeId: GetRoomTypes.value !== "-1" ? Number(GetRoomTypes.value) : null,
    priceFrom: 0,
    priceTo: Number(priceRange.value),
    maximumGuests: Number(guestCount.value),
    checkIn: checkInDate.value || null,
    checkOut: checkOutDate.value || null
  };

  let headers = { "Content-Type": "application/json" };
  if (token) headers.Authorization = "Bearer " + token;

  let filtered = allRooms.filter(room => {
    let matchPrice = room.pricePerNight <= filters.priceTo;
    let matchGuests = room.maximumGuests >= filters.maximumGuests;
    let matchType = !filters.roomTypeId || room.roomType.id === filters.roomTypeId;
    if (matchPrice && matchGuests && matchType) {
      return true;
    } else {
      return false;
    }
  });

  renderHtml(filtered);
});
});

fetch("https://hotelbooking.stepprojects.ge/api/Rooms/GetRoomTypes")
  .then(resp => resp.json())
  .then(data => {
    fillRoomTypeOptions(data);
  })
  .catch(er => console.log(er));
fetch(`https://hotelbooking.stepprojects.ge/api/Hotels/GetHotel/${hotelId}`)
  .then(resp => resp.json())
  .then(data => {
    allRooms = data.rooms;
    renderHtml(allRooms);
  })
  .catch(er => console.log(er));

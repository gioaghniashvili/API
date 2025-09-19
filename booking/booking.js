let bookingBody = document.querySelector("#bookingBody");
let bookedArr = localStorage.getItem('bookedRoom')?.split(',') || [];

let logOutBtn = document.querySelector(".LogOut");
let registerLink = document.querySelector(".register-link");
let isAuth = localStorage.getItem("token");

if (isAuth) {
    logOutBtn.style.display = "inline-block";
    registerLink.style.display = "none";
} else {
    logOutBtn.style.display = "none";
    registerLink.style.display = "inline-block";
}

logOutBtn.addEventListener("click", () => {
  // Hide button & show register link immediately
  logOutBtn.style.display = "none";
  registerLink.style.display = "inline-block";

  // Clear token and refresh page to update other UI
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

function randertable(arr){
  for(let el of arr){
    bookingBody.innerHTML += `
    <tr>
        <td data-label="Room">${el.roomID}</td>
        <td data-label="Customer">${el.customerName}</td>
        <td data-label="Check in">${el.checkInDate.split('T')[0]}</td>
        <td data-label="Check out">${el.checkOutDate.split('T')[0]}</td>
        <td data-label="Total Price">${el.totalPrice}€</td>
        <td data-label="Actions"><button class="delete" onclick="deletefunc(${el.id})">Delete</button></td>
    </tr>
    `;
  }
}

fetch('https://hotelbooking.stepprojects.ge/api/Booking')
.then(resp => resp.json())
.then(data => {
  bookedArr.forEach(element => {
    const filtered = data.filter(el => el.id == element);
    randertable(filtered);
  });
})
.catch(er => console.log(er));






function deletefunc(id) {
  fetch(`https://hotelbooking.stepprojects.ge/api/Booking/${id}`, {
    method: "DELETE",
    headers: { "Content-Type": "application/json" }
  })
  .then(() => {
    let bookedArr = localStorage.getItem("bookedRoom")?.split(',').filter(id => id.trim() !== '') || [];
    bookedArr = bookedArr.filter(bookedId => bookedId != id);
    localStorage.setItem("bookedRoom", bookedArr.join(','));
    window.location.reload();
  })
  .catch(er => console.log(er));
}

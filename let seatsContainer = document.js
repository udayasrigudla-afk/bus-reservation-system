let seatsContainer = document.querySelector(".seats");
let result = document.getElementById("result");

let totalSeats = 20;

// create seats dynamically
for (let i = 1; i <= totalSeats; i++) {
  let seat = document.createElement("div");
  seat.classList.add("seat");
  seat.innerText = i;

  seat.addEventListener("click", function () {
    seat.classList.toggle("booked");
  });

  seatsContainer.appendChild(seat);
}

// confirm booking
function confirmBooking() {
  let bookedSeats = document.querySelectorAll(".seat.booked");

  let seats = [];

  bookedSeats.forEach(seat => {
    seats.push(seat.innerText);
  });

  if (seats.length === 0) {
    result.innerText = "Please select seats first!";
  } else {
    result.innerText = "Booked Seats: " + seats.join(", ");
  }
}
function calculate() {
  const rate = Number(document.getElementById("rate").value);
  const miles = Number(document.getElementById("miles").value);
  const result = document.getElementById("result");

  if (rate <= 0 || miles <= 0) {
    result.textContent = "Please enter a valid load pay and mileage.";
    return;
  }

  const ratePerMile = rate / miles;

  result.textContent = `Rate per mile: $${ratePerMile.toFixed(2)}`;
}

function joinWaitlist(event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const message = document.getElementById("message");

  message.textContent = `Thanks, ${name}! You have joined the FleetBrain waitlist.`;

  document.querySelector("form").reset();
}
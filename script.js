function nextStep(step) {
  document.querySelectorAll(".step").forEach(s => s.classList.remove("active"));
  document.getElementById("step" + step).classList.add("active");

  document.querySelectorAll(".steps span").forEach(s => s.classList.remove("active"));
  document.querySelectorAll(".steps span")[step - 1].classList.add("active");
}

// CALCULATOR
function calculateLoan() {
  let amount = document.getElementById("amount").value;
  let period = document.getElementById("period").value;

  if (!amount || !period) return;

  let interestRate = period == 3 ? 0.06 : 0.08;

  let interest = amount * interestRate;
  let akiba = amount * 0.125;
  let total = parseInt(amount) + interest;

  document.getElementById("interest").innerText = interest.toLocaleString();
  document.getElementById("akiba").innerText = akiba.toLocaleString();
  document.getElementById("total").innerText = total.toLocaleString();
}

// WHATSAPP SEND
function sendToWhatsApp() {
  let number = "254107787848";

  let message = "MAOMBI YA MKOPO PESA-X%0AImetumwa kutoka kwenye mfumo";

  let url = `https://wa.me/${number}?text=${message}`;

  document.getElementById("msg").innerHTML =
    "Imetumwa kikamilifu! Tafadhali subiri tunaposhughulikia mkopo wako.";

  window.open(url, "_blank");
}
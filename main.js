const hm = document.getElementById("hm");
const rate = document.getElementById("rate");

hm.addEventListener("input", (e) => {
  let value = e.target.value.replace(/\D/g, "");
  if (value.length > 2) {
    e.target.value = value.slice(0, 2) + ":" + value.slice(2, 4);
  } else if (value.length === 2) {
    if (e.inputType && e.inputType.includes("delete")) {
      e.target.value = value;
    } else {
      e.target.value = value + ":";
    }
  } else {
    e.target.value = value;
  }
});

const calculate = document.getElementById("calculate");
const result = document.getElementById("result");
calculate.addEventListener("click", () => {
  const hmValue = hm.value;
  const rateValue = rate.value;
  if (!hmValue || !rateValue) return;
  const [hours, minutes] = hmValue.split(":").map(Number);
  const totalHours = hours + (minutes || 0) / 60;
  const hoursToDecimal = totalHours.toFixed(2);
  const Bill = totalHours * rateValue;
  const BillResult = Bill.toFixed(2);

  // Using innerHTML to allow for color-coded spans
  const BillResultText = `Hours to Decimal: <span class="decimal-val">${hoursToDecimal}</span><br>Bill: <span class="bill-val">$${BillResult}</span>`;

  result.innerHTML = BillResultText;
});
const clear = document.getElementById("clear");
clear.addEventListener("click", () => {
  result.innerHTML = "";
  hm.value = "";
  rate.value = "";
});

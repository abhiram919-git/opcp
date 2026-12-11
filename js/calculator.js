// Import cost estimate: converted price + shipping + customs + other charges.
// Needs data/rates.js to be loaded first.
function inr(n) { return "₹" + Math.round(n).toLocaleString("en-IN"); }

function estimate(price, currency, shipPct, dutyPct, other) {
  var value = price * RATES[currency];
  var shipping = value * shipPct / 100;
  var customs = (value + shipping) * dutyPct / 100;
  return { value: value, shipping: shipping, customs: customs, other: other,
           total: value + shipping + customs + other };
}

// Fill the "Est. India cost" column of the comparison table
function fillTable() {
  var ship = Number(document.getElementById("shipPct").value);
  var duty = Number(document.getElementById("dutyPct").value);
  document.querySelectorAll("tr[data-price]").forEach(function (row) {
    var cost = row.dataset.import === "no"
      ? Number(row.dataset.price)
      : estimate(Number(row.dataset.price), row.dataset.currency, ship, duty, 0).total;
    row.querySelector(".est").textContent = inr(cost);
  });
}

// Calculator box
function calculate() {
  var r = estimate(
    Number(document.getElementById("price").value) || 0,
    document.getElementById("currency").value,
    Number(document.getElementById("shipPct").value) || 0,
    Number(document.getElementById("dutyPct").value) || 0,
    Number(document.getElementById("other").value) || 0
  );
  document.getElementById("outValue").textContent = inr(r.value);
  document.getElementById("outShip").textContent = inr(r.shipping);
  document.getElementById("outCustoms").textContent = inr(r.customs);
  document.getElementById("outOther").textContent = inr(r.other);
  document.getElementById("outTotal").textContent = inr(r.total);
  fillTable();
}

document.getElementById("calcForm").addEventListener("input", calculate);
calculate();

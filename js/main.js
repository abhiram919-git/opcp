// 1) Form validation for login and signup (Bootstrap classes)
document.querySelectorAll(".needs-validation").forEach(function (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var pw = form.querySelector("#password");
    var cpw = form.querySelector("#confirm");
    if (pw && cpw) {
      cpw.setCustomValidity(pw.value === cpw.value ? "" : "Passwords do not match");
    }
    if (form.checkValidity()) {
      var ok = document.getElementById("formSuccess");
      if (ok) ok.classList.remove("d-none");
    }
    form.classList.add("was-validated");
  });
});

// Show / hide password
var showPass = document.getElementById("showPass");
if (showPass) {
  showPass.addEventListener("change", function () {
    document.querySelectorAll("input[data-pass]").forEach(function (box) {
      box.type = showPass.checked ? "text" : "password";
    });
  });
}

// 2) Results page: filter product cards using ?q=... from the search box
var params = new URLSearchParams(window.location.search);
var query = (params.get("q") || "").toLowerCase();
var items = document.querySelectorAll(".product-item");
if (items.length) {
  var shown = 0;
  items.forEach(function (item) {
    var text = (item.dataset.name + " " + item.dataset.category).toLowerCase();
    var match = text.includes(query);
    item.classList.toggle("d-none", !match);
    if (match) shown++;
  });
  document.getElementById("resultCount").textContent =
    shown + " product(s) found" + (query ? ' for "' + params.get("q") + '"' : "");
  document.getElementById("noResults").classList.toggle("d-none", shown > 0);
}

// 3) Compare page: show product name from ?p=...
var title = document.getElementById("productName");
if (title && params.get("p")) title.textContent = params.get("p");

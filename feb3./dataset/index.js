document.querySelector("button").forEach((btn) => {
  btn.addEventListener("click", klik);
});

function klik(evt) {
  console.log("EVT:", evt.target.dataset.filter);
}

function visHvilketFilterDerErValgt(filter) {
  document.querySelector("h2").textContent = filter;
}

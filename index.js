function toggleDropdown() {
  const list = document.getElementById("optionList");
  list.style.display =
    list.style.display === "block" ? "none" : "block";
}
function selectOption(el) {
  document.querySelector(".selected").textContent = el.textContent;
  document.getElementById("optionList").style.display = "none";
}

document.addEventListener("click", (e) => {
  if (!e.target.closest(".custom-select")) {
    document.getElementById("optionList").style.display = "none";
  }
});
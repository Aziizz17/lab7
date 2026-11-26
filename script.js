const colorForm = document.getElementById("colorForm");
const colorInput = document.getElementById("colorInput");
const heading = document.getElementById("heading");

colorForm.addEventListener("submit", function (event) {
 event.preventDefault();

  const chosenColor = colorInput.value.trim();

    if (chosenColor !== "") {
    heading.style.color = chosenColor;
  }
});
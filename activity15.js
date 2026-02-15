var myForm = document.getElementById("myForm");
var myInput = document.getElementById("myInput");
var myList = document.getElementById("myList");

myForm.addEventListener("submit", function (event) {
    event.preventDefault();
    createItem(myInput.value);
    myInput.value = "";
});

function createItem(inputItems) {
    var items = `<li>${inputItems}</li>`;
    myList.insertAdjacentHTML("beforeend", items);
}
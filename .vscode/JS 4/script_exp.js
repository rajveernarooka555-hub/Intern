//Example 1
let btn = window.document.querySelector("#changetextbutton")

console.log(btn);
btn.addEventListener("click", () => {
    console.log("clicked");
    let para = document.getElementById("myParagraph");
    para.innerText = "The paragraph has been changed";
});

//Example 2
document.getElementById("firstcityhighlighter").addEventListener("click", function () {
    let citieslist = document.getElementById("citieslist");
    citieslist.firstElementChild.classList.add("highlight");
});

//Example 3
document.getElementById("changeOrder").addEventListener("click", function () {
    let coffee = document.getElementById("coffeetype");
    coffee.textContent = "Espresso";
    coffee.style.color = "white";
    coffee.style.backgroundColor = "brown";
    coffee.style.fontFamily = "cursive";
});

//Example 4
document.getElementById("addnewitem").addEventListener("click", function () {
    let newList = document.createElement("li");
    let text = prompt("Enter new item");
    newList.innerText = text;
    let unordered = document.getElementById("shoppinglist");
    unordered.appendChild(newList);
    console.log(newList);
});

//Example 5
document.getElementById("removelasttask").addEventListener("click", function () {
    let lasttask = document.getElementById("tasklist");
    lasttask.lastElementChild.remove();
});

//Example 6
document.getElementById("clickmebutton").addEventListener("dblclick", function () { alert("Welcome") });

//Example 7.
document.getElementById("chocolatelist").addEventListener("click", (event) => {
    alert(`You have clicked on ${event.target.innerText}`)
    console.log(event);

});

//Example 8.
document.getElementById("feedbackForm").addEventListener("submit", function (e) {
    e.preventDefault();
    let text = document.getElementById("feedbackInput").value;
    document.getElementById("feedbackDisplay").textContent = text;
});

//Example 9.
document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("domstatus").textContent = "DOM fully loaded";
});

//Example 10
document.getElementById("togglehighlight").addEventListener("click", function () {
    let para = document.getElementById("descriptiontext");
    para.classList.toggle("highlight");
});
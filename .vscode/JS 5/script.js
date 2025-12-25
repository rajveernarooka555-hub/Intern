let container = document.querySelector(".container");
let btn = document.querySelector(".mybutton");

function renderHtml(data) {
    let html = `<div class="card" style="width: 18rem;">
  <img src=${data.flags.svg} class="card-img-top" alt=${data.flags.alt} />
  <div class="card-body">
    <h5 class="card-title">${data.name.common}</h5>
    <p class="card-text"> Capital: ${data.capital}</p>
    <a href={https://en.wikipedia.org/wiki/${data.name.common}" class="btn btn-primary">Go ${data.name.common}</a>
  </div>
</div>`;
    container.insertAdjacentHTML("beforeend", html);
}
function countryData(country) {
    console.log(fetch(`https://restcountries.com/v3.1/name/${country}`));
    fetch(`https://restcountries.com/v3.1/name/${country}`)
        .then((res) => {
            console.log(res);
            return res.json();
        })
        .then((data) => {
            console.log(data);
            renderHtml(data[0]);
            const neighbour = data[0].borders?.[0];
            return fetch(`https://restcountries.com/v3.1/alpha/${neighbour}`)
                .then((res) => res.json())
                .then((data) => renderHtml(data[0]));
        })
        .catch((err) => console.error(err));
}
//fetch.then().catch()
//function countryData(Country) {..}
//Async Await
const getCountry = async function (country) {
    try {
        const res = await fetch(`https://restcountries.com/v3.1/name/${country}`);
        const data = await res.json();
        console.log(data);
        renderHtml(data[0]);
        //for neighbours
        const neighbour = data[0].borders?.[0];
        const res1 = await fetch(`https://restcountries.com/v3.1/alpha/${neighbour}`);
        const [neighbourData] = await res.json();
        renderHtml(neighbourData);
    } catch (err) {
        console.error(err);
    }
};

btn.addEventListener("click", function () {
    let country = prompt("Enter any country name");
    countryData(country);
});
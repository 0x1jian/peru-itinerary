const itineraries1 = document.querySelector("#it1"); 
const itineraries2 = document.querySelector("#it2"); 
const itineraries3= document.querySelector("#it3"); 
const places = document.querySelectorAll("h2");
const image1 = document.querySelector(".layer1");
const image2 = document.querySelector(".layer2");
const image3 = document.querySelector(".layer3");


const placeList = ["Lima","Machu Picchu","Cusco City"];

const day1 = ["Morning: Arrive in Lima, head to Miraflores (Malecón cliffs, Parque del Amor).", 
    "Afternoon: Explore the historic center (Plaza Mayor, San Francisco Monastery).", 
    "Evening: Dinner in Barranco, famous for ceviche and nightlife."];

const day2 = ["Morning: Guided tour of Machu Picchu.", 
    "Afternoon: Hike to Huayna Picchu",
    "Evening: Go to Cusco."];

const day3 = ["Morning: Visit Sacsayhuamán, Qorikancha (Temple of the Sun), Cusco Cathedral.",
    "Afternoon: San Blas neighborhood (artisan shops, cafés).",
    "Evening: Flight out of Cusco."];

const dimg1 = ["d1m","d1a"];
const dimg2 = ["d2m","d2a","d2e"];
const dimg3 = ["d3m","d3a"];


day1.forEach(itinerary => {
    itineraries1.innerHTML += `<li>${itinerary} 
    </li>\n`;
});

day2.forEach(itinerary => {
    itineraries2.innerHTML += `<li>${itinerary} 
    </li>\n`;
});

day3.forEach(itinerary => {
    itineraries3.innerHTML += `<li>${itinerary} 
    </li>\n`;
});

for (let i = 0; i < places.length; i++) {
    places[i].innerText = placeList[i];
}

dimg1.forEach(imag => {
    image1.innerHTML += `<img src="images/${imag}.jpg" alt="">\n`;
});

dimg2.forEach(imag => {
    image2.innerHTML += `<img src="images/${imag}.jpg" alt="">\n`;
});

dimg3.forEach(imag => {
    image3.innerHTML += `<img src="images/${imag}.jpg" alt="">\n`;
});


const items = document.querySelectorAll("li");
items.forEach((item) => {
    item.addEventListener("click", (e) => {
        e.target.style.textDecoration = "line-through";
    })

});



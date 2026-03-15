const wrap = document.getElementById("wrap");
const wrap1 = document.getElementById("wrap1");
let allImages = wrap.getElementsByTagName("img");
// console.log(allImages);

function myFunction() {
  document.getElementById("icon").className = "mystyle";
}

// let elem = document.querySelector("#wrap img");
// elem.style.cssText = `border: solid black`;

let elems = document.querySelectorAll("#wrap img");
for (let i = 0; i < elems.length; i++) {
  elems[i].style.cssText = `border: solid black`;
}

let gallery = document.createElement("div");
gallery.style = `width: 640px; height: 360px; border: solid black 4px; border-radius: 10%;`
wrap1.appendChild(gallery);

gallery.innerHTML = "";

for (let i = 0; i < allImages.length; i++) {
  // document.writeln(`<hr>`);

  // document.writeln(`<img src=${allImages[i].getAttribute("src")} width=640px></img>`);

  // document.writeln(`<h2>${allImages[i].getAttribute("data-make")}</h2>`);

  // document.writeln(`<h2>${allImages[i].alt}</h2>`);

  // document.writeln(`<h2>${allImages[i].dataset.make}</h2>`);
  // document.writeln(`<h3>${allImages[i].dataset.color}</h3>`);

  gallery.innerHTML = (`<img src=${allImages[i].getAttribute("src")} width=320px></img>`);
  gallery.innerHTML += (`<h2>${allImages[i].dataset.make}</h2>`);
  gallery.innerHTML += (`<h3>${allImages[i].dataset.color}</h3>`);
}


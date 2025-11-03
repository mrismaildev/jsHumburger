// const plus = document.querySelector('.plus');
// const minus = document.querySelector('.minus');
// const quantity = document.querySelector('.quantity');
// const total = document.querySelector('.total');
// const subtotal = document.querySelector('.subtotal');

// const { createElement } = require('react');

// const basePrice = parseFloat(total.textContent.replace('$', ''));
// let count = parseInt(quantity.textContent);

// function updatePrice() {
//   const allTotal = basePrice * count;
//   total.textContent = `$${allTotal}`;
//   updateSubTotal(total.textContent);
// }

// function updateSubTotal(stotal) {
//   subtotal.textContent = stotal;
// }

// plus.addEventListener('click', () => {
//   count++;
//   quantity.textContent = count;
//   updatePrice();
// });

// minus.addEventListener('click', () => {
//   if (count > 1) {
//     count--;
//     quantity.textContent = count;
//     updatePrice();
//   }
// });
// let ismail = [1,2,4,5,6,7]
// let smail2 = []

// ismail.forEach((myfun) => {
//   smail2.push(myfun*2)
// })
// console.log(smail2)

// let haba = [5, 3, 4, 5, 6, 7]

// let haba2 = haba.map((mufunn) => {
//   return mufunn
// })
//

// ----------------
// js filter

// let haba = [1, 2, 3, 4, 5, 6, 7];

// let habu = haba.filter(mufun => {
//   return mufun > 4;
// });
// console.log(habu);

// -----------------------
// function clickMe() {
//   document.getElementById('time').textContent = Date();
// }
// let pNote = document.querySelector('.pNote');

// console.log(pNote.parentNode);

// let parenDiv = document.querySelector('.parentDiv');

// console.log(parenDiv.children);

// const hambarger = document.getElementById("hambarger");
// const navLinks = document.getElementById("navLinks");

// hambarger.addEventListener('click', () => {
//   hambarger.classList.toggle('active');
//   navLinks.classList.toggle('active');
// });

// let current = document.querySelector('.current');

// console.log(current.previousElementSibling);

// let div = document.createElement('div');
// let ul = document.createElement('ul');
// let text = document.createTextNode('This is text under the div')
// div.appendChild(text)
// let h1 = document.createElement('h1');
// h1.textContent = 'Hello Ismail welcome to js';
// div.appendChild(h1);
// ul.innerHTML = `
//                 <li>Home </li>
//                 <li>About </li>
//                 <li>Contact </li>
//                 <li>Login </li>
//               `;
// ul.id = 'ismailID';
// div.classList = 'Sujon';
// document.body.appendChild(div);
// document.body.appendChild(ul);

// let ul = document.createElement('ul');
// let menuItem = ['Home', 'About', 'Service', 'Contact'];
// menuItem.forEach(item => {
//   let li = document.createElement('li');
//   li.textContent = item;
//   ul.appendChild(li);
// });
ul.id = 'ismail';
document.body.appendChild(ul);

let ul = document.createElement('ul')
let menuItem = ['Home', 'About', 'Contact', 'Service']
menuItem.forEach((item) => {
  let li = document.createElement('li')
  li.textContent =item
  ul.appendChild(li)
})
ul.id = 'ulId'
document.body.appendChild(ul)

// let ul = document.createElement('ul');
// ul.id = 'ulId';
// const menuItems = ['Home', 'About', 'Contact'];
// menuItems.forEach(item => {
//   let li = document.createElement('li');
//   li.textContent = item;
//   ul.appendChild(li);
// });
// document.body.appendChild(ul);

// let div = document.createElement('div');

// div.id = 'menu';
// let p = document.createElement('p');

// p.innerHTML = 'p tag';

// div.appendChild(p);

// document.body.appendChild(div);

// let menu = document.getElementById('main');
// function creatMenu(name) {
//   let li = document.createElement('li');
//   li.textContent = name;
//   return li;
// }
// menu.appendChild(creatMenu('Ismail'));
// menu.appendChild(creatMenu('Ahmed'));
// menu.appendChild(creatMenu('Akasah'));

// let node = document.getElementById('none');

// console.log(node.innerText);

// console.log(parseInt('15')+5)

const openBtn = document.getElementById('openPopup');
const overlay = document.getElementById('popupOverlay');
const popup = document.getElementById('popupContainer');

const step1 = document.getElementById('step1');
const step2 = document.getElementById('step2');
const step3 = document.getElementById('step3');

const closeBtn = document.getElementById('closePopup');
const toStep2 = document.getElementById('toStep2');
const toStep3 = document.getElementById('toStep3');
const back1 = document.getElementById('backToStep1');
const back2 = document.getElementById('backToStep2');
const carList = document.getElementById('carList');
const carPreview = document.getElementById('carPreview');

// car data by brand
const carsByBrand = {
  tesla: [
    { name: 'Model S', img: 'imges/yellow.jpg' },
    { name: 'Model X', img: 'imges/yellow.jpg' },
  ],
  bmw: [
    { name: 'BMW i8', img: 'imges/yellow.jpg' },
    { name: 'BMW M5', img: 'imges/yellow.jpg' },
  ],
  mercedes: [
    { name: 'C-Class', img: 'imges/yellow.jpg' },
    { name: 'S-Class', img: 'imges/yellow.jpg' },
  ],
};

let selectedBrand = null;
let selectedCar = null;

// Open popup
openBtn.addEventListener('click', () => {
  overlay.classList.add('active');
  popup.classList.add('active');
  step1.classList.add('active');
  document.body.style.overflow = 'hidden';
});

// Close popup
closeBtn.addEventListener('click', closePopup);
overlay.addEventListener('click', closePopup);
function closePopup() {
  overlay.classList.remove('active');
  popup.classList.remove('active');
  document.body.style.overflow = 'auto';
  [step1, step2, step3].forEach(s => s.classList.remove('active'));
}

// Select brand
function selectBrand(el) {
  document
    .querySelectorAll('#step1 .model-card')
    .forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  selectedBrand = el.dataset.brand;
}

// Go to Step 2
toStep2.addEventListener('click', () => {
  if (!selectedBrand) return alert('Please select a brand first!');

  // Load cars
  carList.innerHTML = carsByBrand[selectedBrand]
    .map(
      car =>
        `<div class="model-card" data-img="${car.img}" onclick="selectCar(this)">
        <img src="${car.img}" alt="${car.name}">
        <p>${car.name}</p>
     </div>`
    )
    .join('');

  step1.classList.remove('active');
  step2.classList.add('active');
});

// Select car
function selectCar(el) {
  document
    .querySelectorAll('#step2 .model-card')
    .forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  selectedCar = el.dataset.img;
}

// Go to Step 3
toStep3.addEventListener('click', () => {
  if (!selectedCar) return alert('Please select a car!');

  step2.classList.remove('active');
  step3.classList.add('active');
  carPreview.innerHTML = `<img src="${selectedCar}" alt="Selected Car">`;
});

// Go back buttons
back1.addEventListener('click', () => {
  step2.classList.remove('active');
  step1.classList.add('active');
});
back2.addEventListener('click', () => {
  step3.classList.remove('active');
  step2.classList.add('active');
});

// Finish
document.getElementById('finishBtn').addEventListener('click', () => {
  alert('🎉 Your selection is complete!');
  closePopup();
});


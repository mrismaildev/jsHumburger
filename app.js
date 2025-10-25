// const plus = document.querySelector('.plus');
// const minus = document.querySelector('.minus');
// const quantity = document.querySelector('.quantity');
// const total = document.querySelector('.total');
// const subtotal = document.querySelector('.subtotal');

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
// ul.id = 'ismail';
// document.body.appendChild(ul);

let ul = document.createElement('ul')
let menuItem = ['Home', 'About', 'Contact', 'Service']
menuItem.forEach((item) => {
  let li = document.createElement('li')
  li.textContent =item
  ul.appendChild(li)
})
ul.id = 'ulId'
document.body.appendChild(ul)
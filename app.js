const cantidad = document.querySelector("#cantidad")
const btnMas = document.querySelector("#btn-mas")
const btnMenos = document.querySelector("#btn-menos")
const total = document.querySelector("#total")

let dineroTotal = 0;
let cantProduct = 0 ;
cantidad.textContent=cantProduct
total.textContent=0
btnMas.addEventListener('click', () => {
    cantProduct +=1
    cantidad.textContent = cantProduct 
    total.textContent = cantProduct * 40000
});
btnMenos.addEventListener('click', () => {
    cantProduct -=1
    cantidad.textContent = cantProduct  
    total.textContent = cantProduct * 40000
});
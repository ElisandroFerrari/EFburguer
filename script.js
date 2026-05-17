const list = document.querySelector('ul')
const buttonShowAll = document.querySelector('.show-all')
const buttonMapAll = document.querySelector('.map-all')
const sumAll = document.querySelector('.sum-all')
const filterAll = document.querySelector('.filter-all')

function formatcurrency(value) {
    return value.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    })
}

function showAll(productsArray = menuOptions) {
    let myLi = ''

    productsArray.forEach(product => {
        myLi += `
        <li>
            <img src=${product.src}>
            <p>${product.name}</p>
            <p class="item-price">${formatcurrency(product.price)}</p>
        </li>
        `
    })

    list.innerHTML = myLi
}

function mapAllItens() {
    const newPrices = menuOptions.map(product => ({
        ...product,
        price: product.price * 0.9, // 10% de desconto
    }))
    showAll(newPrices)
}

function sumAllItens() {
    const totalValue = menuOptions.reduce((acc, curr) => acc + curr.price, 0)
    
    list.innerHTML = `
    <li style="grid-column: span 3; text-align: center; border: none;">
        <p style="font-size: 18px; font-weight: bold;">
            O valor total dos itens é <span style="color: #79cb15;">${formatcurrency(totalValue)}</span>
        </p>
    </li>
    `   
}

function filterAllItens() {
    const filterJustVegan = menuOptions.filter(product => product.vegan)
    showAll(filterJustVegan)
}

buttonShowAll.addEventListener('click', () => showAll())
buttonMapAll.addEventListener('click', mapAllItens)
sumAll.addEventListener('click', sumAllItens)
filterAll.addEventListener('click', filterAllItens)
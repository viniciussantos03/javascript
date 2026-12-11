// abrir menu 

const body = document.querySelector('body')
const menuToggle = document.querySelector('#menu-toggle')
const overlay = document.querySelector('.overlay')
const menu = document.querySelector('.div-menu')
const botaoPesquisar = document.querySelector('#botao-pesquisar')
const menuLink = document.querySelectorAll('.div-menu a')


function menuAberto() {
    overlay.classList.toggle('hide')
    menu.classList.toggle('hide')
    botaoPesquisar.classList.toggle('hide')

    if(menu.classList.contains('hide')) {
        menuToggle.setAttribute('aria-expanded', 'false')
        menuToggle.innerHTML = `<i class="fa-solid fa-bars"></i>`

    } else {
        menuToggle.setAttribute('aria-expanded', 'true')
        menuToggle.innerHTML = `<i class="fa-solid fa-xmark"></i>`
    }


}

function fecharMenu() {
    overlay.classList.add('hide')
    menu.classList.add('hide')
    botaoPesquisar.classList.add('hide')

    if(menu.classList.contains('hide')) {
        menuToggle.setAttribute('aria-expanded', 'false')
        menuToggle.innerHTML = `<i class="fa-solid fa-bars"></i>`

    } else {
        menuToggle.setAttribute('aria-expanded', 'true')
        menuToggle.innerHTML = `<i class="fa-solid fa-xmark"></i>`
    }
}

menuToggle.addEventListener('click', () => {
    menuAberto()
})

overlay.addEventListener('click', () => {
    fecharMenu()
})

menuLink.forEach((link) => {
    link.addEventListener('click', () => {
        fecharMenu()
    })
})

body.addEventListener('keyup', (e) => {
    if(e.key === 'Escape') {
        fecharMenu()
    }
})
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

// Mudando os conteúdos da página

const navegacaoBotoes = document.querySelectorAll('.navegacao-main a')

const mainExplore = document.querySelector('#main-explore')
const topicos = document.querySelector('#topicos')
const trending = document.querySelector('#trending')
const secaoTrending = document.querySelector('.secao-trending')
const collections = document.querySelector('#collections')
const secaoCollections = document.querySelector('.secao-collections')

// Alterando as páginas
        
function mudarPagina(index) {

    mainExplore.classList.add('hide')
    topicos.classList.add('hide')
    trending.classList.add('hide')
    secaoTrending.classList.add('hide')
    collections.classList.add('hide')
    secaoCollections.classList.add('hide')

    switch(index) {

        case 0:
            mainExplore.classList.remove('hide')
        break;
        case 1:
            topicos.classList.remove('hide')
        break;
        case 2:
            trending.classList.remove('hide')
            secaoTrending.classList.remove('hide')
        break;
        case 3: 
            collections.classList.remove('hide')
            secaoCollections.classList.remove('hide')
        break;

    }
}


navegacaoBotoes.forEach((botao, index) => {
    botao.addEventListener('click', () => {

        mudarPagina(index)

        // Guardar página

        sessionStorage.setItem('paginaAtual', index)

    })
})

const paginaSalva = sessionStorage.getItem('paginaAtual')
mudarPagina(Number(paginaSalva))

// Preenchendo conteúdos das páginas com api

const apiGithub = 'https://api.github.com'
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

// Colocando informações de nome e foto do usuário

async function mostrarInformacoes(usuario) {

    try {

    const resposta = await fetch(`https://api.github.com/users/${usuario}`, {
        method: 'GET',
        headers: {
            'X-GitHub-Api-Version': '2022-11-28'
        }

    })

    const respostaEstrelas = await fetch(`https://api.github.com/users/${usuario}/starred`)

    if (!resposta.ok || !respostaEstrelas.ok) {
            throw new Error('Usuário não encontrado ou erro na API');
        }

    const dados = await resposta.json()
    const dadosEstrelas = await respostaEstrelas.json()

    // preenchendo informações

    const avatarUsuario = document.querySelector('#avatar-usuario')
    const nomeUsuario = document.querySelector('#nome')
    const usuarioID = document.querySelector('#usuarioID')
    const estrelasRepositorios = document.querySelector('#estrelas-repositorios')
    
        avatarUsuario.src = dados.avatar_url
        nomeUsuario.textContent = dados.name
        usuarioID.textContent = dados.login
        estrelasRepositorios.textContent = dadosEstrelas.length + ' starred repositories'

    } catch(err) {
        
        console.log('Erro ao buscar usuário:', err)
        
    }
}

mostrarInformacoes('viniciussantos03')

// preenchendo repositorios 

async function mostrarRepositorios() {
    try {

        const resposta = await fetch('https://api.github.com/search/repositories?q=stars:%3E0&sort=stars&order=desc&per_page=10', {
            method: 'GET',
            headers: {
                'Accept': 'application/vnd.github+json',
            },
        })

        if(!resposta.ok) {
            throw new Error('Repositório não encontrado ou erro na API');
        }

        const dados = await resposta.json()

        // colocando dados 

        const nomeProprietario = document.querySelector('#nome-proprietario')
        const nomeRepositorio = document.querySelector('#nome-repositorio')
        const estrelas = document.querySelector('#estrelas')
        const linksRepositorio = document.querySelectorAll('.links-repositorio')
        const descricaoRepositorio = document.querySelector('#descricao-repositorio')
        const repoTopics = document.querySelector('#repo-topics')
        const repositorioUpdated = document.querySelector('#repositorio-updated')
        const repositorioLanguage = document.querySelector('#repositorio-language')

        const containerRepositorios = document.querySelector('.container-repositorio')

        containerRepositorios.remove()

        dados.items.forEach((repositorio) => {

            const repositorioGithub = document.querySelector('.respositorios-github')

            const novoRepositorio = containerRepositorios.cloneNode(true)

            novoRepositorio.querySelector('#nome-proprietario').textContent = repositorio.owner.login
            nomeRepositorio.querySelector('#nome-proprietario').textContent = repositorio.name

            repositorioGithub.appendChild(novoRepositorio)

        })
        

    } catch {

    }
}

mostrarRepositorios()
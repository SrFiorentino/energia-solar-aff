const lista = document.querySelector('#lista')
const resumo = document.querySelector('#resumo')
const erroEl = document.querySelector('#erro')
const filtros = document.querySelector('#filtros')
const botoesCat = document.querySelector('#botoes-categoria')
const modelo = document.querySelector('#tpl-item')
const dialogo = document.querySelector('#detalhe')

let produtos = []
let categoriaAtiva = 'todas'
const favoritos = new Set(JSON.parse(localStorage.getItem('aff_favoritos') ?? '[]'))

const formatarMoeda = (valor) =>
  valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

function criarBotoesCategoria(itens) {
  const categorias = ['todas', ...new Set(itens.map((i) => i.categoria))]
  const botoes = categorias.map((cat) => {
    const btn = document.createElement('button')
    btn.type = 'button'
    btn.dataset.categoria = cat
    btn.textContent = cat === 'todas' ? 'Todos' : cat
    if (cat === 'todas') btn.classList.add('ativo')
    return btn
  })
  botoesCat.replaceChildren(...botoes)
}

function criarCartao(item) {
  const cartao = modelo.content.firstElementChild.cloneNode(true)
  cartao.dataset.id = item.id
  cartao.dataset.categoria = item.categoria
  cartao.dataset.estoque = item.emEstoque

  cartao.querySelector('.titulo').textContent = item.nome
  cartao.querySelector('.categoria').textContent =
    `${item.categoria} • ${item.emEstoque ? 'Em estoque' : 'Sob encomenda'}`

  const potenciaTexto = item.potenciaW > 0 ? ` • ${item.potenciaW}W` : ''
  cartao.querySelector('.specs').textContent =
    `Marca: ${item.especificacoes.marca} • Garantia: ${item.especificacoes.garantiaAnos} ano(s)${potenciaTexto}`

  cartao.querySelector('.tags').textContent = `Tags: ${item.tags.join(', ')}`
  cartao.querySelector('.preco').textContent = formatarMoeda(item.preco)

  const botaoFav = cartao.querySelector('.fav')
  const ehFav = favoritos.has(item.id)
  botaoFav.setAttribute('aria-pressed', String(ehFav))
  botaoFav.textContent = ehFav ? '★ Favorito' : '☆ Favoritar'

  return cartao
}

function mostrar() {
  const dados = new FormData(filtros)
  const busca = (dados.get('busca') ?? '').toLowerCase().trim()
  const ordem = dados.get('ordem')
  const soEstoque = dados.has('soEstoque')
  const soFavoritos = dados.has('soFavoritos')

  const visiveis = produtos
    .filter((item) => {
      const textoBusca = `${item.nome} ${item.especificacoes.marca} ${item.tags.join(' ')}`.toLowerCase()
      return textoBusca.includes(busca)
    })
    .filter((item) => categoriaAtiva === 'todas' || item.categoria === categoriaAtiva)
    .filter((item) => !soEstoque || item.emEstoque)
    .filter((item) => !soFavoritos || favoritos.has(item.id))
    .toSorted((a, b) => {
      if (ordem === 'menor-preco') return a.preco - b.preco
      if (ordem === 'maior-preco') return b.preco - a.preco
      return a.nome.localeCompare(b.nome, 'pt-BR')
    })

  if (visiveis.length === 0) {
    const vazio = document.createElement('li')
    vazio.textContent = 'Nenhum produto ou serviço encontrado com os filtros selecionados.'
    lista.replaceChildren(vazio)
    resumo.textContent = '0 itens exibidos.'
    return
  }

  lista.replaceChildren(...visiveis.map(criarCartao))

  const somaPrecos = visiveis.reduce((acc, item) => acc + item.preco, 0)
  const mediaPreco = somaPrecos / visiveis.length
  const menorPreco = visiveis.reduce(
    (menor, item) => (item.preco < menor ? item.preco : menor),
    visiveis[0].preco
  )

  resumo.textContent =
    `${visiveis.length} item(ns) • Preço médio: ${formatarMoeda(mediaPreco)} • A partir de ${formatarMoeda(menorPreco)}`
}

// Filtro por botões usando dataset e classe .ativo
botoesCat.addEventListener('click', (e) => {
  const botao = e.target.closest('button[data-categoria]')
  if (!botao) return
  botoesCat.querySelector('.ativo')?.classList.remove('ativo')
  botao.classList.add('ativo')
  categoriaAtiva = botao.dataset.categoria
  mostrar()
})

// Delegação para Favoritar e Abrir <dialog> de Detalhes
lista.addEventListener('click', (evento) => {
  const cartao = evento.target.closest('.cartao')
  if (!cartao) return
  const id = Number(cartao.dataset.id)

  if (evento.target.closest('.fav')) {
    favoritos.has(id) ? favoritos.delete(id) : favoritos.add(id)
    localStorage.setItem('aff_favoritos', JSON.stringify([...favoritos]))
    mostrar()
    return
  }

  if (evento.target.closest('.ver-detalhes')) {
    const item = produtos.find((p) => p.id === id)
    if (!item) return
    const img = dialogo.querySelector('img')
    img.setAttribute('src', item.imagem)
    img.setAttribute('alt', `Foto ilustrativa de ${item.nome}`)
    dialogo.querySelector('h3').textContent = item.nome
    dialogo.querySelector('.dlg-info').textContent =
      `${item.categoria} • Marca: ${item.especificacoes.marca} • Garantia: ${item.especificacoes.garantiaAnos} ano(s)`
    dialogo.querySelector('.dlg-preco').textContent =
      `Valor estimado: ${formatarMoeda(item.preco)} • Tags: ${item.tags.join(', ')}`
    dialogo.showModal()
  }
})

filtros.addEventListener('input', mostrar)

async function carregar() {
  try {
    const resposta = await fetch('dados.json')
    if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`)
    produtos = await resposta.json()
    criarBotoesCategoria(produtos)
    mostrar()
  } catch (erro) {
    resumo.textContent = ''
    erroEl.textContent = `Não foi possível carregar o catálogo (${erro.message}).`
  }
}

carregar()
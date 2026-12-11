// 1) Menu responsivo com aria-expanded e hidden
const btnMenu = document.querySelector('#btn-menu')
const menu = document.querySelector('#menu')

if (btnMenu && menu) {
  btnMenu.addEventListener('click', () => {
    const aberto = btnMenu.getAttribute('aria-expanded') === 'true'
    btnMenu.setAttribute('aria-expanded', String(!aberto))
    menu.toggleAttribute('hidden', aberto)
  })
}

// 2) Tema claro/escuro com data-tema no <html> e localStorage
const raiz = document.documentElement
const btnTema = document.querySelector('#btn-tema')

function aplicarTema(tema) {
  raiz.dataset.tema = tema
  if (btnTema) {
    btnTema.setAttribute('aria-pressed', String(tema === 'escuro'))
    btnTema.textContent = tema === 'escuro' ? '☀️ Tema claro' : '🌙 Tema escuro'
  }
  localStorage.setItem('aff_tema', tema)
}

aplicarTema(localStorage.getItem('aff_tema') ?? 'claro')

if (btnTema) {
  btnTema.addEventListener('click', () => {
    aplicarTema(raiz.dataset.tema === 'escuro' ? 'claro' : 'escuro')
  })
}

// 3) Validação do formulário de orçamento com checkValidity e aria-invalid
const formOrcamento = document.querySelector('#form-orcamento')
const msgOrcamento = document.querySelector('#msg-orcamento')

if (formOrcamento && msgOrcamento) {
  formOrcamento.addEventListener('submit', (e) => {
    e.preventDefault()

    for (const campo of formOrcamento.elements) {
      if (campo.willValidate) {
        campo.setAttribute('aria-invalid', String(!campo.checkValidity()))
      }
    }

    if (!formOrcamento.checkValidity()) {
      msgOrcamento.textContent = 'Confira os campos destacados em vermelho antes de enviar.'
      return
    }

    const dados = Object.fromEntries(new FormData(formOrcamento))
    msgOrcamento.textContent = `Solicitação recebida para ${dados.nome}! Consumo informado: ${dados.consumo} kWh/mês.`
    formOrcamento.reset()
  })
}

// 4) Funcionalidade Extra: Calculadora Rápida de Economia Solar
const formCalc = document.querySelector('#form-calculadora')
const outCalc = document.querySelector('#resultado-calc')

if (formCalc && outCalc) {
  formCalc.addEventListener('input', () => {
    const conta = Number(formCalc.elements.conta.value)
    if (!conta || conta < 100) {
      outCalc.textContent = 'Informe uma conta de luz a partir de R$ 100 para simular.'
      return
    }
    const economiaMensal = conta * 0.85
    const economiaAnual = economiaMensal * 12
    const kwpSugerido = (conta / 115).toFixed(1)
    outCalc.textContent =
      `Economia estimada: ${economiaMensal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}/mês ` +
      `(${economiaAnual.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}/ano) • Sistema sugerido: ~${kwpSugerido} kWp.`
  })
}
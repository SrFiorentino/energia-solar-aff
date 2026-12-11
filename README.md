# AFF Elétrica — Energia Solar Fotovoltaica

Projeto desenvolvido para as **Atividades 1, 2 e 3** da disciplina de **Linguagem de Script para Web** do Instituto Federal do Triângulo Mineiro (IFTM — Campus Uberaba Parque Tecnológico).

## Sobre o Projeto
Site institucional e informativo sobre soluções em energia solar fotovoltaica com a identidade da **AFF Elétrica** (Uberaba-MG), apresentando tipos de módulos, arquiteturas de sistemas, orientações pré-instalação, dúvidas frequentes, formulário de orçamento e catálogo dinâmico em JSON.

## Catálogo Dinâmico em JSON (Atividade 3)

O arquivo `dados.json` contém 12 produtos e serviços da AFF Energia Solar com a seguinte estrutura:

- `id` (`number`): identificador único do item.
- `nome` (`string`): título do kit, equipamento ou serviço.
- `categoria` (`string`): classificação do item (`Kits Solares`, `Painéis`, `Inversores`, `Proteção`, `Serviços`).
- `preco` (`number`): valor em reais (BRL).
- `potenciaW` (`number`): potência nominal em Watts (`0` quando não aplicável).
- `emEstoque` (`boolean`): indica se há disponibilidade imediata (`true`) ou sob encomenda (`false`).
- `tags` (`array` de `string`): palavras-chave para facilitar a busca.
- `especificacoes` (`object`): objeto aninhado contendo `marca` (`string`) e `garantiaAnos` (`number`).

## Estrutura de Arquivos
```text
.
├── index.html
├── sobre.html
├── catalogo.html
├── catalogo.js
├── dados.json
├── estilo.css
├── favicon.svg
├── robots.txt
├── sitemap.xml
├── SEO.md
├── README.md
└── img/
    ├── mono.webp
    ├── poli.webp
    ├── offgrid.webp
    └── inversores.webp
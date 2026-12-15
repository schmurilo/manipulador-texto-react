# TextoPronto - Manipulador de Textos

Aplicação Web desenvolvida em React com abordagem **Mobile First** para a Prova Substitutiva da disciplina **Programação Web 1 (PW14SW_1)** - UTFPR.

## Sobre o projeto

O **TextoPronto** resolve uma necessidade comum do dia a dia: formatar e analisar pequenos blocos de texto rapidamente no navegador sem precisar instalar programas ou depender de um back-end.

## Principais funcionalidades

- Contagem em tempo real de caracteres, palavras e linhas.
- Conversão para **MAIÚSCULAS**, **minúsculas** e **Primeira Letra Maiúscula**.
- Remoção de espaços extras e inversão de texto.
- Validação de entrada para impedir transformações com campo vazio.
- Cópia rápida do resultado utilizando a **Clipboard API** (`navigator.clipboard.writeText`).
- Salvamento automático do rascunho no navegador usando **localStorage**.
- Interface responsiva projetada com **Mobile First**.

## Tecnologias utilizadas

- React 18
- Vite
- JavaScript (ES6+)
- CSS3 (Flexbox, CSS Grid e Media Queries Mobile First)
- GitHub Pages (`gh-pages`)

## Como executar localmente

```bash
npm install
npm run dev
```

## Publicação

Aplicação publicada no GitHub Pages:
`https://Launces007.github.io/manipulador-texto-react/`

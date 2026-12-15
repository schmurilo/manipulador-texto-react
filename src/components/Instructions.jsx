function Instructions() {
  return (
    <aside className="card instructions-card">
      <h2>Sobre a ferramenta</h2>
      <p>
        O TextoPronto permite formatar e analisar textos diretamente no
        navegador, sem precisar instalar programas nem depender de um servidor.
      </p>

      <h3>Como utilizar</h3>
      <ol>
        <li>Digite ou cole o texto no campo principal.</li>
        <li>Acompanhe automaticamente o total de caracteres, palavras e linhas.</li>
        <li>Selecione uma das opções de transformação disponíveis.</li>
        <li>Clique em Copiar resultado para usar o texto formatado onde precisar.</li>
      </ol>

      <p className="tip">
        O rascunho digitado é salvo automaticamente no localStorage do navegador
        para evitar perda de dados ao recarregar a página.
      </p>
    </aside>
  )
}

export default Instructions

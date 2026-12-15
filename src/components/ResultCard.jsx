import ActionButton from './ActionButton'

function ResultCard({ result, actionName, copied, onCopy }) {
  return (
    <section className="card result-card" aria-live="polite">
      <div className="result-header">
        <h2>Resultado ({actionName})</h2>
        <ActionButton
          label={copied ? 'Copiado!' : 'Copiar resultado'}
          onClick={onCopy}
          variant={copied ? 'success' : 'secondary'}
        />
      </div>

      <div className="result-box">
        <pre>{result}</pre>
      </div>
    </section>
  )
}

export default ResultCard

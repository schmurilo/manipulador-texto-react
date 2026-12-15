import { useState, useEffect } from 'react'
import Header from './components/Header'
import ActionButton from './components/ActionButton'
import ResultCard from './components/ResultCard'
import Instructions from './components/Instructions'
import Footer from './components/Footer'
import './App.css'

const STORAGE_KEY = 'textopronto_rascunho'

function App() {
  // Inicializa o estado lendo o rascunho salvo no localStorage
  const [text, setText] = useState(() => {
    return localStorage.getItem(STORAGE_KEY) || ''
  })
  const [result, setResult] = useState('')
  const [lastAction, setLastAction] = useState('')
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  // Persiste automaticamente o texto no navegador sempre que ele mudar
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, text)
  }, [text])

  // Limpa o aviso de "Copiado!" apos 2 segundos
  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timer)
  }, [copied])

  // Estatisticas calculadas em tempo real a partir do estado
  const charCount = text.length
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0
  const lineCount = text ? text.split('\n').length : 0

  function handleTextChange(event) {
    setText(event.target.value)
    if (error) setError('')
  }

  function applyTransform(actionName, transformFn) {
    if (!text.trim()) {
      setError('Digite ou cole algum texto antes de aplicar uma transformação.')
      setResult('')
      setLastAction('')
      return
    }

    setError('')
    setCopied(false)
    setLastAction(actionName)
    setResult(transformFn(text))
  }

  function handleClear() {
    setText('')
    setResult('')
    setLastAction('')
    setError('')
    setCopied(false)
    localStorage.removeItem(STORAGE_KEY)
  }

  // Operacao assincrona usando a API nativa Clipboard do navegador
  async function handleCopy() {
    if (!result) return
    try {
      await navigator.clipboard.writeText(result)
      setCopied(true)
    } catch {
      setError('Não foi possível copiar automaticamente. Tente copiar manualmente.')
    }
  }

  return (
    <div className="app-layout">
      <Header
        title="TextoPronto"
        subtitle="Manipulador e formatador rápido de textos direto no navegador"
      />

      <main className="main-wrapper">
        <div className="container content-grid">
          <div className="tool-column">
            <section className="card">
              <label htmlFor="texto-entrada" className="input-label">
                Digite ou cole seu texto
              </label>
              <textarea
                id="texto-entrada"
                className="text-input"
                placeholder="Ex: digite aqui seu texto para formatar..."
                value={text}
                onChange={handleTextChange}
              />

              <div className="stats-bar">
                <div className="stat-item">
                  <strong>{charCount}</strong>
                  <span>Caracteres</span>
                </div>
                <div className="stat-item">
                  <strong>{wordCount}</strong>
                  <span>Palavras</span>
                </div>
                <div className="stat-item">
                  <strong>{lineCount}</strong>
                  <span>Linhas</span>
                </div>
              </div>

              {error && (
                <p className="error-message" role="alert">
                  {error}
                </p>
              )}

              <div className="actions-grid">
                <ActionButton
                  label="MAIÚSCULAS"
                  onClick={() => applyTransform('MAIÚSCULAS', (t) => t.toUpperCase())}
                />
                <ActionButton
                  label="minúsculas"
                  onClick={() => applyTransform('minúsculas', (t) => t.toLowerCase())}
                />
                <ActionButton
                  label="Primeira Maiúscula"
                  onClick={() =>
                    applyTransform('Primeira Maiúscula', (t) =>
                      t
                        .toLowerCase()
                        .replace(/(^|\s)(\S)/g, (_, space, char) => space + char.toUpperCase())
                    )
                  }
                />
                <ActionButton
                  label="Remover Espaços Extras"
                  onClick={() =>
                    applyTransform('Sem Espaços Extras', (t) =>
                      t.trim().replace(/\s+/g, ' ')
                    )
                  }
                />
                <ActionButton
                  label="Inverter Texto"
                  onClick={() =>
                    applyTransform('Texto Invertido', (t) => [...t].reverse().join(''))
                  }
                />
                <ActionButton
                  label="Limpar Tudo"
                  variant="danger"
                  onClick={handleClear}
                />
              </div>
            </section>

            {result ? (
              <ResultCard
                result={result}
                actionName={lastAction}
                copied={copied}
                onCopy={handleCopy}
              />
            ) : (
              <section className="card">
                <p className="empty-state">
                  O resultado formatado aparecerá aqui assim que você escolher uma opção.
                </p>
              </section>
            )}
          </div>

          <Instructions />
        </div>
      </main>

      <Footer
        authorName="Murilo Schuastz"
        siteUrl="https://github.com/Launces007"
        siteLabel="github.com/Launces007"
      />
    </div>
  )
}

export default App

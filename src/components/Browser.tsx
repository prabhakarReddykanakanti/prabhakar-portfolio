import { useEffect, useRef, useState } from 'react'
import { ArrowUp, Check, FileText, Loader, Search, Sparkles, UploadCloud } from 'lucide-react'
import { useMotion } from '../motion'

const sample = {
  file: 'Lunar guide.pdf',
  passages: [
    'The Moon orbits Earth about once every 27 days.',
    'The Moon’s shape stays the same. Sunlight illuminates half of it.',
    'As the Moon orbits Earth, we see different portions of its sunlit half.',
  ],
  question: 'Why does the Moon appear to change shape?',
  answer: 'The Moon’s shape stays the same. As it orbits Earth, we see different portions of its sunlit half.',
}

function Answer() {
  const motion = useMotion()
  const [length, setLength] = useState(10)
  useEffect(() => {
    if (!motion) return
    let count = 10
    const timer = window.setInterval(() => {
      count += 4
      setLength(count)
      if (count >= sample.answer.length) window.clearInterval(timer)
    }, 70)
    return () => window.clearInterval(timer)
  }, [motion])
  return (
    <div className="answer">
      <Sparkles />
      <p aria-hidden="true">{motion ? sample.answer.slice(0, length) : sample.answer}{motion && length < sample.answer.length && <i />}</p>
      <p className="sr-only">{sample.answer}</p>
    </div>
  )
}

export function Browser({ step, next }: { step: number, next: () => void }) {
  const action = useRef<HTMLButtonElement>(null)
  function advance() {
    next()
    requestAnimationFrame(() => action.current?.focus({ preventScroll: true }))
  }

  return (
    <div className="browser">
      <div className="browser-bar">
        <span aria-hidden="true"><i /><i /><i /></span>
        <span>Document AI</span>
      </div>
      <div className="browser-body">
        <div className="browser-heading"><Sparkles />Document AI</div>
        <div className="browser-content" key={step}>
          {step === 0 ? (
            <div className="file-selection">
              <UploadCloud />
              <strong>Choose a sample PDF</strong>
              <button ref={action} onClick={advance}><FileText />{sample.file}</button>
            </div>
          ) : (
            <>
              <div className="document-file">
                <FileText />{sample.file}
                <small>{step === 1 ? <><Loader />Indexing</> : <><Check />Indexed</>}</small>
              </div>
              {step === 1 && (
                <div className="processing">
                  <span>Reading the PDF <Check /></span>
                  <span>Splitting text into passages <Check /></span>
                  <span>Creating embeddings <Loader /></span>
                </div>
              )}
              {step >= 2 && (
                <>
                  <div className="question">{sample.question}</div>
                  {step === 2 && <div className="searching"><Search />Searching by meaning…</div>}
                  {step === 3 && (
                    <ol className="passages">
                      {sample.passages.map((text, count) => (
                        <li key={text}>{count === 2 ? <mark>{text}</mark> : text}</li>
                      ))}
                    </ol>
                  )}
                  {step === 4 && (
                    <>
                      <Answer />
                      <div className="passage">
                        <strong>Supporting passage · Page 1</strong>
                        <p>{sample.passages[2]}</p>
                      </div>
                    </>
                  )}
                </>
              )}
            </>
          )}
        </div>
        {step > 0 && (
          <button ref={action} className="ask" onClick={advance}>
            {['', 'Ask a question', 'Find passages', 'Show answer', 'Choose another PDF'][step]}<ArrowUp />
          </button>
        )}
      </div>
    </div>
  )
}

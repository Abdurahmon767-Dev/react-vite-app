import React from 'react'
import { useState } from 'react'

const App = () => {
  const [inp1, setinp1] = useState('')
  const [inp2, setinp2] = useState('')
  const [yuzasi, setYuzasi] = useState()

  return (
    <div className="container">
      <main>
        <h1>To'g'ri To'rtburchakni yuzasini topish uchun A va B sonini kiriting</h1>
        <div className="inp">
          <input type="text" placeholder='A sonini kiriting...' value={inp1} onChange={(e) => setinp1(e.target.value)} />
          <input type="text" placeholder='B sonini kiriting...' value={inp2} onChange={(e) => setinp2(e.target.value)} />
        </div>
        <button onClick={() => {
          const a = Number(inp1)
          const b = Number(inp2)
          if (!isNaN(a) && !isNaN(b)) {
            setYuzasi(a * b)
          } else {
            setYuzasi("siz kiritgan sonda xatolik bor")
          }
        }}>Natija</button>
        <h1>{yuzasi?.toLocaleString('uz-UZ')}</h1>
      </main>
    </div>
  )
}

export default App
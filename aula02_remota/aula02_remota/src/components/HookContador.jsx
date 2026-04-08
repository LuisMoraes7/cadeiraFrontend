import React from 'react'
import { useState } from 'react'

const HookContador = () => {
    const [contador, setContador] = useState(0)
    function incrementar() {
        setContador(contador + 1)
    }

    function decrementar(){
        setContador(contador - 1)
    }

  return (
    <div>
        <div>
        O contador está em {contador}

        </div>

        <button onClick={incrementar}>
            Incrementar
        </button>
        
        <button onClick={decrementar}>
            Decrementar
        </button>
    </div>
  )
}

export default HookContador
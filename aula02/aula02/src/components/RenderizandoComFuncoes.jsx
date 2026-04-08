import React from 'react'


const RenderizandoComFuncoes = () => {
    function escolhaDeEstado(sigla){
        if (sigla === 'SP') {
            return <h1>São Paulo</h1>
        } else if (sigla === 'RJ') {
            return <h1>Rio de Janeiro</h1>
        } else {
            return <h1>Cidade não encontrada</h1>
        }
    }
  return (
    <div>{escolhaDeEstado("SP")}
    </div>

    
  )
}

export default RenderizandoComFuncoes
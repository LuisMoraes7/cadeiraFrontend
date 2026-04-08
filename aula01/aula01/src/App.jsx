import React from 'react'
import Saudacao from './components/Saudacao'
import Adicao from './components/Adicao'
import Subtracao from './components/Subtracao'
import Multiplicacao from './components/Multiplicacao'
import Divisao from './components/Divisao'
import PrecisoEstudar from './components/PrecisoEstudar'

function App() {
  return (
    <div>
      <Saudacao nome="Maria" idade="25"/>
      <Adicao n1={10} n2={20} />
      <Subtracao n1={10} n2={20} />
      <Multiplicacao n1={10} n2={20} />
      <Divisao  n1={10} n2={20} />
      <PrecisoEstudar nomeDaTecnologia="React" />
    </div>
  )
}

export default App
import React from 'react'

const Saudacao = (props) => {
  return (
    <div>
        <h1>
        Bem-vindo {props.name}! Sua idade é {props.idade} anos.
        </h1>
    </div>
  )
}

export default Saudacao
import React from 'react'
import Boton from '../boton/Boton'

const Contador = ({ counter, restarClick, sumarClick }) => {
  return (
   <>
      <button onClick={restarClick}>-</button>
      <span>numero: {counter}</span>
      <Boton sumarClick={sumarClick} />
   </>
  )
}

export default Contador
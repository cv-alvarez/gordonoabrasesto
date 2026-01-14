import { useEffect, useState } from "react"

export const useFunctionsHook = () => {
  // counter constate que guarda valores,setCounter que actualizavalores, (1) valor inicial
  const [counter, setCounter] = useState(1)
  const [data, setData] = useState([])
  const restarClick = () => {
        if( counter === 0) return

    setCounter(prev => prev - 1)

  }
  const sumarClick = () => {
    setCounter((prev )=> prev + 1)
  }
  //sirve para actualizar valores o mostrar valores una vez ya se cargo algo
  useEffect(() => {
    fetch(`https://rickandmortyapi.com/api/character`)
    .then((parametro) => parametro.json())
    .then((gordo) => setData(gordo?.results))
    
  }, [])
  
  console.log(data,'usestate');
  return {
   data,
   counter,
   restarClick,
   sumarClick,
  }
}
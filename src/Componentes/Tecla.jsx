import { useState } from "react"

export default function Tecla(props) {
    const id = props.id
    const onEnviarValor = props.onEnviarValor

    const [valor, setValor] = useState(0)

    function alterarValor(botaoEscolhido) {
        let novoValor;
        if (botaoEscolhido === 'adicionar') {
            novoValor = valor === 9 ? 0 : valor + 1
        } else {
            novoValor = valor === 0 ? 9 : valor - 1
        }

        setValor(novoValor)
        onEnviarValor(novoValor, id)
    }

    return (
        <>

        <div style={{display: 'flex', padding: 10, gap: 20, fontSize: 30}}>
            <button onClick={() => alterarValor('subtrair')}>-</button>
            {valor}
            <button onClick={() => alterarValor('adicionar')}>+</button>
        </div>
        </>
    )
}
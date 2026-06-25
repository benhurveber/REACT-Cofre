import { useState } from "react";
import Tecla from "./Tecla";

export default function Cofre(props) {
    const senha = props.senha
    const listaSenha = senha.split('').map((valor, indice) => ({id: indice, valor: Number(valor)}))

    const [tentativas, setTentativas] = useState(3)
    const [listaValores, setListaValores] = useState([{id: 0, valor: 0}, {id: 1, valor: 0}, {id: 2, valor: 0}, {id: 3, valor: 0}])
    const [acertou, setAcertou] = useState(null)

    function enviarValor(valorUsuario, idUsuario) {
        let novaLista = listaValores.map((objeto) => (objeto.id === idUsuario ? {id: idUsuario, valor: valorUsuario} : objeto))
        setListaValores(novaLista)
        console.log(novaLista)
    }

    function verificarResposta() {
        let acertouSenha = listaSenha.every((item, index) =>
            item.id === listaValores[index].id &&
            item.valor === listaValores[index].valor
        );

        acertouSenha ? setAcertou(true) : setAcertou(false)

        acertouSenha ? null : setTentativas(tentativas - 1)
    }


    return (
        <div>
            
            <h1>Cofre</h1>

            <div style={{display: 'flex', justifyContent: 'space-around'}}>
                <Tecla onEnviarValor = {enviarValor} id = {0}/> 
                <Tecla onEnviarValor = {enviarValor} id = {1} />
                <Tecla onEnviarValor = {enviarValor} id = {2} />
                <Tecla onEnviarValor = {enviarValor} id = {3} />
            </div> <br /><br />

            <button onClick={() => verificarResposta()} disabled = {tentativas === 0 ? true : false} style={{fontSize: 20}}>Abrir</button> <br /><br />

            <span>Tentativas: {tentativas}</span> <br /><br />

            {acertou ? <span>Cofre aberto!</span> : (acertou === false ? <span>Senha incorreta!</span> : null)}
            
        </div>
    )
}
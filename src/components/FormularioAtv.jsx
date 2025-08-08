import React, { useState } from 'react';

function FormularioAtv() {
    const [nome, setNome] = useState("")
    const [sobrenome, setSobrenome] = useState("")
    const [email, setEmail] = useState("")
    const [telefone, setTelefone] = useState("")
    const [endereco, setEndereco] = useState("")
    const [rua, setRua] = useState("")
    const [complemento, setComplemento] = useState("")
    const [cidade, setCidade] = useState("")
    const [estado, setEstado] = useState("")
    const [cep, setCep] = useState("")

    const[user, setUser] = useState({})

    function Cadastro(e) {
        e.preventDefault()
        setUser({
            nome: nome, 
            sobrenome: sobrenome,
            email: email,
            telefone: telefone,
            endereco: endereco
        })
        setNome("")
        setSobrenome("")
        setEmail("")
        setTelefone("")
        setRua("")
        setComplemento("")
        setComplemento("")
        setCidade("")
        setEstado("")
        setCep("")
    }     
    return (
        <div class="formulario">
            <h1>Formulário de cadastro de clientes</h1>
            <form onSubmit={Cadastro}>
                <div class="pessoal">
                    <div class="principal">
            <label>Nome Completo </label>
            </div>
            <label htmlFor="nome">Nome</label>
            <input placeholder="" type="text" id="nome" value={nome} onChange={(e) => setNome(e.target.value)} />
            <label htmlFor="sobrenome">Sobrenome</label>
            <input placeholder="" type="text" id="sobrenome" value={sobrenome} onChange={(e) => setSobrenome(e.target.value)} />
            </div>
            <div class="morada">
                <div class="principal">
            <label>Endereço </label>
            </div>
            <label htmlFor="rua">Rua </label>
            <input placeholder="" type="text" id="rua" value={rua} onChange={(e) => setRua(e.target.value)} />
            <label htmlFor="rua">Complemento </label>
            <input placeholder="" type="text" id="complemento" value={complemento} onChange={(e) => setComplemento(e.target.value)} />
            <label htmlFor="rua">Cidade </label>
            <input placeholder="" type="text" id="cidade" value={cidade} onChange={(e) => setCidade(e.target.value)} />
            <label htmlFor="rua">Estado  </label>
            <input placeholder="" type="text" id="estado " value={estado} onChange={(e) => setEstado(e.target.value)} />
            <label htmlFor="rua">CEP </label>
            <input placeholder="" type="text" id="cep" value={cep} onChange={(e) => setCep(e.target.value)} />
            </div>
            <div class="botao">
            <button type="submit">Enviar </button>
            </div>
            </form>
        </div>
    )
    }

    export default FormularioAtv;
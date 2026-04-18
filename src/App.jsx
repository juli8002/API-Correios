import React, { useState } from 'react';
import './App.css';

function App() {
  // Estado para armazenar o CEP
  const [cep, setCep] = useState('');

  // Estado para armazenar o endereço
  const [endereco, setEndereco] = useState({});

  // Estado para erro
  const [erro, setErro] = useState(null);

  // Função para consultar CEP
  const consultarCep = async () => {
    try {
      const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);

      if (!response.ok) {
        throw new Error('CEP não encontrado');
      }

      const data = await response.json();

      // Se a API retornar erro (CEP inválido)
      if (data.erro) {
        throw new Error('CEP inválido');
      }

      setEndereco(data);
      setErro(null);
    } catch (error) {
      setEndereco({});
      setErro(error.message);
    }
  };

  return (
    <div className="App">
      <h1>Consulta de CEP</h1>

      <div>
        <input
          type="text"
          placeholder="Digite o CEP"
          value={cep}
          onChange={(e) => setCep(e.target.value)}
        />

        <button onClick={consultarCep}>Consultar</button>
      </div>

      {erro && <p className="erro">{erro}</p>}

      {endereco.cep && (
        <div>
          <h2>Dados do Endereço</h2>
          <p>CEP: {endereco.cep}</p>
          <p>Logradouro: {endereco.logradouro}</p>
          <p>Bairro: {endereco.bairro}</p>
          <p>Cidade: {endereco.localidade}</p>
          <p>Estado: {endereco.uf}</p>
        </div>
      )}
    </div>
  );
}

export default App;
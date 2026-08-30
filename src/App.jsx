import { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [pokemon, setPokemon] = useState(null);
  const [erro, setErro] = useState('');
  const [resposta_user, setResposta_user] = useState('');
  const [resultado, setResultado] = useState('');
  const [revelar, setRevelar] = useState(false);
  const [dica, setDica] = useState('');
  const [pontuacao, setPontuacao] = useState(0);
  const [rodada, setRodada] = useState(0);
  const [fimDeJogo, setFimDeJogo] = useState(false);
  const [jogoIniciado, setJogoIniciado] = useState(false);
  const [tentativas, setTentativas] = useState(0);
  const [dica2, setDica2] = useState('');
  const [rodadaEncerrada, setRodadaEncerrada] = useState(false);

  async function sortearPokemon() {
    if (rodada >= 5) {
      setFimDeJogo(true);
      return;
    }

    try {
      setPokemon(null);
      setErro('');
      setResultado('');
      setDica('');
      setDica2('');
      setRevelar(false);
      setResposta_user('');
      setTentativas(0);

      const numero = Math.floor(Math.random() * 151) + 1;

      const url = `https://pokeapi.co/api/v2/pokemon/${numero}`;

      const resposta = await axios.get(url);

      setPokemon(resposta.data);
      setRodada(rodada + 1);

    } catch (erro) {
      setErro('Não foi possível buscar o Pokémon.');
      console.error(erro);
    }
  }

  function verificarResposta() {
    if (
      resposta_user.toLowerCase() ===
      pokemon.name.toLowerCase()
    ) {
      setResultado('ACERTOU!!');
      setRevelar(true);
      setPontuacao(pontuacao + 1);
      setRodadaEncerrada(true);
    } else {
      setTentativas(tentativas +1);
      if (tentativas === 0){
      setResultado('ERROU! Tente Novamente.');
      setDica(pokemon.types[0].type.name);
     }
     if(tentativas === 1){
      setResultado('ERROU! Tente Novamente.');
      setDica2(pokemon.stats[1].base_stat);
     }
     if (tentativas === 2) {
      setResultado('Você perdeu essa rodada!');
      setRevelar(true);
      setRodadaEncerrada(true);
     }
    }

    if (rodada === 5) {
      setFimDeJogo(true);
    }
  }

  function reiniciarJogo() {
    setPokemon(null);
    setErro('');
    setResposta_user('');
    setResultado('');
    setDica('');
    setRevelar(false);
    setRodada(0);
    setPontuacao(0);
    setFimDeJogo(false);
    setJogoIniciado(false);
  }
  function iniciarJogo() {
  setJogoIniciado(true);
  sortearPokemon();
  }
  return (
    <div className='container'>

      {!jogoIniciado ? (
        <div className='game'>
          <h1>🎮 Adivinhe o Pokémon</h1>

          <p>
            Você terá 5 rodadas para testar seus conhecimentos!
          </p>

          <button onClick={iniciarJogo}>
            ▶ Começar Jogo
          </button>
        </div>

      ) : (

        <div>
          <h1> Adivinhe o Pokémon</h1>

          <p>Pontuação: {pontuacao}</p>
          <p>Rodada: {rodada}/5</p>


          {erro && <p>{erro}</p>}

          {resultado && <p>{resultado}</p>}

          {dica && <p>Dica: {dica}</p>}

          {dica2 && <p>⚔️ Ataque: {dica2}</p>}

          {pokemon && !fimDeJogo && (
            <div>
              <img
                className={revelar ? '' : 'silhueta'}
                src={pokemon.sprites.front_default}
                alt="Pokemon misterioso"
              />
              {revelar && <p>O Pokémon era: <strong>{pokemon.name}</strong></p>}
              <input
                value={resposta_user}
                onChange={e => setResposta_user(e.target.value)}
              />

              <button onClick={verificarResposta}>
                Responder
              </button>
            </div>
          )}
          {rodadaEncerrada && rodada < 5 && (
           <button onClick={sortearPokemon}>
            Próximo Pokémon
            </button>
           )}
          {fimDeJogo && (
            <div>
              <h2>🏆 FIM DE JOGO!</h2>

              <p>
                Você fez {pontuacao} pontos de 5!
              </p>

              <button onClick={reiniciarJogo}>
                Jogar Novamente
              </button>
            </div>
          )}

        </div>
      )}

    </div>
  );
}

export default App;
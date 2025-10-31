import { useEffect } from 'react';
import { useApiContext } from '../../context/context-api';
import Pagination from '../pagination';

import './style.scss';

const PokemonDetails = () => {
  const { data, error, loading } = useApiContext().polemonDetails || {};

  const { handlePokemonList } = useApiContext().pokemonList || {};

  useEffect(() => {
    handlePokemonList && handlePokemonList();
  }, []);

  return (
    <section className="container-pokemon-details">
      {loading && <p>Carregando detalhes dos pokémons...</p>}
      {error && <p>{error}</p>}
      {data && data.length > 0 ? (
        <div className="pokemon-details-list">
          {data.map((pokemon) => (
            <div key={pokemon.id} className="pokemon-card">
              <h3>{pokemon.name}</h3>
              <img src={pokemon.sprites.front_default} alt={pokemon.name} />
              <p>Height: {pokemon.height}</p>
              <p>Weight: {pokemon.weight}</p>
              <p>Base Experience: {pokemon.base_experience}</p>
              <div>
                <h4>Abilities:</h4>
                <ul>
                  {pokemon.abilities.map((abilityInfo) => (
                    <li key={abilityInfo.ability.name}>
                      {abilityInfo.ability.name}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4>Types:</h4>
                <ul>
                  {pokemon.types.map((typeInfo) => (
                    <li key={typeInfo.type.name}>{typeInfo.type.name}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      ) : (
        !loading && <p>Nenhum detalhe de pokémon disponível.</p>
      )}

      <div className="pagination-container">
        {/* Pagination component can be placed here */}
        <Pagination />
      </div>
    </section>
  );
};

export default PokemonDetails;

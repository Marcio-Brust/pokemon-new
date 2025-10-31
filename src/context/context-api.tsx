import {
  createContext,
  useContext,
  useEffect,
  useState,
  type Dispatch,
  type PropsWithChildren,
} from 'react';
import { PokemonService } from '../services/pokemon-services';
import { useGlobalStateContext } from './global-state-context';
import type {
  IPokemonDetail,
  IPokemonResponse,
  IPokemonResult,
} from '../types/pokemon-response-interface';
import { Utils } from '../utils/utils';

type IApiContext = {
  pokemonList?: {
    data?: IPokemonResult[] | null;
    loading?: boolean;
    error?: string | null;
    handlePokemonList?: () => Promise<void>;
  };
  polemonDetails?: {
    data?: IPokemonDetail[] | null;
    loading?: boolean;
    error?: string | null;
    handlePokemonDetails?: () => Promise<void>;
  };
};

const ApiContext = createContext<IApiContext | null>(null);

export const useApiContext = () => {
  const context = useContext(ApiContext);
  if (context === null)
    throw new Error('useContext deve estar dentro do Provider');
  return context;
};

export const ApiContextProvider = ({ children }: PropsWithChildren) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [pokemonList, setPokemonList] = useState<IPokemonResult[] | null>(null);
  const [pokemonDetails, setPokemonDetails] = useState<IPokemonDetail[] | null>(
    null
  );

  const { page } = useGlobalStateContext();

  const handlePokemonDetails = async () => {
    setLoading(true);

    try {
      const promises = pokemonList?.map((pokemon) => {
        const basePath = import.meta.env.VITE_API_URL;

        const id = pokemon.url.split(`${basePath}pokemon/`)[1].replace('/', '');

        return PokemonService.GetPokemonById(id);
      });

      const responses = await Promise.all(promises ?? []);
      const newDetails = responses.map((res) => res.data);

      setPokemonDetails(newDetails);
    } catch (error) {
      const errorMessage = 'Erro ao buscar o card do pokémon';
      setError(errorMessage);
    } finally {
      setLoading(false);
      setError(null);
    }
  };

  const handlePokemonList = async () => {
    setLoading(true);
    try {
      const { offset, limit } = Utils.CalculateOffset(page || 1);

      const response = await PokemonService.GetPokemonList({
        offset,
        limit,
      });

      const { results: data } = response?.data as IPokemonResponse;

      setPokemonList(data);
    } catch (error) {
      const errorMessage = 'Erro ao buscar a lista de pokémons';
      setError(errorMessage);
    } finally {
      setLoading(false);
      setError(null);
    }
  };

  useEffect(() => {
    handlePokemonList();
  }, [page]);

  useEffect(() => {
    handlePokemonDetails();
  }, [pokemonList]);

  return (
    <ApiContext.Provider
      value={{
        pokemonList: { data: pokemonList, loading, error, handlePokemonList },
        polemonDetails: {
          data: pokemonDetails,
          loading,
          error,
          handlePokemonDetails,
        },
      }}
    >
      {children}
    </ApiContext.Provider>
  );
};

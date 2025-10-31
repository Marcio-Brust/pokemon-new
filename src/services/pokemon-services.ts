import api from '../configs/config';
import type { IPokemonService } from '../types/pokemon-services-interface';
import { Utils } from '../utils/utils';

export class PokemonService {
  static GetPokemonList({ offset, limit }: IPokemonService) {
    const { next, previous } = Utils.GeneratePaginationUrls(offset!, limit!);

    return api.get('pokemon', {
      params: {
        offset,
        limit,
        next,
        previous,
      },
    });
  }
  static GetPokemonById(id: string) {
    return api.get(`pokemon/${id}`);
  }
}

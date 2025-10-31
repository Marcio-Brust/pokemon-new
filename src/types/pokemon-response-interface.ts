export type IPokemonResult = {
  name: string;
  url: string;
};

export type IPokemonResponse = {
  count: number;
  next: string | null;
  previous: string | null;
  results: IPokemonResult[];
};

export type IPokemonDetail = {
  abilities: Array<{
    ability: {
      name: string;
      url: string;
    };
    is_hidden: boolean;
    slot: number;
  }>;
  base_experience: number;
  height: number;
  id: number;
  name: string;
  sprites: {
    front_default: string;
    other: {
      'official-artwork': {
        front_default: string;
      };
    };
  };
  types: Array<{
    slot: number;
    type: {
      name: string;
      url: string;
    };
  }>;
  weight: number;
};

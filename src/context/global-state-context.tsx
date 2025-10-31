import {
  createContext,
  useContext,
  useState,
  type Dispatch,
  type PropsWithChildren,
} from 'react';

type IGlobalStateContext = {
  page?: number;
  setPage?: Dispatch<React.SetStateAction<number>>;
};

const GlobalStateContext = createContext<IGlobalStateContext | null>(null);

export const useGlobalStateContext = () => {
  const context = useContext(GlobalStateContext);
  if (context === null)
    throw new Error('useContext deve estar dentro do Provider');
  return context;
};

export const GlobalStateContextProvider = ({ children }: PropsWithChildren) => {
  const [page, setPage] = useState<number>(1);

  return (
    <GlobalStateContext.Provider value={{ page, setPage }}>
      {children}
    </GlobalStateContext.Provider>
  );
};

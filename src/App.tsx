// App.tsx
import { BrowserRouter } from 'react-router-dom';
import { GlobalStateContextProvider } from './context/global-state-context';
import { ApiContextProvider } from './context/context-api';
import RoutesApp from './routers/routers';

function App() {
  return (
    <main>
      <BrowserRouter>
        <GlobalStateContextProvider>
          <ApiContextProvider>
            <RoutesApp />
          </ApiContextProvider>
        </GlobalStateContextProvider>
      </BrowserRouter>
    </main>
  );
}

export default App;

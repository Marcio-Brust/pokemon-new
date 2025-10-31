// routes.tsx
import { Routes, Route } from 'react-router-dom';

import Home from '../pages';
import Layout from '../layout/layout';

const RoutesApp = () => (
  <Routes>
    <Route element={<Layout />}>
      <Route path="/" element={<Home />} />
    </Route>
  </Routes>
);

export default RoutesApp;

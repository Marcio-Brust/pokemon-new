import { Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <>
     {/*  <header>Meu Header</header> */}
      <Outlet />
      {/* <footer>Meu Footer</footer> */}
    </>
  );
};

export default Layout;

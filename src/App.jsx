import { useState } from 'react'
import Sidebar from './Components/sidebar';
import Menu from './Components/menu'
import Page from './Components/page';
import Pagecontent from './Components/pagecontent';
import Pagination from './Components/pagination';
import About from './Components/about';
import Footer from './Components/footer';

function App() {
  return (
    <>
      <Sidebar />
      <Menu/>
       <Page/>
       <Pagecontent/>
       <Pagination/>
       <About/>
       <Footer/>

    </>
  );
}

export default App;



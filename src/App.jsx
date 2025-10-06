import React from 'react'
import Nav from './component/Nav';
import Page from './component/Page';
import Second from './component/Second';
import Services from './component/Services';
const App = () => {
  return (
    <div className='bg-[#22222e]'>
      <Page/>
      <Second/>
      <Services/>
    </div>
  );
}

export default App

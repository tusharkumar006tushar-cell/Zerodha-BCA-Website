import React from 'react';

import { BrowserRouter as Router,Routes,Route } from 'react-router-dom';
import Final from './component/Final';
import Signup from './component/Signup';
import About from './component/About';
import Product from './component/Product';
import Pricing from './component/Pricing';
import Support from './component/Support';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Final/>} />
        <Route path='/Signup' element={<Signup/>} />
        <Route path='/About' element={<About/>} />
        <Route path='/Product' element={<Product/>} />
        <Route path='/Pricing' element={<Pricing/>} />
        <Route path='/Support' element={<Support/>} />
        
     </Routes>
      </Router>
    
  );
}

export default App;

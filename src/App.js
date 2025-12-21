import { Route, Routes } from 'react-router-dom';
import './assets/steyles/app.css'

import Fotter from './pages/Fotter';
import Home from './pages/Home';
import Meun from './pages/Meun';
import Nav from './pages/Nav';
import ProductShop from './pages/ProductShop';


function App() {
  return (
    <div className="flex flex-col items-center">
      <Nav/>
      <Routes>
       <Route path="/" element={<Home />} />
       <Route path="/meun" element={<Meun />} />
       <Route path="/productshop" element={<ProductShop />} />
     </Routes>
      <Fotter/>
      
    </div>
  );
}

export default App;

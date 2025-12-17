import React, { use } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { Routes, Route } from 'react-router-dom';
import Home from './home.jsx';
import Details from './Details.jsx';
import Nav from './nav.jsx';
import { productcontext } from './Context.jsx';
import { useContext } from 'react';
import Loading from './Loading.jsx';
import { useLocation, Link } from 'react-router-dom';
import Create from './Create.jsx';
import Edit from './Edit.jsx';


function App(){
    const [product,setproduct]=useContext(productcontext);
const {search,pathname}=useLocation();
console.log(search,pathname);

return product?(
<div className='w-full flex h-screen '>
{(pathname!=="/"||search.length>0)&&(
<Link to="/" className='absolute top-35 left-5 text-blue-500 underline'>Back to Home</Link>
)}

<Routes>
<Route path='/' element={<Home/>}/>
<Route path='/Details/:id' element={<Details/>}/>
<Route path='/create' element={<Create/>}/>
<Route path='/edit/:id' element={<Edit/>}/>
</Routes>
  </div>
):(<Loading/>
)

}
export default App;

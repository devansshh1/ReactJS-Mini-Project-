import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { productcontext } from './Context.jsx'; 
import Loading from './Loading.jsx';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';

function Details() {
    const navigate = useNavigate();
  const [products, setproducts] = useContext(productcontext); 
  const [pr, setpr] = useState(null);
  const { id } = useParams();

const todel=(id)=>{
const updatedProducts=products.filter((item)=>item.id !==id);
setproducts(updatedProducts);
localStorage.setItem("products",JSON.stringify(updatedProducts));
navigate('/');

}

  useEffect(() => {
    if (products && products.length > 0) {
      const foundProduct = products.find((p) => p.id == id);
      setpr(foundProduct);
    }
  }, [products, id]); 

  if (!pr) return <Loading />;

  return (
    <div className="w-full h-screen flex mt-20 ml-80 gap-10">
      <div 
        className='w-[25vw] h-[70vh] bg-red-100 mt-10 ml-10 bg-center bg-no-repeat bg-cover' 
        style={{backgroundImage: `url(${pr.image})`}}
      />
      
      <div className='w-[25vw] h-[60vh] mt-35'>
        <h1 className='text-xl'>{pr.title}</h1>
        <br />
        <h2 className='text-gray-500 text-lg'>${pr.price}</h2>
        <br />
        <p className='text-xl'>{pr.description}</p>
        <Link to={`/edit/${pr.id}`} className='text-blue-300 text-xl mt-10 '>Edit </Link>
         <button className='text-blue-300 text-xl ml-10 mt-10 ' onClick={() => todel(pr.id)}>Delete</button>
      </div>
    </div>
  );
}

export default Details;
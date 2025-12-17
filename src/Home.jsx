import React from "react";
import { Link, useLocation } from "react-router-dom";
import Nav from "./nav";
import { productcontext } from "./Context";
import Loading from './Loading.jsx';
import axios from "axios";
import {useContext, useState, useEffect} from "react";

const Home = () => {
  const [product, setproduct] = useContext(productcontext);
  const {search} = useLocation();
  const category = search ? decodeURIComponent(search.split('=')[1]) : undefined;

  const [filteredProducts, setFilteredProducts] = useState(null);
  
  const getproduct = async () => {
    try {
      const {data} = await axios.get(`https://fakestoreapi.com/products/category/${category}`);
      setFilteredProducts(data);
    } catch(err) {
      console.log(err);
    }
  } 
  
  useEffect(() => {
    // If no category or category is "undefined", show all products
    if (!category || category === "undefined") {
      setFilteredProducts(product);
    } else {
      // Otherwise fetch filtered products by category
     setFilteredProducts(filteredProducts.filter((item) => item.category == category));
    }
  }, [category]);                                

  return product ? (
    <>
      <Nav /> 
      <div className="w-screen h-180 flex flex-wrap overflow-y-scroll">
        {filteredProducts && filteredProducts.map((item, index) => {
          return (
            <Link key={item.id} to={`/Details/${item.id}`}>
              <div 
                className='w-[20vw] h-[45vh] mt-10 ml-10 bg-center bg-no-repeat bg-cover' 
                style={{backgroundImage: `url(${item.image})`}}
              ></div>
            </Link>        
          ) 
        })}
      </div>
    </>    
  ) : (
    <Loading />
  );
}

export default Home;
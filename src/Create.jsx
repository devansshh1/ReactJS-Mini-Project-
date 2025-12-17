import React from 'react';
import { useState } from 'react';
import { useContext } from 'react';
import {nanoid} from "nanoid";
import { productcontext } from './Context.jsx';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Create = () => {
    const navigate=useNavigate();
const[product,setproduct]=useContext(productcontext);

const[tite,settitle]=React.useState("");
const[image,setimage]=React.useState("");
const[category,setcategory]=React.useState("");
const[price,setprice]=React.useState("");
const[description,setdescription]=React.useState("");


const addproducthandler=(e)=>{
    e.preventDefault();
   

if(tite.trim().length<5 || image.trim().length <5 || category.trim().length <5 || price.trim().length <1 || description.trim().length<5 ){
alert("Please fill all the fields correctly");
return;    
}

    const productdata={id: nanoid(), tite,image,category,price,description};
       setproduct([...product,productdata]);
       localStorage.setItem("products",JSON.stringify([...product,productdata]));
      toast.success("Product added successfully!");
       navigate('/');
    }

    return (
        <div className='mb-100'>    
    <form onSubmit={addproducthandler} className='w-full h-screen '>
    
        <h1 className="text-4xl mt-30 ml-140 ">Add New Product</h1>
        <input type="text" placeholder="Title" value={tite} onChange={(e)=>settitle(e.target.value)} className='block mt-10 ml-80 p-2 w-200 border'/>
        <input type="text" placeholder="Image URL" value={image} onChange={(e)=>setimage(e.target.value)} className='block mt-10 ml-80 p-2 w-200 border'/>
        <input type="text" placeholder="Category" value={category} onChange={(e)=>setcategory(e.target.value)} className='block mt-10 ml-80 p-2 w-200 border'/>
        <input type="number" placeholder="Price" value={price} onChange={(e)=>setprice(e.target.value)} className='block mt-10 ml-80 p-2 w-200 border'/>
        <textarea placeholder="Description" value={description} onChange={(e)=>setdescription(e.target.value)} className='block mt-10 ml-80 p-2 w-200 border'/>
        <button type="submit" className='block mt-10 ml-80 p-2 w-100 bg-blue-500 text-white'>Add Product</button>
        </form>
        
      </div>
      )
        }
export default Create;
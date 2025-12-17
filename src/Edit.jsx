import { useContext, useState, useEffect } from "react";
import { productcontext } from "./Context.jsx";
import { useNavigate, useParams } from "react-router-dom";
import React from "react";

function Edit() {
    const navigate = useNavigate();
    const { id } = useParams(); // ✅ Get id from URL
    const [product, setproduct] = useContext(productcontext);
    
    const [pr, setpr] = useState({
        title: "",
        image: "",
        category: "",
        price: "",
        description: ""
    });

    useEffect(() => {
        if (product && product.length > 0) {
            const foundProduct = product.find((item) => item.id == id);
            if (foundProduct) {
                setpr(foundProduct); // ✅ Load existing product data
            }
        }
    }, [product, id]);

    // ✅ Handler to update state based on input name
    const handler = (e) => {
        setpr({ ...pr, [e.target.name]: e.target.value });
    };

    const addproducthandler = (e) => {
        e.preventDefault();

        // ✅ Validate using pr state, not undefined variables
        if (pr.title.trim().length < 5 || 
            pr.image.trim().length < 5 || 
            pr.category.trim().length < 5 || 
            pr.price.length < 1 || 
            pr.description.trim().length < 5) {
            alert("Please fill all the fields correctly");
            return;
        }

        // ✅ Update the existing product instead of adding new one
        const updatedProducts = product.map((item) => 
            item.id == id ? pr : item
        );
        
        setproduct(updatedProducts);
        localStorage.setItem("products", JSON.stringify(updatedProducts));
        navigate('/');
    };

    return (
        <div className='mb-100'>
            <form onSubmit={addproducthandler} className='w-full h-screen'>
                <h1 className="text-4xl mt-30 ml-140">Edit Product</h1>
                
                <input 
                    type="text" 
                    name="title"
                    placeholder="Title" 
                    value={pr.title} 
                    onChange={handler} 
                    className='block mt-10 ml-80 p-2 w-200 border'
                />
                
                <input 
                    type="text"
                    name="image"
                    placeholder="Image URL" 
                    value={pr.image} 
                    onChange={handler} 
                    className='block mt-10 ml-80 p-2 w-200 border'
                />
                
                <input 
                    type="text"
                    name="category"
                    placeholder="Category" 
                    value={pr.category} 
                    onChange={handler} 
                    className='block mt-10 ml-80 p-2 w-200 border'
                />
                
                <input 
                    type="number"
                    name="price"
                    placeholder="Price" 
                    value={pr.price} 
                    onChange={handler} 
                    className='block mt-10 ml-80 p-2 w-200 border'
                />
                
                <textarea 
                    name="description"
                    placeholder="Description" 
                    value={pr.description} 
                    onChange={handler} 
                    className='block mt-10 ml-80 p-2 w-200 border'
                />
                
                <button 
                    type="submit" 
                    className='block mt-10 ml-80 p-2 w-100 bg-blue-500 text-white'
                >
                    Update Product
                </button>
            </form>
        </div>
    );
}

export default Edit;
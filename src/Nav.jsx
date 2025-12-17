import React, { useContext } from "react";
import { productcontext } from "./Context";
import { Link } from "react-router-dom";

const Nav = () => {
  const [prod] = useContext(productcontext);

  // Get unique categories safely
  let distinct_category =
    prod && prod.reduce((acc, curr) => [...acc, curr.category], []);
  distinct_category = [...new Set(distinct_category)];

  // Helper to make the dots different colors
  const color = () => {
    return `rgba(${(Math.random() * 255).toFixed()},
                 ${(Math.random() * 255).toFixed()},
                 ${(Math.random() * 255).toFixed()}, 0.4)`;
  };

  return (
    <>
    <nav className="w-[25vw] h-full bg-gray-100 flex flex-col items-center pt-5">
      
       
      <a
        className="py-3 px-5 border rounded border-blue-200 text-blue-300 mb-5"
        href="/create"
      >
        Add New Product
      </a>
      
      <hr className="w-[80%] my-3" />
      
      <h1 className="text-2xl mb-3 w-[80%]">Category Filter</h1>
      
      <div className="w-[80%]">
        {/* Link to show all products */}
       

        <ul className="w-full">
          {/* Map through the unique categories and make them clickable */}
          {distinct_category && distinct_category.map((cat, index) => (
            <li key={index} className="mb-3">
              <Link
                to={`/?category=${encodeURIComponent(cat)}`}
                className="flex items-center gap-2 cursor-pointer hover:text-blue-500 capitalize"
              >
                {/* Dynamic colored dot */}
                <span
                  style={{ backgroundColor: color() }}
                  className="rounded-full mr-2 w-[15px] h-[15px]"
                ></span>
                
                {/* Display the actual category name */}
                {cat}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
    </>
  );
};

export default Nav;
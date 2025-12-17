import React, { createContext, useState, useEffect } from "react";
import axios from "./Axios.jsx";


export const productcontext = createContext();

const Context = (props) => {
  const [product, setproduct] = useState(JSON.parse(localStorage.getItem("products")) || null);

/*
  useEffect(() => {
    const getproduct = async () => {
      try {
        const res = await axios.get("/products");
        setproduct(res.data);
      } catch (err) {
        console.log("error", err);
      }
    };
    getproduct();
  }, []);
*/
  return (
    <productcontext.Provider value={[product, setproduct]}>
      {props.children}
    </productcontext.Provider>
  );
};

export default Context;
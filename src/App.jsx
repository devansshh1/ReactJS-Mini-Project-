import React from "react"
import { useState } from "react"
import Nav from "./Nav.jsx"
import Card from "./Card.jsx"

const data=[{image:"https://images.unsplash.com/photo-1765490106425-9c62f772234b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxNHx8fGVufDB8fHx8fA%3D%3D",song:"King",artist:"Santa",flag:"false"},{image:"https://images.unsplash.com/photo-1762160767131-012008b758ea?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyM3x8fGVufDB8fHx8fA%3D%3D",song:"Warrior",artist:"Andrew",flag:"true"},{image:"https://images.unsplash.com/photo-1765527634013-bb052d3f5b4c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw1fHx8ZW58MHx8fHx8",song:"Church",artist:"Pop",flag:"true"},{image:"https://images.unsplash.com/photo-1765478233399-81afa6d45c6c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxMHx8fGVufDB8fHx8fA%3D%3D",song:"Badshah",artist:"Bob",flag:"true"},{image:"https://images.unsplash.com/photo-1765372823786-1e6dd2c3c7ae?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxMnx8fGVufDB8fHx8fA%3D%3D",song:"All Times",artist:"Saanch",flag:"false"}];
 

function App() {
const[songda,use]=useState(data);

 const cl=(index)=>{
use((prevData)=>{
return prevData.map((item,idx)=>{
if(idx === index){
return{...item, flag: item.flag === "true" ? "false" : "true"};
}
else{
    return item;
}
})})
}
    return(
 <div className="w-full min-h-screen ">
<Nav ata={songda}/>

 <div className='flex flex-wrap gap-5'>
    {songda.map((item,index)=>(
    <Card  ata={item} key={index} index={index}  cl={cl}/>
    ))}

 </div>


 </div>
)
}
export default App;
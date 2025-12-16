import React from 'react';

function Card({ata,index,cl}){
    const {image,song,artist,flag}=ata;
    return(
       
<div className='w-44 h-40 bg-red-100 mt-10 mx-6 flex relative '> 
     <div className=' w-24 h-32 p-2 object-cover overflow-hidden'>
       
        <img src={image} alt="" /></div>
       
<div className=' w-24 h-32'>
    <h1 className='text-center font-bold text-lg'>{song}</h1>
    <h2 className='text-center p-2'>{artist}</h2>
</div>
<button onClick={()=>cl(index)} className={`w-32 h-10  absolute bottom-2 left-5 rounded-md ${flag === "true" ? "bg-yellow-300" : "bg-gray-300"}`}> Add to favorites</button>
</div>
    
         
    )
}
export default Card;

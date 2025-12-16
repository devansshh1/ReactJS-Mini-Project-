import React from 'react';

function Nav({ata}){
   
    return(
<div className='w-full h-40 bg-yellow-300'>
<div><h1>Add to favorites</h1> <h2>{ata.filter((ata)=>ata.flag === "true").length}</h2></div>
</div> 
    )   
}
export default Nav;

import axios from 'axios';

const inst=axios.create({
    baseURL:"https://fakestoreapi.com"
});


export default inst;
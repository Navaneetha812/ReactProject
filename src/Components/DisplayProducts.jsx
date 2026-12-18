import React from 'react'
import { useParams, useSearchParams } from 'react-router-dom';

import cakes from '../Data/Cakes';
import donuts from '../Data/Donuts';
import pastries from '../Data/Pastries';
import cookies from '../Data/Cookies';

import '../Data/data.css';

function DisplayProducts({cart,setCart}) {

    const [searchparams]=useSearchParams();
    const val=searchparams.get('search');
    

    const { categoryname } = useParams();
    let data = [];
    if (categoryname === "cakes") {
        data = cakes;
    }
    else if (categoryname === "donuts") {
        data = donuts;
    }
    else if (categoryname === "pastries") {
        data = pastries;
    }
    else if (categoryname === "cookies") {
        data = cookies;
    }
    else{
        data = [...cakes, ...donuts, ...pastries, ...cookies];
    }

    if(val){
        data = data.filter((x)=>x.name.toLowerCase().includes(val.toLowerCase()));
    }

    function cartItems(i){
        //based on id filter
        let obj = data.find((n)=>n.id == i);
        //cart some check id
        let exist = cart.some((o)=>o.id == obj.id);
        if(exist){
            alert("Product already added");
        }else{
            alert("Product added successfully");
            setCart([...cart, obj]);
        }
    }

    if(data.length==0){
        return (<h1>Product is not found</h1>)
    }

    return (
        <div className="products-container">
            {data.map((x) => (
                <div className="product-card" key={x.id}>
                    <img src={x.image} alt={x.name} />
                    <h2>{x.name}</h2>
                    <h3>₹{x.price}</h3>
                    <p>{x.description}</p>
                    <button onClick={()=>{cartItems(x.id)}}>Add To Cart</button>
                </div>
            ))}
        </div>
    )
}

export default DisplayProducts;


import React from 'react'
import './MyOrders.css'
import { useState } from 'react'
import { useContext } from 'react'
import { StoreContext } from '../../Context/StoreContext'
import { useEffect } from 'react'
import axios from 'axios'
const MyOrders = () => {

    const {url,token} = useContext(StoreContext);
    const [data,setData] =useState([]);

    const fetchOrder = async () =>{
        const response = await axios.post(url+"/api/order/userorders",{},{Headers:{token}});
        setData(response.data.data);
    }

    useEffect(()=>{
        if(token){
            fetchOrder();
        }
    },[token])

  return (
    <div>
        
    </div>
  )
}

export default MyOrders;
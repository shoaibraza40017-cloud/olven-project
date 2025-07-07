import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { backendUrl } from '../App'
import { toast } from 'react-toastify'
import { FaEdit } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';

const List = ({token}) => {

  const [list,setList]=useState([])
  const navigate=useNavigate()
  const [accessoriesOrCloths,setAccessoriesOrCloths] =useState("Cloths")
  const clothingList = list.filter(item => item.accessories === 'Clothing');
  const accessoriesList = list.filter(item => item.accessories === 'Accessories');



  const fetchList= async()=>{

    try {
      const response = await axios.get(backendUrl+ "/api/product/list")
      console.log(response.data.products)
      if(response.data.success){
        setList(response.data.products)
      }
      else{
        toast.error(response.data.message)
      }

    } catch (error) {
        console.log(error)
        toast.error(error.message)
    }
  }


  const removeProduct = async (id)=>{
    try {
      const response = await axios.post(backendUrl+ '/api/product/remove',{id},{headers:{token}})
      if(response.data.success){
          toast.success(response.data.message)
          await fetchList();
      }
      else{
        toast.error(response.data.message)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }


  useEffect(()=>{
    fetchList();
  },[])

  return (
    <div>
    
      <p className=' mb-2'>ALL Products List</p>
      {/* Toggle Buttons */}
      <div className="flex w-[20%] justify-between items-center my-5">
        <p
          onClick={() => setAccessoriesOrCloths("Cloths")}
          className={`w-[50%] text-center cursor-pointer py-2 ${
            accessoriesOrCloths === "Cloths" ? "bg-pink-500 text-white" : "bg-pink-200"
          }`}
        >
          Cloths
        </p>
        <p
          onClick={() => setAccessoriesOrCloths("Accessories")}
          className={`w-[50%] text-center cursor-pointer py-2 ${
            accessoriesOrCloths === "Accessories" ? "bg-pink-500 text-white" : "bg-pink-200"
          }`}
        >
          Accessories
        </p>
      </div>


      {accessoriesOrCloths === "Cloths" ? (
  clothingList.length > 0 ? (
    <div className='flex flex-col gap-2'>
      {/* Table Header */}
      <div className='hidden md:grid grid-cols-[1fr_3fr_1fr_1fr_1fr_1fr_1fr] items-center py-1 px-2 border bg-gray-100 text-sm'>
        <b>Image</b>
        <b>Name</b>
        <b>Category</b>
        <b>Price</b>
        <b>Quantity</b>
        <b className='text-center'>Action</b>
        <b className='text-center'>Edit</b>
      </div>
      {/* Filtered Clothing Items */}
      {clothingList.map((item, index) => (
        <div key={index} className='grid grid-cols-[1fr_3fr_1fr] md:grid-cols-[1fr_3fr_1fr_1fr_1fr_1fr_1fr] items-center gap-2 py-1 px-2 border text-sm'>
          <img src={item.image[0]} alt='' className='w-14' />
          <p>{item.name}</p>
          <p>{item.category}</p>
          <p>${item.price}</p>
          <p>{item.availableQuantity}</p>
          <p onClick={() => removeProduct(item._id)} className='text-right md:text-center cursor-pointer text-lg'>X</p>
            <p onClick={() => navigate(`/editProduct/${item._id}`, { state: item })} className="text-center cursor-pointer text-lg flex justify-center">
              <FaEdit />
            </p>
        </div>
      ))}
    </div>
  ) : (
    <div>Nothing</div>
  )
) : (
  accessoriesList.length > 0 ? (
    <div className='flex flex-col gap-2 '>
      {/* Table Header */}
      <div className='hidden md:grid grid-cols-[1fr_3fr_1fr_1fr_1fr_1fr_1fr] items-center py-1 px-2 border bg-gray-100 text-sm'>
        <b>Image</b>
        <b>Name</b>
        <b>Category</b>
        <b>Price</b>
        <b>Quantity</b>
        <b className='text-center'>Action</b>
        <b className='text-center'>Edit</b>
      </div>
      {/* Filtered Accessories Items */}
      {accessoriesList.map((item, index) => (
        <div key={index} className='grid grid-cols-[1fr_3fr_1fr] md:grid-cols-[1fr_3fr_1fr_1fr_1fr_1fr_1fr] items-center gap-2 py-1 px-2 border text-sm'>
          <img src={item.image[0]} alt='' className='w-14' />
          <p>{item.name}</p>
          <p>{item.accessoriessubCategory}</p>
          <p>${item.price}</p>
          <p>{item.availableQuantity}</p>
          <p onClick={() => removeProduct(item._id)} className='text-right md:text-center cursor-pointer text-lg'>X</p>
          <p onClick={() => navigate(`/editProduct/${item._id}`, { state: item })} className="text-center cursor-pointer text-lg flex justify-center">
            <FaEdit />
          </p>
        </div>
      ))}
    </div>
  ) : (
    <div>Nothing</div>
  )
)}

        
              
      

    </div>
  )
}

export default List
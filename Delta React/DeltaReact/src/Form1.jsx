import React, { useState } from 'react'

export default function () {
    let [formData,setFormData]=useState({
        fullName:"",
        userName:"",
        password:""
    });
    let handleInputChange=(event)=>{
        setFormData((curData)=>{
            return {...curData,[event.target.name]:[event.target.value]}
        });
    }
    let handleSubmit=(event)=>{
        event.preventDefault();
        console.log(formData);
        setFormData({
            fullName:"",
            userName:"",
            password:""
        })
    }
  return (
    <form onSubmit={handleSubmit}>
        <label htmlFor='fullName'>Enter Name</label>
        <input type='text' id='fullName' onChange={handleInputChange} placeholder='Enter full name' name='fullName' value={formData.fullName}/>
        <label htmlFor='username'>Enter Username</label>
        <input type='text' id='username' onChange={handleInputChange} placeholder='Enter user name' name='userName' value={formData.userName}/>
        <label htmlFor='password'>Enter Password</label>
        <input type='password' id='password' onChange={handleInputChange} placeholder='Enter password' name='password' value={ formData.password}/>
        <button type='submit'>Submit</button>
    </form>
  )
}

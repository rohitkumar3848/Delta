import React, { useState } from 'react'

export default function Comments() {
    let [formData,setFormData]=useState({username:"",remarks:"",rating:""})

    let onChangeData=(event)=>{
        setFormData((curData)=>{
            return  {...curData,[event.target.name]:[event.target.value]}
        })   
    }
    let handleSubmit=(event)=>{
        console.log(formData);
        event.preventDefault();
        setFormData({
            username:"",remarks:"",rating:""
        })
    }
  return (
    <form onSubmit={handleSubmit}>
        <h3>Add Comments</h3>
        <br></br>
        <br></br>
        <label htmlFor='username'>Username</label>
        <input type='text' onChange={onChangeData} value={formData.username} name='username' placeholder='username' id='username'></input>
        <br></br>
        <br></br>
        <label htmlFor='remarks'>Remarks</label>
        <textarea type='text' onChange={onChangeData} value={formData.remarks} name='remarks' placeholder='remarks' id='remarks'></textarea>
        <br></br>
        <br></br>
        <label htmlFor='rating'>Rating</label>
        <input type='number' onChange={onChangeData} value={formData.rating} name='rating' placeholder='rating' id='rating' min={1} max={5}></input>
        <br></br>
        <br></br>
        <button type='submit'>Submit</button>
    </form>
  )
}

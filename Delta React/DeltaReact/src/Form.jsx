import React from 'react'


export default function Form() {
    function handleFormSubmit(event){
        event.preventDefault();
        console.log("Form is Submitted");
        alert("Form Submited");
    }
  return (
    <form onClick={handleFormSubmit}>
        <input type='text' placeholder='Enter Something'></input>
        <button >Submit</button>
    </form>

  )
}

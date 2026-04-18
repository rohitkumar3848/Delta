import {React,useState} from 'react'

export default function LikeButton() {
    let [isLike,setIsLiked]=useState(false);
    function toggleLike(){
        setIsLiked(!isLike);
    }
    let likedStyle={color:"red"};
  return (
    <div>
        <p onClick={toggleLike}>
            {
                isLike?(<i className='fa-regular fa-heart' style={likedStyle}></i>):(<i className='fa-regular fa-heart'></i>)
            }
            
        </p>
    </div>
  )
}

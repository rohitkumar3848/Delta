import React, { useState } from 'react'

export default function LudoButton() {
    let [moves,setMoves]=useState({blue:0,red:0,yellow:0,green:0});
    let [arr,setArr]=useState(["noMoves"]);
    // function
    let updateBlue=()=>{
        setMoves((prevMoves)=>{
            return {...prevMoves,blue:prevMoves.blue+1}
        });
        setArr((arr)=>{
            return [...arr,"blueMoves"];
        });
    }
    let updateRed=()=>{
        setMoves((prevMoves)=>{
            return {...prevMoves,red:prevMoves.red+1}
        });
        setArr((arr)=>{
            return [...arr,"redMoves"];
        });
    }
    let updateYellow=()=>{
        setMoves((prevMoves)=>{
            return {...prevMoves,yellow:prevMoves.yellow+1}
        });
        setArr((arr)=>{
            return [...arr,"yellowMoves"];
        });
    }
    let updateGreen=()=>{
        setMoves((prevMoves)=>{
            return {...prevMoves,green:prevMoves.green+1}
        });
        setArr((arr)=>{
            return [...arr,"greenMoves"];
        });
    }
  return (
    <div>
        <p>Game Begin's</p>
        <div className='board'>
            <p>Blue Moves = {moves.blue} </p>
            <button onClick={updateBlue}  style={{backgroundColor:'blue'}}>+1</button>
            <p>Red Moves = {moves.red}</p>
            <button onClick={updateRed} style={{backgroundColor:'red'}}>+1</button>
            <p>Yellow Moves = {moves.yellow}</p>
            <button onClick={updateYellow} style={{backgroundColor:'yellow'}}>+1</button>
            <p>Green Moves = {moves.green}</p>
            <button onClick={updateGreen} style={{backgroundColor:'green'}}>+1</button>
        </div>
    </div>
  )
}

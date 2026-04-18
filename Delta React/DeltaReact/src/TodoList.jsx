import React, { useState } from 'react'
import {v4 as uuidv4} from 'uuid';

export default function () {
    let [todos,setTodos]=useState([{task:"Sample Task",id:uuidv4(),isDone:false}]);
    let [newTodo,setNewTodo]=useState("")
    let addNewTask=()=>{
        setTodos([...todos,{task:newTodo,id:uuidv4(),isDone:false}]);
        setNewTodo("");
    }
    let updatedTodoValue=(event)=>{
        setNewTodo(event.target.value);
    }
    let deleteTodo = (id) => {
        setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
    };

    let markAllDone = () => {
        setTodos(prevTodos => 
            prevTodos.map(todo => ({
                ...todo,
                isDone:true
            }))
        );
    };
    let markAsDone = (id) => {
        setTodos((todos) => 
            todos.map((todo) =>{
                if(todo.id==id){
                    return {
                        ...todo,
                        isDone:true
                    }
                }
                else{
                    return todo;
                }
            })
        );
    };
  return (
    <div>
        <input placeholder='add a task' value={newTodo} onChange={updatedTodoValue}></input>
        <br></br>
        <button onClick={addNewTask}>Add Task</button>
        <br></br>
        <br></br>
        <br></br>
        <h3>Task Todo</h3>
        <br></br>
        <ul>
                {todos.map((todo) => (
                    <li key={todo.id}>
                        <span style={todo.isDone?{textDecoration:"line-through"}:{}}>{todo.task}</span>
                        <button onClick={() => deleteTodo(todo.id)}>Delete</button>
                        <button onClick={() => markAsDone(todo.id)}>markAsDone</button>
                    </li>
                ))}
        </ul>

        <br></br>
        <button onClick={markAllDone}>markAllDone</button>
    </div>
  )
}

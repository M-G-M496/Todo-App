import { useState } from "react";

 function Todo (){
    const [value , setValue] = useState("")
    const [todos , setTodos] = useState ([
        {
            value = "maryam",
            disabled = true
        }
    ])
 
    const addTodo = ()=>{
        const newTodo = [...todos , {value , disabled:true}]
        setTodos(newTodo)
    }
    

    const deleteAll = () =>{
        setTodos([])
    }
    

    const deleteTodo = (i)=>{
        const oldTodo = [...todos]
        oldTodo.splice(i , 1)
        setTodos[oldTodo]
    }


    return(
        <div>
            <div>
                <h2>Todo App</h2>
                <div>
                    <input type="text" placeholder="Enter a todo..." onChange={(e) => setValue(e.target.value)} />
                    <button onClick={addTodo}>Add Todo</button>
                    <button onClick={deleteAll}>Delete All</button>
                </div>

                <ul>
                    {
                        todos.map((v , i)=>{
                            return(
                                <li key={i}>{v.value}
                                    <button onClick={editTod}>Edit</button>
                                    <button onClick={deleteTodo}>Delete</button>
                                </li>
                            )
                        })
                    }
                </ul>
            </div>
        </div>
    )
 }
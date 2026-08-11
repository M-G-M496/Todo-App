import { useState } from "react";


function Todo() {
    const [value, setValue] = useState("")
    const [todos, setTodos] = useState([

        {
            value: 'Maryam',
            disabled: true
        },
        {
            value: 'Shehzad',
            disabled: true
        }
    ])

    const addTodo = () => {
        const newTodo = [...todos, { value, disabled: true }]
        setTodos(newTodo)
    }

    const deleteTodo = (i) => {
        const oldTodo = [...todos]
        oldTodo.splice(i, 1)
        setTodos(oldTodo)
    }

    const deleteAll = () => {
        setTodos([])
    }

   const updateTodo = (i) =>{
        const oldTodo = [...todos]
        oldTodo.splice(i , 1, {...value , disabled:false})
        setTodos(oldTodo)
   }


    return (
        <div className="container">
            <div className="todo">
                <h2>Todo App</h2>
                <div className="input">
                    <input type="text" placeholder="Enter a todo" onChange={(e) => setValue(e.target.value)} />
                    <button onClick={addTodo}>Add Todo</button>
                    <button onClick={deleteAll}>Delete All</button>

                </div>

                <ul>

                    {
                        todos.map((v, i) => {
                            return (
                                <li key={i}> 
                                     <input type="text" value={v.value} disabled ={v.disabled} onChange={(e)=> v.value = e.target.value}/>
                                     {
                                        v.disabled ?(

                                            <button className="libtn" onClick={()=> updateTodo(i)}>Edit</button>
                                        ):(
                                            <button onClick={()=>{
                                                v.disabled = true
                                                setTodos([...todos])
                                            }}>Update</button>
                                        )
                                     }
                                    <button className="libtn" onClick={() => deleteTodo(i)}>Delete</button>
                                </li>
                            )
                        })
                    }

                </ul>
            </div>
        </div>
    )
}

export default Todo;
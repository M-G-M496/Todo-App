
import { ClassNames } from '@emotion/react'
import './App.css'

// import NavScrollExample from './components/Navbar'
// import UncontrolledExample from './components/Slider'
// import TextExample from './components/Card'

// import Header from './components/Header'
// import Footer from './components/Footer'
// import Buttons from './components/Buttons'
// import AccessibleTable from './components/Table'
// import Dashboard from './pages/Dashboard'
import { useState } from 'react'
import Todo from "../src/components/Todo"







function App() {

  // const fruits1 = ["Apple" , "Banana" , "Grapes"]
  // const fruits2 = ["Mango" , "Orange" , "Strawberry"]

  // const Allfruits = [...fruits1 , ...fruits2]

  // console.log(Allfruits);
  

  // const [age, setAge] = useState("maryam")

  // const [count, setCount] = useState(0)




  // const myName = "Maryam Gul Muneer"

  // const myFun = (a) => {
  //   console.log("my name is", a);

  // }

  // const ourDetails = [
  //   {
  //     fullName: "Maryam",
  //     city: "karaci"
  //   },
  //   {
  //     fullName: " Shehzad",
  //     city: "Peshawar"
  //   },
  //   {
  //     fullName: " Nagina",
  //     city: "karaci"
  //   },
  // ]



  return (
    <>
    <div  >
      {/* <h1 style={{ backgroundColor: "lightblue" }}>hello</h1>
      <img src={laptop} alt="" width={'100%'} />

      <button onClick={() => myFun("Maryam")}>click</button>

      <ul>
        {
          ourDetails.map((v, i) => {
            return (
              <li key={i}>{v.fullName}</li>
            )
          })
        }
      </ul> */}

      {/* <NavScrollExample />
      <UncontrolledExample/>
      < TextExample/> */}


      {/* <Header/>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis, distinctio. Expedita, labore modi reiciendis perspiciatis ducimus voluptate id et officiis nesciunt doloremque vel quaerat consectetur natus perferendis amet iste magnam.</p>
      <Footer/> */}

      {/* <Buttons/> */}
      {/* <AccessibleTable/> */}
      {/* <Dashboard/> */}
      {/* <h2>{age}</h2> */}
  </div>
        {/* <div className='main'>
       <h1>Count : {count}</h1> 
        </div>
       <div className='btn'>
       <button  onClick={() => setCount(count + 1)}>
        Increment
       </button>
        <button onClick={() => setCount(0)}>
        Reset
       </button>
       <button onClick={() => setCount(count - 1)} disabled={count == 0}>
        Decrement
       </button>
        </div>  */}

        <Todo />


       
    </>



  )
}

export default App

import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './Home'
import { Bounce,  ToastContainer } from 'react-toastify'

function App() {
  
  return (
    <>
       <Home/>

       <ToastContainer
position="top-right"
autoClose={5000}
hideProgressBar={false}
newestOnTop={false}
closeOnClick={false}
rtl={false}
pauseOnFocusLoss
draggable
pauseOnHover
theme="light"
transition={Bounce}
/>
    </>
  )
}

export default App

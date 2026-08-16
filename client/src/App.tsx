import {BrowserRouter, Route, Routes} from 'react-router-dom'
import './App.css'
import RegisterPage from './pages/RegisterPage'
import CheckoutForm from './pages/CheckoutForm'
import HomePage from './pages/HomePage'

function App() {
  
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<HomePage/>}/>
        <Route path='/register' element={<RegisterPage/>}/>
        <Route path='/checkout' element={<CheckoutForm/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App

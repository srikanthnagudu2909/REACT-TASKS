import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Hide from './Hide.jsx'
import Crud from './Crud.jsx'
import Toggle from './Toggle.jsx'
import Form from './Form.jsx'
import ListRendering from './ListRendering.jsx'
import Debouns from './Debouns.jsx'
import Cart from './Cart.jsx'
import ColurCart from './ColurCart.jsx'
import Throttling from './Throttling.jsx'
import Todo from './Todo.jsx'
import OTPInput from './OTPInput.jsx'
import Pagination from './Pagination.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    {/* <Hide/> */}
    {/* <Crud/> */}
    {/* <Toggle/> */}
    {/* <Form/> */}
    {/* <ListRendering/> */}
    {/* <Debouns/> */}
    {/* <Crud/> */}
    {/* <Cart/> */}
    {/* <ColurCart/> */}
    {/* <Throttling/> */}
    {/* <Todo/> */}
    {/* <OTPInput/> */}
    <Pagination/>
  </StrictMode>,
)

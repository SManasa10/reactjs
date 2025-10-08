import React,{StrictMode} from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import Product from './component/Product.jsx'
import State from './component/State.jsx'
import App from './App.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
   
    <App/>
  </StrictMode>

)

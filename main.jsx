import { StrictMode } from 'react'

import { createRoot } from 'react-dom/client'

import App from './App.jsx';


function Parent() {

  return (

    <App />

  );

}


createRoot(document.getElementById('root')).render(

  <StrictMode>

    <App />

  </StrictMode>

)
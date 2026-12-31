import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import StudentForm from './components/StudentForm.jsx'
// import './index.css'
// import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    <StudentForm/>
    
  </StrictMode>,
)

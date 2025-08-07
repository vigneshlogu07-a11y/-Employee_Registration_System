import './App.css'
import ListEmployeeComponet from './Component/ListEmployeeComponet'
import HeaderComponent from './Component/HeaderComponent'
import FooterComponent from './Component/FooterComponent'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import EmployeeComponet from './Component/EmployeeComponet'

function App() {

  return (
    <>
    <BrowserRouter>
    <HeaderComponent/>

    <Routes>
    {/* // http:localhost:3000 */}

        <Route path='/' element = { <ListEmployeeComponet/>}></Route>
    
    {/* // http:localhost:3000/employees */}

        <Route path='/employees' element = { <ListEmployeeComponet/>}></Route>
      
    {/* // http:localhost:3000/add-employees */}

        <Route path = '/add-employee' element = {<EmployeeComponet/>}></Route>

      {/* // http:localhost:3000/update-employees/ 1 */}

      <Route path = '/update-employee/:id' element = {<EmployeeComponet/>}></Route>

      
       


      </Routes>
  
    <FooterComponent/>
    </BrowserRouter>
   
    </>
  )
}

export default App

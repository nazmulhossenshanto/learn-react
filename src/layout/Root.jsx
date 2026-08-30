import { Outlet } from "react-router" 
import Navbar from "../component/Navbar"

 
const Root = () => {
  return (
    <div className="w-11/12 mx-auto my-10"> 
    <Navbar></Navbar>
        <Outlet></Outlet>
        </div>
  )
}

export default Root
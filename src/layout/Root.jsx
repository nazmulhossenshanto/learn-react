import { Outlet } from "react-router" 
import Navbar from "../component/Navbar"

 
const Root = () => {
  return (
    <div > 
    <Navbar></Navbar>
        <section className="w-11/12 mx-auto my-10">
          <Outlet></Outlet>
        </section>
        </div>
  )
}

export default Root
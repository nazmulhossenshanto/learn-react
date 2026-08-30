import { Outlet } from "react-router"
import Header from "../component/Header"

 
const Root = () => {
  return (
    <div className="w-11/12 mx-auto my-10">
        <Header></Header>
        <Outlet></Outlet>
        </div>
  )
}

export default Root
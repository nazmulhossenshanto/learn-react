import { use } from "react"
import { AuthContext } from "../context/AuthContext/AuthContext"

 
const Home = () => {
  const {name} = use(AuthContext);
  console.log(name);
  return (
    <div>Home</div>
  )
}

export default Home
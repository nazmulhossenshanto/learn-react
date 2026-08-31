import { use } from "react"
import { AuthContext } from "../context/AuthContext/AuthContext"
import { Navigate, useLocation } from "react-router";

 

const PrivateRoute = ({children}) => {
    const {user, loading} = use(AuthContext);
    const location = useLocation();
    console.log(location);

    if(loading){
      return <h1 className="text-3xl font-bold text-center text-green-600 my-10">Loading...</h1>
    }


    if(user){
        return children
    }

  return  <Navigate state={location?.pathname} to='/login'></Navigate>
}

export default PrivateRoute;
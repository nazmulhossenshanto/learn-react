import { use } from "react";
import { Link, useLocation, useNavigate } from "react-router"
import { AuthContext } from "../context/AuthContext/AuthContext";

 
 const Login = () => {
  const {signInUserWithEmail} = use(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const handleLogin = (e)=>{
    e.preventDefault();
    const target = e.target;
    const email = target.email.value;
    const password = target.password.value;
    signInUserWithEmail(email, password)
    .then(result =>{
      console.log(result.user);
      navigate(location.state || '/')
    })
    .catch(error=> {
      console.log(error);
    })
  }
   return (
     <div className="card bg-base-100 mx-auto mt-10 w-full max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
       <form action="" onSubmit={handleLogin}>

         <fieldset className="fieldset">
          <label className="label">Email</label>
          <input name="email" type="email" className="input" placeholder="Email" />
          <label className="label">Password</label>
          <input name="password" type="password" className="input" placeholder="Password" />
          <div><a className="link link-hover">Forgot password?</a></div>
          <button className="btn btn-neutral mt-4">Login</button>
          <p>Already have an account ? Please <Link to='/register' className="text-green-600 hover:text-green-800">Register</Link></p>
        </fieldset>
       </form>
      </div>
    </div> 
   )
 }
 
 export default Login
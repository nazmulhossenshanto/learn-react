import { use } from "react";
import { Link } from "react-router";
import { AuthContext } from "../context/AuthContext/AuthContext";

 
const Register = () => {
    const {createUser } = use(AuthContext);
    const handleRegisterUser = (event)=>{
        event.preventDefault();
        const email = event.target.email.value;
        const password = event.target.password.value;
        createUser(email, password)
        .then(result => {
            console.log(result.user);
        })
        .catch(error =>{
            console.log(error);
        })
    }
  return (
    <div className="card bg-base-100 w-full mx-auto mt-10 max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <h1 className="text-4xl font-bold text-center">Register Now!</h1>
        <form action="" onSubmit={handleRegisterUser}>
            <fieldset className="fieldset">
          <label className="label">Email</label>
          <input name="email" type="email" className="input" placeholder="Email" />
          <label className="label">Password</label>
          <input name="password" type="password" className="input" placeholder="Password" />
          <div><a className="link link-hover">Forgot password?</a></div>
          <p>Already have an account ? Please <Link to='/login' className="text-green-600 hover:text-green-800">Login</Link></p>
          <button className="btn btn-neutral mt-4">Register</button>
        </fieldset>
        </form>
      </div>
    </div>
  )
}

export default Register;
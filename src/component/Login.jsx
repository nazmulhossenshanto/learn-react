import { GoogleAuthProvider, signInWithPopup } from "firebase/auth"
import { auth } from "../firebase/firebase.config";

 

 const googleProvider = new GoogleAuthProvider();
const Login = () => {
    const handleGoogleSignIn = ()=>{
       signInWithPopup(auth, googleProvider)
       .then(result => {
        console.log(result);
       })
       .catch(error =>{
        console.log('sing in error :', error, 'Email name : ', error.customData.email);
       })
    }
  return (
    <div className="space-y-5">
        <h1>Login</h1>

        <button onClick={handleGoogleSignIn} className="btn btn-primary"> Google Sing In</button>
    </div>
  )
}

export default Login
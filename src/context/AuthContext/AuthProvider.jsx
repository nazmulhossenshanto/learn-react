import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword } from "firebase/auth"
import { AuthContext } from "./AuthContext"
import { auth } from "../../firebase/firebase.config"

 
const AuthProvider = ({children}) => {
    const createUser = (email, password)=>{
        return createUserWithEmailAndPassword(auth, email, password);
    };
    const signInUserWithEmail = (email, password)=>{
        return signInWithEmailAndPassword(auth, email, password)
    };
    onAuthStateChanged(auth , (currentUser)=>{
        console.log(currentUser);
    })
    const authInfo = {
       createUser,
       signInUserWithEmail
    }
  return (
    <AuthContext value={authInfo}>{children}</AuthContext>
  )
}

export default AuthProvider
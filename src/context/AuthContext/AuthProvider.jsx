import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth"
import { AuthContext } from "./AuthContext"
import { auth } from "../../firebase/firebase.config"
import { useEffect, useState } from "react";

 
const AuthProvider = ({children}) => {
    const [user , setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    // Create user with email and password
    const createUser = (email, password)=>{
        setLoading(true)
        return createUserWithEmailAndPassword(auth, email, password);
    };
    // Login or SignIn user with email and password
    const signInUserWithEmail = (email, password)=>{
        setLoading(true)
        return signInWithEmailAndPassword(auth, email, password)
    };

    // Sign Out loggedIn user
    const signOutUser = ()=>{
        return signOut(auth)
    } 
   useEffect(()=>{
    const unsubscribe =  onAuthStateChanged(auth , (currentUser)=>{
         
            console.log(currentUser);
            setUser(currentUser)
            setLoading(false) 
    })
    return () => unsubscribe();
   }, []);
    const authInfo = {
        user,
       createUser,
       signInUserWithEmail, 
       signOutUser,
       loading
    }
  return (
    <AuthContext value={authInfo}>{children}</AuthContext>
  )
}

export default AuthProvider;
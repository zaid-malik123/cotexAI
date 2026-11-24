import { signInWithPopup } from 'firebase/auth'
import React from 'react'
import { auth, googleProvider } from './utils/firebase'
import api from './utils/axios'

const App = () => {

  const handleLogin = async (token) => {

    try {

      const { data } = await api.post("/auth/login", { token });

      console.log(data);
      
    } catch (error) {
      console.error("Error during login:", error);
    }
  }

  async function handleGoogleSignIn() {

    const data = await signInWithPopup(auth, googleProvider);

    const token = await data.user.getIdToken();

    await handleLogin(token);

    
  }
  return (
    <div className='w-full h-screen flex justify-center items-center'>
      <button className='px-5 py-3 bg-green-500 text-white rounded-xl' onClick={handleGoogleSignIn}>
        Continue with Google
      </button>
    </div>
  )
}

export default App
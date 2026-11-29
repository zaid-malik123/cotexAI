import React from "react";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../utils/firebase";
import api from "../utils/axios";
import { FcGoogle } from "react-icons/fc";
import { useDispatch, useSelector } from "react-redux";
import { setUser } from "../redux/userSlice";

const Home = () => {
  const { isAuthenticated } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  
  
  const handleLogin = async (token) => {
    try {
      const { data } = await api.post("/api/auth/login", { token });

      dispatch(setUser(data.user));

    } catch (error) {
      console.error("Error during login:", error);
    }
  };

  async function handleGoogleSignIn() {
    const data = await signInWithPopup(auth, googleProvider);

    const token = await data.user.getIdToken();

    await handleLogin(token);
  }
  return (
    <div className="h-screen flex bg-primary text-white overflow-hidden">
      { !isAuthenticated && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
        <div className="w-[340px] bg-[#1315c] border border-white/[0.08] rounded-2xl p-7 flex flex-col gap-5">
          <div className=" flex flex-col gap-1">
            <h2 className="text-[17px] font-semibold text-slate-100 tracking-tight">
              Welcome to CortexAI
            </h2>
            <p className="text-[13px] text-slate-500">
              Please login to continue using the app .
            </p>
          </div>
          <button onClick={handleGoogleSignIn} className="w-full flex items-center justify-center gap-3 py-[11px] rounded-xl text-sm font-medium text-white bg-gradient-to-br from-indigo-500 to-violet-700 hover:from-indigo-400 to-violet-600 active:from-indigo-600 to-violet-800 border border-indigo-500/30 shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 transition-all duration-150 cursor-pointer">
            <FcGoogle size={15} />
            Continue with Google
          </button>
        </div>
      </div>
      )}
    </div>
  );
};

export default Home;

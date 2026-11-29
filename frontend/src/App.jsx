import React, { useEffect } from "react";
import Home from "./pages/Home";
import getCurrentUser from "./features/getCurrentUser";
import { useDispatch } from "react-redux";
import { setUser } from "./redux/userSlice";

const App = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    const fetchData = async () => {
      const user = await getCurrentUser();
      dispatch(setUser(user));
    };
    fetchData();
  }, []);
  return (
    <div>
      <Home />
    </div>
  );
};

export default App;

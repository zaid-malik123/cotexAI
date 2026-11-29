import React, { useEffect } from "react";
import Home from "./pages/Home";
import getCurrentUser from "./features/getCurrentUser";

const App = () => {
  useEffect(() => {
    const fetchData = async () => {
      await getCurrentUser();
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

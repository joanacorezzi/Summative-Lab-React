import React, { createContext, useState } from "react";

//create a context to shara simple global date across components
export const AppContext = createContext();

function AppContextProvider({ children }) {
    //store adiminName 
  const [adminName] = useState("Admin");

  return (
    //make adminName avaiable to all components
    <AppContext.Provider value={{ adminName }}>
      {children}
    </AppContext.Provider>
  );
}

export default AppContextProvider;

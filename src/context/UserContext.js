import { createContext,useState } from "react";

export const UserContext=createContext();
export function UserProvider({children}){
    const [user,setUser]=useState({
        name:'שמואל אבוחצירה',
        isLoggedIn:true
    });
    const login = (userName) => {
    setUser({ name: userName, isLoggedIn: true });
  };

  const logout = () => {
    setUser({ name: "שמואל אבוחצירה", isLoggedIn: false });
  };
  return(
    <UserContext.Provider value={{user,login,logout}}>
      {children}
    </UserContext.Provider>
  )
}
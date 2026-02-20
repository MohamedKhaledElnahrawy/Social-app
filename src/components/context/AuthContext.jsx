import { createContext, useEffect, useState } from "react";
import { getLoggedUserData } from "../../services/login";

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext();

export default function AuthContextProvider({ children }) {
  const [isLogedIn, setIsLogedIn] = useState(
    localStorage.getItem("token") != null
  );
  const [userData, setUserData] = useState(null);

  // eslint-disable-next-line no-unused-vars
  async function getUserData() {
    const response = await getLoggedUserData();
    if (response.message == 'success'){
        setUserData(response.user);
    }

  }

    useEffect(() => {
        if (isLogedIn){

            // eslint-disable-next-line react-hooks/set-state-in-effect
            getUserData();
        }
    }, [isLogedIn]);

    return (
      <AuthContext.Provider
        value={{ isLogedIn, setIsLogedIn, userData, setUserData }}
      >
        {children}
      </AuthContext.Provider>
    );
  
}

// export default function AuthContextProvider({ children }) {
//   const [isLogedIn, setIsLogedIn] = useState(
//     localStorage.getItem("token") != null
//   );
//   const [userData, setUserData] = useState(null);

//   // eslint-disable-next-line no-unused-vars
//   async function getUserData() {
//     const response = await getLoggedUserData();
//     if (response.message == 'success'){
//         setUserData(response.user);
//     }



//     // eslint-disable-next-line react-hooks/rules-of-hooks
//     useEffect(() => {
//         if (isLogedIn){

//             getUserData();
//         }
//     }, [isLogedIn]);

//     return (
//       <AuthContext.Provider
//         value={{ isLogedIn, setIsLogedIn, userData, setUserData }}
//       >
//         {children}
//       </AuthContext.Provider>
//     );
//   }
// }

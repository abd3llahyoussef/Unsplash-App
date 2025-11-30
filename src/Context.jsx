import {  createContext,useContext,useState } from "react";

const AppContext = createContext();

export const AppProvider = ({children}) =>{

const [isThemeToggled,setIsThemeToggled] = useState(false);
const [searchText,setSearchText] = useState("");


    return(
        <AppContext.Provider value={{isThemeToggled,setIsThemeToggled,searchText,setSearchText}}>
            {children}
        </AppContext.Provider>
    )
}

export const useAppContext = () => {
    return useContext(AppContext);
}
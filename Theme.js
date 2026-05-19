import {createContext, useContext} from "react";
import UserContext from "../../../07reactproject5/src/context/usercontext";

export const ThemeContext = createContext({
    themeMode: "light",
    darkTheme: () => {},
    lightTheme: () => {},
}) 

export const ThemeProvider = ThemeContext.Provider

export default function useTheme () {
    return useContext(ThemeContext
        
    )
}
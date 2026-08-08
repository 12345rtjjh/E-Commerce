import {createContext, useState } from "react";

export const searchContext=createContext();

export const InputProvider=({children})=>{

const [inputValue,setInputValue]=useState('');

return (
    <searchContext.Provider value={{inputValue,setInputValue}}>
        {children}
    </searchContext.Provider>
)
};
import { createContext } from "react";
import { useState } from "react";

export const LoaderContext = createContext();

export function LoaderProvider({ children }) {
    const [style, setLoaderStyle] = useState("none");

    return (
        <LoaderContext.Provider value={{ style, setLoaderStyle }}>
            {children}
        </LoaderContext.Provider>
    );
};
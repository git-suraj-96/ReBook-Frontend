import { createContext, useState } from "react";

export const HasFetchedContext = createContext();

export const HasFetchedProvider = ({ children }) => {
    const [fetched, setFetched] = useState(false);

    return (
        <HasFetchedContext.Provider value={{fetched, setFetched}} >
            {children}
        </HasFetchedContext.Provider>
    )
};
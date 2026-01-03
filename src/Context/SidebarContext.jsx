import { createContext, useState } from "react";

export const SidebarContext = createContext();

export function SidebarProvider({ children }) {

    const [left, setLeft] = useState(100);

  return (
    <SidebarContext.Provider value={{left, setLeft}}>
      {children}
    </SidebarContext.Provider>
  );
}

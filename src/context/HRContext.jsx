import { createContext, useReducer } from "react";
import { hrReducer, initialState } from "./hrReducer";

export const HRContext = createContext();

const HRProvider = ({ children }) => {
  const [state, dispatch] = useReducer(hrReducer, initialState);

  return (
    <HRContext.Provider value={{ state, dispatch }}>
      {children}
    </HRContext.Provider>
  );
};

export default HRProvider;

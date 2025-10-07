import { useReducer } from "react";
import PropTypes from "prop-types";
import reducer from "../reducer/sidebarReducer";
import { SidebarContext } from "./sidebarContext";

const initialState = {
  isSidebarOpen: false,
};

export const SidebarProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const toggleSidebar = () => {
    dispatch({ type: "TOGGLE_SIDEBAR" });
  };

  return (
    <SidebarContext.Provider value={{ ...state, toggleSidebar }}>
      {children}
    </SidebarContext.Provider>
  );
};

SidebarProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

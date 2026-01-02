export const initialState = {
  employees: [],
  attendance: [],
  leaves: [],
  payroll: [],
  theme: "dark",
};

export const hrReducer = (state, action) => {
  switch (action.type) {
    case "SET_EMPLOYEES":
      return { ...state, employees: action.payload };

    case "TOGGLE_THEME":
      return {
        ...state,
        theme: state.theme === "dark" ? "light" : "dark",
      };

    default:
      return state;
  }
};


// import people from "../data";
// import User from "./User";
// import { useState } from "react";
// const UserList = () => {
//   const [users, setUser] = useState(people);
//   function getIdUser(id) {
//     const filterPeople = users.filter((u) => u.id !== id);
//     setUser(filterPeople);
//   }
//   function handleClear() {
//     setUser([]);
//   }
//   function handleReset() {
//     setUser(people);
//   }
//   return (
//     <section className="container">
//       {users.map((p) => (
//         <User {...p} getId={getIdUser} key={p.id} />
//       ))}
//       {users.length === 0 ? (
//         <button onClick={handleReset} className="btn">
//           Reset ALL
//         </button>
//       ) : (
//         <button onClick={handleClear} className="btn">
//           Clear all
//         </button>
//       )}
//     </section>
//   );
// };

// export default UserList;

// ==================UseReducer HOOK===================
import people from "../data";
import User from "./User";
import { useReducer } from "react";
const CLEAR_LIST = "CLEAR_LIST";
const RESET_LIST = "RESET_LIST";
const REMOVE_LIST = "REMOVE_LIST";
const initialState = {
  users: people,
};
const reducer = (state, action) => {
  if (action.type === CLEAR_LIST) {
    return { ...state, users: [] };
  }
  if (action.type === RESET_LIST) {
    return { ...state, users: people };
  }
  if (action.type === REMOVE_LIST) {
    const { id } = action.payload;
    const filterPeople = state.users.filter((u) => u.id !== id);
    return { ...state, users: filterPeople };
  }

  // FIND ERROR
  throw new Error(`CAN'T FIND ${action.type}`);
};
const UserList = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
  function getIdUser(id) {
    dispatch({ type: "REMOVE_LIST", payload: { id } });
  }
  function handleClear() {
    dispatch({ type: "CLEAR_LIST" });
  }
  function handleReset() {
    dispatch({ type: "RESET_LIST" });
  }
  return (
    <section className="container">
      {state.users.map((p) => (
        <User {...p} getId={getIdUser} key={p.id} />
      ))}
      {state.users.length === 0 ? (
        <button onClick={handleReset} className="btn">
          Reset ALL
        </button>
      ) : (
        <button onClick={handleClear} className="btn">
          Clear all
        </button>
      )}
    </section>
  );
};

export default UserList;

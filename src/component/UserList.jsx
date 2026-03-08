import User from "./User";
import people from "../data";
import { useState } from "react";
const UserList = () => {
  const [user, setUsers] = useState(people);
  function getIdUsers(id) {
    const filterPeople = user.filter((p) => p.id !== id);
    setUsers(filterPeople);
  }
  function handalClear() {
    setUsers([]);
  }
  return (
    <section className="container">
      {user.map((p) => (
        <User {...p} getId={getIdUsers} key={p.id} />
      ))}
      <button onClick={handalClear}>Remove All</button>
    </section>
  );
};

export default UserList;

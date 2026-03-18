// import "./User.css";
// const User = (props) => {
//   const { img, name, age, id, getId } = props;
//   function handleClick() {
//     getId(id);
//   }
//   console.log(props);
//   return (
//     <article className="user-card">
//       <img src={img} alt="profile" />
//       <h2>{name}</h2>
//       <p>{age}</p>
//       <button onClick={handleClick}>Remove</button>
//     </article>
//   );
// };

// export default User;

// ==================UseReducer HOOK================
import "./User.css";
const User = (props) => {
  const { img, name, age, id, getId } = props;
  function handleClick() {
    getId(id);
  }
  console.log(props);
  return (
    <article className="user-card">
      <img src={img} alt="profile" />
      <h2>{name}</h2>
      <p>{age}</p>
      <button onClick={handleClick}>Remove</button>
    </article>
  );
};

export default User;

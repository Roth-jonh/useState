import "./User.css";
const User = (props) => {
  const { name, age, img, id, getId } = props;
  function handleClick() {
    getId(id);
  }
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

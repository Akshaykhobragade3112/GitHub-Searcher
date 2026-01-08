import "../styles/Card.css";

const UserCard = ({ user }) => {
  if (!user) return null;

  return (
    <div className="card">
      <img src={user.avatar_url} alt={user.login} />
      <h3>{user.login}</h3>
      <a href={user.html_url} target="_blank" rel="noreferrer">
        View Profile
      </a>
    </div>
  );
};

export default UserCard;

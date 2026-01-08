import "../styles/Card.css";

const RepoCard = ({ repo }) => {
  if (!repo || !repo.owner) return null;

  return (
    <div className="card">
      <h3>{repo.name}</h3>
      <p>Author: {repo.owner.login}</p>
      <p>⭐ Stars: {repo.stargazers_count}</p>
      <a href={repo.html_url} target="_blank" rel="noreferrer">
        View Repo
      </a>
    </div>
  );
};

export default RepoCard;

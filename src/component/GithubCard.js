import "./GithubCard.css";

function GithubCard({ data }) {
  return (
    <article id="github-card">
      <div id="img-container">
        <img src={data.avatar_url} alt="GitHub avatar" />
      </div>
      <div id="profile-data">
        <h2>{data.login}</h2>
        <p>Creative coder and UI explorer building sleek GitHub profiles.</p>
        <a href={data.html_url} target="_blank" className="profile-link">
          View profile →
        </a>
      </div>
    </article>
  );
}

export default GithubCard;

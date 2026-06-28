import "./Header.css";

function Header() {
  return (
    <header id="header-container">
      <div className="title-group">
        <span className="eyebrow">Profile</span>
        <h1>Github User Fetcher</h1>
      </div>
      <p>Search users with a fresh dark UI and instant profile preview.</p>
    </header>
  );
}

export default Header;

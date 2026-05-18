import { Link } from "react-router-dom";

const NavBar = ({ user, handleSignOut }) => {
  return (
    <nav>
      {user ? (
        <div>
          <h1>{user.username}</h1>

          <button onClick={handleSignOut}>
            Sign Out
          </button>
          <hr />
        </div>

      ) : (
        
        <div>
          <p>QiwaFit</p>

          <Link to="/sign-in"> Sign In </Link>
        or
          <Link to="/sign-up"> Sign Up </Link>

          <hr />
        </div>
        
      )}
    </nav>
  );
};

export default NavBar;
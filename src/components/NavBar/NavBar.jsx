import { Link } from "react-router-dom";
import i18n from "../../i18n";
import { useTranslation } from "react-i18next";

const NavBar = ({ user, handleSignOut }) => {
  const { t } = useTranslation();

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
    localStorage.setItem("lang", lang);
  };


  
  return (
    <nav>
      {user ? (
        <div>
          <h1>{user.username}</h1>

          <button onClick={handleSignOut}>
            {t("signOut")}
          </button>

        <select 
            name="language" 
            id="language" 
            onChange={(e) => changeLanguage(e.target.value)}>

            <option value="select">Select Language</option>
            <option value="en">EN</option>
            <option value="ar">AR</option>
        </select>


          <hr />
        </div>
      ) : (
        <div>
          <p>QiwaFit</p>

          <Link to="/sign-in">Sign In</Link>
          {" or "}
          <Link to="/sign-up">Sign Up</Link>

          <hr />
        </div>
      )}
    </nav>
  );
};

export default NavBar;
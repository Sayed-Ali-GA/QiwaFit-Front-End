import {Link} from "react-router-dom";

import { useTranslation } from "react-i18next";


const Home = ({ user, handleSignOut }) => {
  const { t } = useTranslation();
  return (

    <>
      {user ? (
        <>
         
          <h1>{user.username} {t("homeH1")}</h1>
          <p>{t("homeP")}</p>
        </>
      ) : (
        <h1>
          Please <Link to="/sign-in"> {t("signIn")}</Link>
            or
                 <Link to="/sign-up"> {t("signUp")}</Link>
        </h1>
      )}
    </>
  );
};


export default Home;

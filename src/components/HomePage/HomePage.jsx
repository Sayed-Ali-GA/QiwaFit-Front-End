import {Link} from "react-router-dom";



const Home = ({ user, handleSignOut }) => {
  return (
    <>
      {user ? (
        <>
          <h1>Hello, {user.username}! Ready for your next workout?</h1>
          <p>Get started with your fitness journey today!</p>
        </>
      ) : (
        <h1>
          Please <Link to="/sign-in"> Sign In </Link>
            or
                 <Link to="/sign-up"> Sign Up </Link>
        </h1>
      )}
    </>
  );
};


export default Home;
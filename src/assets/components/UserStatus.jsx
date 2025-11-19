import React from "react";

const UserStatus = ({loggedIn,isAdmin}) => {
  
  if (isAdmin === true && loggedIn === true) {
    return <h2>Welcome Admin</h2>;
  } else if (loggedIn === true) {
    return <h2>Welcome User</h2>;
  }
};

export default UserStatus;

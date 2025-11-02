import React from "react";
import { Link, Outlet } from "react-router-dom";

const User = () => {
  return (
    <div>
      <h1>User</h1>
      <div className="flex flex-col">
        <Link to="/user/ayush">ayush</Link>
        <Link to="/user/amit">amit</Link>
        <Link to="/user/anirudha">anirudha</Link>
      </div>
      <hr />
      <Outlet/>
    </div>
  );
};

export default User;

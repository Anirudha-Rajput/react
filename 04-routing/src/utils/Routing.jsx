import About from "../components/About";
import User from "../components/User";
import Home from "../components/Home";
import { Route, Routes } from "react-router-dom";
import UserDetail from "../components/UserDetail";
const Routing = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/user" element={<User />}>
          <Route path="/user/:name" element={<UserDetail />} />
        </Route>
      </Routes>
    </>
  );
};

export default Routing;

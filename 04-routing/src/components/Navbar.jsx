import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="flex justify-center gap-5">
      <NavLink style={(e)=>{
        return {
            color:e.isActive? "tomato":"",
            fontWeight:e.isActive? "bold":""
        }
      }} to="/">Home</NavLink>
      <NavLink style={(e)=>{
        return {
            color:e.isActive? "tomato":"",
            fontWeight:e.isActive?"bold":""
        }
      }} to="/about">about</NavLink>
      <NavLink style={(e)=>{
        return {
            color:e.isActive? "tomato":"",
            fontWeight:e.isActive?"bold":""
        }
      }} to="/user">user</NavLink>
    </nav>
  );
};

export default Navbar;

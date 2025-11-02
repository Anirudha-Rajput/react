import React, { useState } from "react";
import Cards from "./Components/Cards";
import Form from "./Components/Form";

const App = () => {
  const [user, setUser] = useState([]);
  const formSubmitHandler = (data) => {
    setUser([...user, data]);
  };
  const handleRemove = (id) => {
    setUser(() => user.filter((items, index) => index != id));
  };
  return (
    <div className="h-screen w-full flex items-center justify-center bg-zinc-200  p-10">
      <div className="container mx-auto ">
        <Cards handleRemove={handleRemove} user={user} />
        <Form formSubmitHandler={formSubmitHandler} />
      </div>
    </div>
  );
};

export default App;

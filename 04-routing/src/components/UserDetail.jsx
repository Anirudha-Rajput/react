import { useNavigate, useParams } from "react-router-dom";

const UserDetail = () => {
   const {name}= useParams()
   const navigate=useNavigate()
   const goback=()=>{
    navigate(-1)
   }
  return <div>

    <h1>hii {name}</h1>
    <button onClick={goback}>go back</button>
  </div>;
};

export default UserDetail;

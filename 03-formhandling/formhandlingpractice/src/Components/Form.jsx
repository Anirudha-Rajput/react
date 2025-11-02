import React from "react";
import { useForm } from "react-hook-form";
const Form = ({ formSubmitHandler }) => {
  const { register, handleSubmit, reset } = useForm();
  const handleFormSubmitData = (data) => {
    formSubmitHandler(data), reset();
  };
  return (
    <div className="flex justify-center mt-5">
      <form
        className="flex gap-5"
        onSubmit={handleSubmit(handleFormSubmitData)}
      >
        <input
          {...register("name")}
          className="outline-none text-base rounded font-semibold px-2 py-2 bg-white"
          type="text"
          placeholder="name"
        />
        <input
          {...register("email")}
          className="outline-none text-base rounded font-semibold px-2 py-2 bg-white"
          type="email"
          placeholder="email"
        />
        <input
          {...register("image")}
          className="outline-none text-base rounded font-semibold px-2 py-2 bg-white"
          type="text"
          placeholder="image url"
        />
        <input
          className="outline-none text-base rounded font-semibold px-5 py-2 bg-blue-600 text-white"
          type="submit"
          placeholder="submit"
        />
      </form>
    </div>
  );
};

export default Form;

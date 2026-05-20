import { useForm } from "react-hook-form";

function AddTaskForm({ setTask, taskList }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const submitForm = (obj) => {
    setTask([...taskList, obj]);
    reset();
  };

  return (
    <div className="w-[450px] bg-blue-500 p-5 rounded-xl shadow-lg">
      <h1 className="text-4xl font-bold text-center text-white mb-5">
        Add Task
      </h1>

      <form
        onSubmit={handleSubmit(submitForm)}
        className="space-y-4"
      >
        {/* Image URL */}
        <div>
          <input
            type="text"
            placeholder="Image URL"
            className="w-full p-2 rounded text-black"
            {...register("url", { required: true })}
          />

          {errors.url && (
            <p className="text-red-200">URL Required!</p>
          )}
        </div>

        {/* Product Name */}
        <div>
          <input
            type="text"
            placeholder="Product Name"
            className="w-full p-2 rounded text-black"
            {...register("name", {
              required: true,
              minLength: 5,
            })}
          />

          {errors.name?.type === "required" && (
            <p className="text-red-200">
              Product Name Required!
            </p>
          )}

          {errors.name?.type === "minLength" && (
            <p className="text-red-200">
              Minimum 5 characters required!
            </p>
          )}
        </div>

        {/* Brand */}
        <div>
          <input
            type="text"
            placeholder="Brand"
            className="w-full p-2 rounded text-black"
            {...register("brand", { required: true })}
          />

          {errors.brand && (
            <p className="text-red-200">Brand Required!</p>
          )}
        </div>

        {/* Description */}
        <div>
          <input
            type="text"
            placeholder="Description"
            className="w-full p-2 rounded text-black"
            {...register("description", {
              required: true,
              minLength: 20,
              maxLength: 40,
            })}
          />

          {errors.description?.type === "required" && (
            <p className="text-red-200">
              Description Required!
            </p>
          )}

          {errors.description?.type === "minLength" && (
            <p className="text-red-200">
              Minimum 20 characters required!
            </p>
          )}

          {errors.description?.type === "maxLength" && (
            <p className="text-red-200">
              Maximum 40 characters allowed!
            </p>
          )}
        </div>

        {/* Price */}
        <div>
          <input
            type="number"
            placeholder="Price"
            className="w-full p-2 rounded text-black"
            {...register("price", {
              required: true,
              valueAsNumber: true,
            })}
          />

          {errors.price && (
            <p className="text-red-200">Price Required!</p>
          )}
        </div>

        {/* Button */}
        <div className="text-center">
          <button
            type="submit"
            className="bg-black text-white px-5 py-2 rounded hover:bg-gray-800"
          >
            Add Task
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddTaskForm;
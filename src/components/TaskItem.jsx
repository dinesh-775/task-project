function TaskItem({ taskList }) {
  if (taskList.length === 0) {
    return (
      <div className="bg-white rounded-xl p-10 text-center">
        <h1 className="text-4xl font-bold mb-5">
          Empty
        </h1>

        <div className="flex justify-center">
          <img
            src="https://cdn-icons-png.flaticon.com/128/13983/13983163.png"
            alt="empty"
            className="w-32 h-32"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-5 justify-center">
      {taskList.map((ele, index) => (
        <div
          key={index}
          className="bg-amber-300 w-[250px] rounded-xl p-4 shadow-lg"
        >
          <img
            src={ele.url}
            alt={ele.name}
            className="w-full h-40 object-cover rounded"
          />

          <div className="mt-3 space-y-2">
            <p>
              <span className="font-bold">
                Product Name:
              </span>{" "}
              {ele.name}
            </p>

            <p>
              <span className="font-bold">
                Brand:
              </span>{" "}
              {ele.brand}
            </p>

            <p>
              <span className="font-bold">
                Description:
              </span>{" "}
              {ele.description}
            </p>

            <p>
              <span className="font-bold">
                Price:
              </span>{" "}
              ₹{ele.price}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TaskItem;
function TaskItem({ taskList }) {
  if (taskList.length === 0) {
    return (
      <div className="rounded-xl p-10 text-center bg-white w-full max-w-md mx-auto">

        <h1 className="text-3xl font-bold mb-5">
          Empty
        </h1>

        <div className="flex justify-center">
          <img
            src="https://cdn-icons-png.flaticon.com/128/13983/13983163.png"
            alt="empty"
            className="w-20 h-20"
          />
        </div>

      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-5 justify-center w-full">

      {taskList.map((ele, index) => (
        <div
          key={index}
          className="bg-amber-300 w-full sm:w-[300px] md:w-[320px] lg:w-[350px] rounded-xl p-4 shadow-lg hover:shadow-2xl transition"
        >

          <img
            src={ele.url}
            alt={ele.name}
            className="w-full h-40 object-cover rounded"
          />

          <div className="mt-3 space-y-2">

            <p>
              <span className="font-bold">Product Name:</span> {ele.name}
            </p>

            <p>
              <span className="font-bold">Brand:</span> {ele.brand}
            </p>

            <p>
              <span className="font-bold">Description:</span> {ele.description}
            </p>

            <p>
              <span className="font-bold">Price:</span> ₹{ele.price}
            </p>

          </div>
        </div>
      ))}

    </div>
  );
}

export default TaskItem;
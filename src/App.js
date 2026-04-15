import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Todo from "./routes/Todo";

function App() {
  const [dataList, setDataList] = useState([]);

  const handleDelete = (id) => {
    setDataList(dataList.filter((item) => item.id !== id));
    console.log("Deleted ID:", id);
  };

  return (
    <div className="container-fluid vh-100">
      <div className="row h-100">

        {/* LEFT SIDE FORM */}
        <div className="col-md-6 bg-light d-flex align-items-center justify-content-center">
          <Todo dataList={dataList} setDataList={setDataList} />
        </div>

        {/* RIGHT SIDE OUTPUT */}
        <div className="col-md-6 p-4 bg-white">
          <h3 className="text-center mb-4">Output</h3>

          {dataList.length === 0 ? (
            <p className="text-center text-muted">No Data</p>
          ) : (
            dataList.map((item) => (
              <div key={item.id} className="card shadow-sm mb-3">
                <div className="card-body d-flex justify-content-between align-items-center">

                  <div>
                    <p className="mb-1">
                      <b>Name:</b> {item.username}
                    </p>
                    <p className="mb-0">
                      <b>Age:</b> {item.age}
                    </p>
                  </div>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(item.id)}
                  >
                    Delete
                  </button>

                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}

export default App;
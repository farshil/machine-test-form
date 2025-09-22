import React, { useState } from "react";
import FormComponent from "./coponents/FormComponent";
import TableComponent from "./coponents/TableComponent";


function App() {
  const [data, setData] = useState([]);

  const handleAddData = (formData) => {
    setData([...data, formData]);
  };

  return (
    <div className="container" style={{alignItems: "center", textAlign: "center", backgroundColor: "#d3d0d0ff", padding: "20px", borderRadius: "8px", maxWidth: "600px", margin: "auto"}}>
      <h2>FORM</h2>
      <FormComponent onAddData={handleAddData} />
      <h3>DATA TABLE</h3>
      <TableComponent data={data} />
    </div>
  );
}

export default App;


import Navbar from "./component/Navbar";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AddEmp from "./component/AddEmp";
import EditEmp from "./component/EditEmp";
import ViewEmp from "./component/ViewEmp";
import ListEmp from "./component/ListEmp";
import { useState, createContext } from "react";
import  "./App.css";

// eslint-disable-next-line react-refresh/only-export-components
export const listContext = createContext();

const App = () => {
  const [employeeList, setEmployeeList] = useState([]);

  return (
    <listContext.Provider value={{ employeeList, setEmployeeList }}>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<ListEmp />} />
          <Route path="/add" element={<AddEmp />} />
          <Route path="/edit/:id" element={<EditEmp />} />
          <Route path="/view/:id" element={<ViewEmp />} />
        </Routes>
      </Router>
    </listContext.Provider>
  );
};

export default App;

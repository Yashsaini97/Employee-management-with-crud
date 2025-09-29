import  { useState, useContext } from "react";
import { listContext } from "../App";

const AddEmp = () => {
  const { employeeList, setEmployeeList } = useContext(listContext);

  const [formValue, setFormValue] = useState({
    EmployeeName: "",
    EmployeeId: "",
    Designation: "",
    Email: "",
    Education: "",
    Address: "",
    salary: "",
    joiningDate: "",
    Performance: "normal",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValue({ ...formValue, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setEmployeeList([...employeeList, formValue]); // ✅ correct
    setFormValue({
      EmployeeName: "",
      EmployeeId: "",
      Designation: "",
      Email: "",
      Education: "",
      Address: "",
      salary: "",
      joiningDate: "",
      Performance: "normal",
    });
  };

  console.log("employeeList", employeeList);

  return (
    <div className="container-fluid">
      <div className="row mt-4">
        <div className="col-12 px-4">
          <div className="card">
            <div className="card-header">
              <h4 className="m-0">ADD EMPLOYEE</h4>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="row row-gap-3">
                  <div className="col-3">
                    <label>EMPLOYEE NAME</label>
                    <input
                      type="text"
                      placeholder="EMPLOYEE NAME"
                      className="form-input"
                      name="EmployeeName"
                      value={formValue.EmployeeName}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-3">
                    <label>EMPLOYEE ID</label>
                    <input
                      type="text"
                      placeholder="EMPLOYEE ID"
                      className="form-input"
                      name="EmployeeId"
                      value={formValue.EmployeeId}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-3">
                    <label>DESIGNATION</label>
                    <input
                      type="text"
                      placeholder="DESIGNATION"
                      className="form-input"
                      name="Designation"
                      value={formValue.Designation}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-3">
                    <label>EMAIL</label>
                    <input
                      type="email"
                      placeholder="EMAIL"
                      className="form-input"
                      name="Email"
                      value={formValue.Email}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-3">
                    <label>EDUCATION</label>
                    <input
                      type="text"
                      placeholder="EDUCATION"
                      className="form-input"
                      name="Education"
                      value={formValue.Education}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-3">
                    <label>ADDRESS</label>
                    <input
                      type="text"
                      placeholder="ADDRESS"
                      className="form-input"
                      name="Address"
                      value={formValue.Address}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-3">
                    <label>SALARY</label>
                    <input
                      type="text"
                      placeholder="SALARY"
                      className="form-input"
                      name="salary"
                      value={formValue.salary}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-3">
                    <label>JOINING DATE</label>
                    <input
                      type="date"
                      className="form-input"
                      name="joiningDate"
                      value={formValue.joiningDate}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-3">
                    <label>PERFORMANCE</label>
                    <select
                      name="Performance"
                      className="form-input"
                      value={formValue.Performance}
                      onChange={handleChange}
                    >
                      <option value="normal">NORMAL</option>
                      <option value="average">AVERAGE</option>
                      <option value="excellent">EXCELLENT</option>
                    </select>
                  </div>
                </div>

                <div className="row">
                  <div className="col-12 d-flex justify-content-end">
                    <button className="btn btn-primary" type="submit">
                      SUBMIT
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddEmp;

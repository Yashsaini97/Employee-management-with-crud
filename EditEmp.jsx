import { useContext, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { listContext } from "../App";

const EditEmp = () => {
  const { id } = useParams();
  const { employeeList, setEmployeeList } = useContext(listContext);

  const employeeData = employeeList.find((emp) => emp.EmployeeId === id);
  const [formValue, setFormValue] = useState(
    employeeData ? { ...employeeData } : null
  );
  const navigate = useNavigate();

  if (!formValue) return <div>Employee not found</div>;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValue({ ...formValue, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const updatedList = employeeList.map((emp) =>
      emp.EmployeeId === id ? formValue : emp
    );
    setEmployeeList(updatedList);
    navigate("/");
  };

  return (
    <div className="container-fluid">
      <div className="row mt-4">
        <div className="col-12 px-4">
          <div className="card">
            <div className="card-header">
              <h4>EDIT EMPLOYEE</h4>
              <button
                className="btn btn-secondary"
                onClick={() => navigate(-1)}
              >
                Back
              </button>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="row row-gap-3">
                  <div className="col-3">
                    <label>EMPLOYEE NAME</label>
                    <input
                      type="text"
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
                      className="form-input"
                      name="EmployeeId"
                      value={formValue.EmployeeId}
                      disabled
                    />
                  </div>
                  <div className="col-3">
                    <label>DESIGNATION</label>
                    <input
                      type="text"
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
                      className="form-input"
                      name="Email"
                      value={formValue.Email}
                      onChange={handleChange}
                    />
                  </div>
                  {/* Add other fields as needed */}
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
                      Update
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

export default EditEmp;

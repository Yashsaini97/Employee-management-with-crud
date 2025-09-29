
import  { useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { listContext } from "../App";

const ViewEmp = () => {
  const { id } = useParams();
  const { employeeList } = useContext(listContext);
  const employee = employeeList.find((emp) => emp.EmployeeId === id);
  const navigate = useNavigate();

  if (!employee) {
    return <div>Employee not found</div>;
  }

  return (
    <div className="container-fluid">
      <div className="row mt-4">
        <div className="col-12 px-4">
          <div className="card">
            <div className="card-header">
              <h4>VIEW EMPLOYEE</h4>
              <button
                className="btn btn-secondary"
                onClick={() => navigate(-1)}
              >
                Back
              </button>
            </div>
            <div className="card-body">
              <p>
                <strong>Name:</strong> {employee.EmployeeName}
              </p>
              <p>
                <strong>Email:</strong> {employee.Email}
              </p>
              <p>
                <strong>ID:</strong> {employee.EmployeeId}
              </p>
              <p>
                <strong>Designation:</strong> {employee.Designation}
              </p>
              <p>
                <strong>Performance:</strong> {employee.Performance}
              </p>
              {/* Add other fields as needed */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewEmp;

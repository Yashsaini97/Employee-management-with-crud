import { useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { listContext } from "../App";

const ListEmp = () => {
  const { employeeList, setEmployeeList } = useContext(listContext);
  const navigate = useNavigate();

  // 👁 View
  const handleView = (id) => {
    navigate(`/view/${id}`);
  };

  // ✏ Edit
  const handleEdit = (id) => {
    navigate(`/edit/${id}`);
  };

  // 🗑 Delete
  const handleDelete = (id) => {
    const updatedList = employeeList.filter((emp) => emp.EmployeeId !== id);
    setEmployeeList(updatedList);
  };

  return (
    <div className="container-fluid">
      <div className="row mt-4">
        <div className="col-12 px-4">
          <div className="card">
            <div className="card-header d-flex justify-content-between">
              <h4 className="m-0">EMPLOYEE LIST</h4>
              <NavLink to="/add" className="btn btn-primary">
                CREATE NEW
              </NavLink>
            </div>
            <div className="card-body">
              <table className="table table-striped">
                <thead>
                  <tr>
                    <th className="text-center">SR.NO</th>
                    <th className="text-center">NAME</th>
                    <th className="text-center">ID</th>
                    <th className="text-center">EMAIL</th>
                    <th className="text-center">DESIGNATION</th>
                    <th className="text-center">PERFORMANCE</th>
                    <th className="text-center">ACTION</th>
                  </tr>
                </thead>
                <tbody>
                  {employeeList?.map((employe, index) => (
                    <tr key={index}>
                      <th className="text-center" scope="row">
                        {index + 1}
                      </th>
                      <td>{employe?.EmployeeName}</td>
                      <td className="text-center">{employe?.EmployeeId}</td>
                      <td className="text-center">{employe?.Email}</td>
                      <td className="text-center">{employe?.Designation}</td>
                      <td className="text-center">{employe?.Performance}</td>
                      <td className="text-center">
                        {/* 👁 View */}
                        <i
                          className="fa-solid fa-eye p-0 pointer text-primary"
                          onClick={() => handleView(employe.EmployeeId)}
                        ></i>

                        {/* ✏ Edit */}
                        
                        <i
                          className="fa-solid fa-pen-to-square p-2 pointer text-success"
                          onClick={() => handleEdit(employe.EmployeeId)}
                          
                        ></i>

                        {/* 🗑 Delete */}
                        <i
                          className="fa-solid fa-trash p-3 pointer text-danger "
                          onClick={() => handleDelete(employe.EmployeeId)}
                          
                        ></i>

                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListEmp;

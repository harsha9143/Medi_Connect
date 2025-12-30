import { useNavigate } from "react-router-dom";

function User() {
  const navigate = useNavigate();

  // Dummy data (replace with API response later)
  const patient = {
    name: "Harshavardhan",
    email: "harsha@test.com",
    phone: "9876543210",
    gender: "Male",
    age: 23,
  };

  const handleLogout = () => {
    // clear token if stored
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow-lg border-0 rounded-4">
            <div className="card-body p-4">
              {/* Header */}
              <div className="d-flex align-items-center gap-4 mb-4">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                  alt="Patient Avatar"
                  width="90"
                  className="rounded-circle border"
                />
                <div>
                  <h3 className="mb-0 fw-bold">{patient.name}</h3>
                  <span className="text-muted">Patient Profile</span>
                </div>
              </div>

              <hr />

              {/* Profile Details */}
              <div className="row g-4 mt-1">
                <div className="col-md-6">
                  <div className="p-3 bg-light rounded">
                    <small className="text-muted">Email</small>
                    <p className="mb-0 fw-semibold">{patient.email}</p>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="p-3 bg-light rounded">
                    <small className="text-muted">Mobile</small>
                    <p className="mb-0 fw-semibold">{patient.phone}</p>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="p-3 bg-light rounded">
                    <small className="text-muted">Gender</small>
                    <p className="mb-0 fw-semibold">{patient.gender}</p>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="p-3 bg-light rounded">
                    <small className="text-muted">Age</small>
                    <p className="mb-0 fw-semibold">{patient.age} years</p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="d-flex justify-content-end gap-3 mt-4">
                <button className="btn btn-outline-success px-4">
                  Edit Profile
                </button>
                <button className="btn btn-danger px-4" onClick={handleLogout}>
                  Logout
                </button>
              </div>
            </div>
          </div>

          {/* Footer */}
          <p className="text-center text-muted mt-4">© 2025 Aarogya Connect</p>
        </div>
      </div>
    </div>
  );
}

export default User;

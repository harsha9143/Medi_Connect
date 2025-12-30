import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function DoctorSignup() {
  const name = useRef();
  const email = useRef();
  const phone = useRef();
  const specialization = useRef();
  const hospital = useRef();
  const password = useRef();
  const confirmPassword = useRef();

  const [comment, setComment] = useState("");
  const [color, setColor] = useState("");
  const navigate = useNavigate();

  const handleOnSubmit = async (e) => {
    e.preventDefault();

    const doctorSignup = await fetch(
      `${import.meta.env.VITE_API_URL}/doctor-sign-up`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.current.value,
          email: email.current.value,
          phone: phone.current.value,
          specialization: specialization.current.value,
          hospital: hospital.current.value,
          password: password.current.value,
          confirmPassword: confirmPassword.current.value,
        }),
      }
    );

    const doctorSignupData = await doctorSignup.json();
    setComment(doctorSignupData.message);

    if (doctorSignup.status === 201) {
      setColor("text-success");
      setTimeout(() => {
        navigate("/login");
      }, 1000);
    } else {
      setColor("text-danger");
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div className="row w-100 justify-content-center">
        <div className="col-md-7 col-lg-6">
          <div className="card shadow border-0">
            <div className="card-body p-4">
              {/* Header */}
              <h3 className="text-center fw-bold mb-2">Doctor Registration</h3>
              <p className="text-center text-muted mb-4">
                Join Aarogya Connect and connect with patients
              </p>

              {/* Doctor Signup Form */}
              <form onSubmit={handleOnSubmit}>
                <div className="mb-3">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Dr. Full Name"
                    ref={name}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Email Address</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter email"
                    ref={email}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Mobile Number</label>
                  <input
                    type="tel"
                    className="form-control"
                    placeholder="Enter mobile number"
                    ref={phone}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Specialization</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. Cardiologist, Dentist"
                    ref={specialization}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Hospital / Clinic Name</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Hospital or Clinic Name"
                    ref={hospital}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Create password"
                    ref={password}
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label">Confirm Password</label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Confirm password"
                    ref={confirmPassword}
                  />
                </div>

                <button type="submit" className="btn btn-success w-100 mb-3">
                  Register as Doctor
                </button>
              </form>

              {/* Candidate Signup Link */}
              <div className="text-center">
                <p className="mb-0">
                  Not a doctor?{" "}
                  <Link
                    to="/candidate-sign-up"
                    className="fw-semibold text-success text-decoration-none"
                  >
                    Register here
                  </Link>
                </p>
                <p className="mb-0">
                  Login to your account{" "}
                  <Link
                    to="/login"
                    className="fw-semibold text-success text-decoration-none"
                  >
                    Login
                  </Link>
                </p>
              </div>
              <p className={color}>{comment}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DoctorSignup;

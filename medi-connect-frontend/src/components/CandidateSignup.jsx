import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function CandidateSignup() {
  const name = useRef();
  const email = useRef();
  const phone = useRef();
  const password = useRef();
  const confirmPassword = useRef();

  const navigate = useNavigate();

  const [comment, setComment] = useState("");
  const [color, setColor] = useState("");

  const handleOnSubmit = async (e) => {
    e.preventDefault();

    if (
      !name.current.value ||
      !email.current.value ||
      !phone.current.value ||
      !password.current.value ||
      !confirmPassword.current.value
    ) {
      setComment("All fields are required");
      setColor("text-danger");
      return;
    }

    const userSignup = await fetch(
      `${import.meta.env.VITE_API_URL}/user-sign-up`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.current.value,
          email: email.current.value,
          phone: phone.current.value,
          password: password.current.value,
          confirmPassword: confirmPassword.current.value,
        }),
      }
    );

    const userSignupData = await userSignup.json();
    setComment(userSignupData.message);

    if (userSignup.status === 201) {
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
        <div className="col-md-6 col-lg-5">
          <div className="card shadow border-0">
            <div className="card-body p-4">
              {/* Header */}
              <h3 className="text-center fw-bold mb-2">Patient Sign Up</h3>
              <p className="text-center text-muted mb-4">
                Create your Aarogya Connect account
              </p>

              {/* Signup Form */}
              <form onSubmit={handleOnSubmit}>
                <div className="mb-3">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter your full name"
                    ref={name}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Email Address</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter your email"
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
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Create a password"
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
                  Create Account
                </button>
              </form>

              {/* Doctor Signup Link */}
              <div className="text-center">
                <p className="mb-0">
                  Are you a doctor?{" "}
                  <Link
                    to="/doctor-sign-up"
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

export default CandidateSignup;

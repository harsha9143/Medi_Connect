import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router";

function Login() {
  const email = useRef();
  const password = useRef();
  const role = useRef();

  const [comment, setComment] = useState("");
  const [color, setColor] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const loginUser = await fetch(`${import.meta.env.VITE_API_URL}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password, role }),
    });
    const loginUserData = await loginUser.json();
    setComment(loginUserData.message);

    if (loginUser.status === 200) {
      setColor("text-success");
      localStorage.setItem("token", loginUserData.token);
      setTimeout(() => {
        role === "doctor" ? navigate("/doctor") : navigate("/user");
      }, 1000);
    } else {
      setColor("text-danger");
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div className="row w-100 justify-content-center">
        <div className="col-md-5 col-lg-4">
          <div className="card shadow border-0">
            <div className="card-body p-4">
              {/* Header */}
              <h3 className="text-center fw-bold mb-2">
                Login to Aarogya Connect
              </h3>
              <p className="text-center text-muted mb-4">
                Access your healthcare dashboard
              </p>

              {/* Login Form */}
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder="Enter email"
                    ref={email}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    name="password"
                    className="form-control"
                    placeholder="Enter password"
                    ref={password}
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label">Login As</label>
                  <select name="role" className="form-select" ref={role}>
                    <option value="patient">Patient</option>
                    <option value="doctor">Doctor</option>
                  </select>
                </div>

                <button type="submit" className="btn btn-success w-100 mb-3">
                  Login
                </button>
              </form>

              {/* Footer Links */}
              <div className="text-center">
                <p className="mb-1">
                  New here?{" "}
                  <Link
                    to="/candidate-sign-up"
                    className="text-success fw-semibold"
                  >
                    Create an account
                  </Link>
                </p>
                <p className="mb-0">
                  Forgot password?{" "}
                  <a
                    href="/forgot-password"
                    className="text-success fw-semibold"
                  >
                    Reset
                  </a>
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

export default Login;

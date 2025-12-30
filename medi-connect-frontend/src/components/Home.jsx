import { Link } from "react-router";

function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="bg-success text-light py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h1 className="fw-bold mb-3">Aarogya Connect</h1>
              <p className="lead">
                A digital healthcare platform that connects patients with
                trusted doctors. Book appointments, chat securely, and manage
                healthcare effortlessly.
              </p>
              <div className="mt-4">
                <a href="/doctors" className="btn btn-light btn-lg me-3">
                  Find Doctors
                </a>
                <a
                  href="/candidate-sign-up"
                  className="btn btn-outline-light btn-lg"
                >
                  Get Started
                </a>
              </div>
            </div>

            <div className="col-md-6 text-center mt-4 mt-md-0">
              <img
                src="https://cdn-icons-png.flaticon.com/512/387/387561.png"
                alt="Healthcare"
                className="img-fluid"
                style={{ maxHeight: "320px" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="py-5 bg-light">
        <div className="container">
          <h2 className="text-center fw-bold mb-5">
            Why Choose Aarogya Connect?
          </h2>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 shadow-sm border-0">
                <div className="card-body text-center">
                  <h5 className="card-title fw-bold">Doctor Discovery</h5>
                  <p className="card-text">
                    Find verified doctors by specialization and availability.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 shadow-sm border-0">
                <div className="card-body text-center">
                  <h5 className="card-title fw-bold">Easy Appointments</h5>
                  <p className="card-text">
                    Book and manage appointments with just a few clicks.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 shadow-sm border-0">
                <div className="card-body text-center">
                  <h5 className="card-title fw-bold">Secure Chat</h5>
                  <p className="card-text">
                    Communicate securely with doctors through real-time chat.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-5">
        <div className="container">
          <h2 className="text-center fw-bold mb-5">How It Works</h2>

          <div className="row text-center">
            <div className="col-md-4">
              <h5 className="fw-bold">1. Register</h5>
              <p>Create an account as a patient or doctor.</p>
            </div>
            <div className="col-md-4">
              <h5 className="fw-bold">2. Connect</h5>
              <p>Book appointments or start secure chats.</p>
            </div>
            <div className="col-md-4">
              <h5 className="fw-bold">3. Care</h5>
              <p>Get timely medical advice and follow-ups.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="bg-success text-light py-5">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-6">
              <div className="card bg-light text-dark h-100 shadow">
                <div className="card-body">
                  <h4 className="fw-bold">For Patients</h4>
                  <p>
                    Book appointments, follow doctors, and manage your health
                    digitally.
                  </p>
                  <Link to="/candidate-sign-up" className="btn btn-success">
                    Join as Patient
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="card bg-light text-dark h-100 shadow">
                <div className="card-body">
                  <h4 className="fw-bold">For Doctors</h4>
                  <p>
                    Connect with patients, manage appointments, and grow your
                    practice.
                  </p>
                  <Link to="/doctor-sign-up" className="btn btn-success">
                    Join as Doctor
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-dark text-light py-3">
        <div className="container text-center">
          <small>
            © {new Date().getFullYear()} Aarogya Connect. All rights reserved.
          </small>
        </div>
      </footer>
    </>
  );
}

export default Home;

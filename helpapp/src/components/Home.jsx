import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";
import "./Home.css";

const Home = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const { login, isLoggedIn } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await fetch(
        "http://localhost:8080/api/auth/login",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Invalid email or password");
        return;
      }

      // ✅ GLOBAL AUTH LOGIN
      login(data.token, data.role || "USER");

      setEmail("");
      setPassword("");

      // ✅ Close modal
      const modalEl = document.getElementById("loginModalHome");
      if (window.bootstrap && modalEl) {
        window.bootstrap.Modal.getOrCreateInstance(modalEl).hide();
      }

      document.body.classList.remove("modal-open");
      document.querySelectorAll(".modal-backdrop").forEach(b => b.remove());

      navigate("/dashboard");
    } catch {
      setError("Backend server not reachable");
    }
  };

  return (
    <>
      <div className="container-fluid py-5">
        <div className="container text-center">
          <h1 className="fw-bold mb-2">
            Find or Offer Help in Your Neighborhood
          </h1>
          <p className="text-muted mb-4">
            Connect with nearby people for short-term help and build stronger
            communities.
          </p>
<div className="mb-5">
  <button
    className="btn btn-lg home-btn home-btn-primary me-3"
    data-bs-toggle={!isLoggedIn ? "modal" : undefined}
    data-bs-target="#loginModalHome"
    onClick={() => isLoggedIn && navigate("/dashboard")}
  >
    Request Help
  </button>

  <button
    className="btn btn-lg home-btn home-btn-secondary"
    data-bs-toggle={!isLoggedIn ? "modal" : undefined}
    data-bs-target="#loginModalHome"
    onClick={() => isLoggedIn && navigate("/dashboard")}
  >
    Offer Help
  </button>
</div>
         
          <div className="row justify-content-center">
  <div className="col-md-3">
    <div className="card home-card">
      <div className="card-body">
        <h5 className="card-title">Need Help?</h5>
        <p className="card-text">
          Post a request and get help from people nearby.
        </p>
      </div>
    </div>
  </div>

  <div className="col-md-3">
    <div className="card home-card">
      <div className="card-body">
        <h5 className="card-title">Want to Help?</h5>
        <p className="card-text">
          Support your local community by accepting requests.
        </p>
      </div>
    </div>
  </div>

  <div className="col-md-3">
    <div className="card home-card">
      <div className="card-body">
        <h5 className="card-title">Build Trust</h5>
        <p className="card-text">
          Rate and review users after task completion.
        </p>
      </div>
    </div>
  </div>
</div>

          
        </div>
      </div>

      {/* LOGIN MODAL */}
      <div className="modal fade" id="loginModalHome" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title fw-bold">
                Login first to use the features
              </h5>
              <button className="btn-close" data-bs-dismiss="modal"></button>
            </div>

            <div className="modal-body">
              <form onSubmit={handleLogin}>
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    className="form-control"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                {error && (
                  <div className="text-danger text-center mb-2">
                    {error}
                  </div>
                )}

                <button type="submit" className="btn btn-primary w-100">
                  Log in
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
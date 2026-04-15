import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";
import "./Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();
  const { isLoggedIn, login, logout } = useAuth();
  

  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [resendTimer, setResendTimer] = useState(30);
const [canResend, setCanResend] = useState(false);

  const [signupData, setSignupData] = useState({
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
  area: "",
  city: ""
});


  /* ================= LOGOUT ================= */
  const handleLogout = () => {
    const offcanvasEl = document.getElementById("userMenu");
    const confirmLogout=window.confirm("Are you sure want to logout");
    if(!confirmLogout) return;
    
    if (window.bootstrap && offcanvasEl) {
      window.bootstrap.Offcanvas.getOrCreateInstance(offcanvasEl).hide();
    }
    logout();
    navigate("/");
  };

  /* ================= MODAL UTIL ================= */
  const closeLoginModal = () => {
    const modalEl = document.getElementById("loginModal");
    if (window.bootstrap && modalEl) {
      window.bootstrap.Modal.getOrCreateInstance(modalEl).hide();
    }
    document.body.classList.remove("modal-open");
    document.querySelectorAll(".modal-backdrop").forEach((b) => b.remove());
  };

  /* ================= LOGIN ================= */
  const handleLogin = async (e) => {
  e.preventDefault();
  setError("");

  try {
    const res = await fetch("http://localhost:8080/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.error || "Invalid credentials");
      return;
    }

    login(data.token, data.role);
    closeLoginModal();

    if (data.role === "ADMIN") {
      navigate("/admin-dashboard");
    } else {
      navigate("/dashboard");
    }

  } catch {
    setError("Backend server not reachable");
  }
};

 
  const [signupStep, setSignupStep] = useState("FORM"); // FORM | OTP
const [otp, setOtp] = useState("");
const [signupMsg, setSignupMsg] = useState("");

const handleSendOtp = async (e) => {
  e.preventDefault();
  
if (signupData.password !== signupData.confirmPassword) {
    setSignupMsg("❌ Passwords do not match");
    return;
  }

  // ✅ Clear old messages
  setSignupMsg("");

  setSignupMsg("");

  try {
    const res = await fetch(
      "http://localhost:8080/api/auth/send-signup-otp",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: signupData.email })
      }
    );

    const data = await res.json();
    if (!res.ok) {
      setSignupMsg(data.error || "Failed to send OTP");
      return;
    }

    setSignupStep("OTP");
    setSignupMsg("OTP sent to your email ✅");

    setCanResend(false);
    setResendTimer(30);

    const interval = setInterval(() => {
      setResendTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setCanResend(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

  } catch {
    setSignupMsg("Server not reachable");
  }
};
const handleResendOtp = async () => {
  setSignupMsg("");

  try {
    const res = await fetch(
      "http://localhost:8080/api/auth/resend-signup-otp",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: signupData.email })
      }
    );

    const data = await res.json();
    if (!res.ok) {
      setSignupMsg(data.error || "Failed to resend OTP");
      return;
    }

    setSignupMsg("OTP resent ✅");
    setCanResend(false);
    setResendTimer(30);

    const interval = setInterval(() => {
      setResendTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setCanResend(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

  } catch {
    setSignupMsg("Server not reachable");
  }
};
const handleVerifyOtp = async (e) => {
  e.preventDefault();
  setSignupMsg("");

  const payload = {
    name: signupData.name,
    email: signupData.email,
    password: signupData.password,
    area: signupData.area,
    city: signupData.city,
    otp
  };

  try {
    const res = await fetch(
      "http://localhost:8080/api/auth/verify-signup-otp",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      }
    );

    const resetSignupForm = () => {
  setSignupStep("FORM");
  setOtp("");
  setSignupMsg("");
  setResendTimer(30);
  setCanResend(false);

  setSignupData({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    area: "",
    city: ""
  });

  const modalEl = document.getElementById("signupModal");
  if (window.bootstrap && modalEl) {
    window.bootstrap.Modal.getOrCreateInstance(modalEl).hide();
  }
};

    const data = await res.json();
    if (!res.ok) {
      setSignupMsg(data.error || "OTP verification failed");
      return;
    }

    alert("Account created successfully ✅");

    resetSignupForm();   // ✅ add this
  } catch {
    setSignupMsg("Server not reachable");
  }
};



  /* ================= SIGNUP ================= */
  const handleSignupChange = (e) => {
    setSignupData({ ...signupData, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    const res = await fetch("http://localhost:8080/api/auth/signin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(signupData)
    });

    res.ok
      ? alert("Account created successfully ✅")
      : alert("Signup failed ❌");
  };

  /* ================= UI ================= */
  return (
    <>
      {/* ================= TOP NAV ================= */}
      <nav
  className="d-flex align-items-center justify-content-between px-4 mx-3 mt-3"
  style={{
  height: "84px",
  background: "linear-gradient(135deg, #8B5CF6, #EC4899)", // ✅ purple → pink
  borderRadius: "24px",
  border: "1px solid #E5E7EB",
  boxShadow: "0 8px 24px rgba(0, 0, 0, 0.06)"
}}
>
     

        {/* BRAND */}
        <h4
          className="mb-0"
          style={{ cursor: "pointer", fontWeight: 800}}
          onClick={() => navigate("/")}
        >
          LocalHelp
        </h4>

        

        {/* ACTIONS */}
        <div>
          {!isLoggedIn ? (
            <>
              <button
  className="btn btn-outline-dark me-2"
  style={{
    borderRadius: "20px",
    padding: "8px 18px"
  }}
  data-bs-toggle="modal"
  data-bs-target="#loginModal"
>
  Log in
</button>

<button
  className="btn btn-outline-dark"
  style={{
    borderRadius: "20px",
    padding: "8px 18px"
  }}
  data-bs-toggle="modal"
  data-bs-target="#signupModal"
>
  Sign up
</button>
            </>
          ) : (
            <button
              className="btn btn-outline-dark"
              data-bs-toggle="offcanvas"
              data-bs-target="#userMenu"
              style={{
    borderRadius: "20px",
    padding: "8px 18px"
  }}
            >
              ☰
            </button>
          )}
        </div>
      </nav>

      
      {/* SIGN UP MODAL */}
      <div className="modal fade" id="signupModal" tabIndex="-1">
  <div className="modal-dialog modal-dialog-centered">
    <div className="modal-content">

      {/* Header */}
      <div className="modal-header">
        <h5 className="modal-title">Create Account</h5>
        <button className="btn-close" data-bs-dismiss="modal"></button>
      </div>

      {/* Body */}
      <div className="modal-body">
        <form onSubmit={signupStep === "FORM" ? handleSendOtp : handleVerifyOtp}>

          {/* Full Name */}
          <div className="mb-3">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              className="form-control"
              name="name"
              value={signupData.name}
              onChange={handleSignupChange}
              placeholder="Your full name"
              required
            />
          </div>

          {/* Email */}
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              name="email"
              value={signupData.email}
              onChange={handleSignupChange}
              placeholder="you@example.com"
              required
            />
            
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              name="password"
              value={signupData.password}
              onChange={handleSignupChange}
              placeholder="Create a secure password"
              required
            />
          </div>
          
{/* Confirm Password */}
<div className="mb-3">
  <label className="form-label">Confirm Password</label>
  <input
    type="password"
    className="form-control"
    name="confirmPassword"
    value={signupData.confirmPassword}
    onChange={handleSignupChange}
    placeholder="Re-enter your password"
    required
  />
</div>
{signupData.confirmPassword &&
 signupData.password === signupData.confirmPassword && (
  <small className="text-success">Passwords match ✅</small>
)}
{signupData.confirmPassword &&
 signupData.password !== signupData.confirmPassword && (
  <small className="text-danger">
    Passwords do not match
  </small>
)}

          {/* Area / Neighborhood */}
          <div className="mb-3">
            <label className="form-label">Area / Neighborhood</label>
            <input
              type="text"
              className="form-control"
              name="area"
              value={signupData.area}
              onChange={handleSignupChange}
              placeholder="Eg: Anna Nagar"
              required
            />
          </div>

          {/* City */}
          <div className="mb-3">
            <label className="form-label">City</label>
            <input
              type="text"
              className="form-control"
              name="city"
              value={signupData.city}
              onChange={handleSignupChange}
              placeholder="Eg: Chennai"
              required
            />
            
          </div>

          {/* Info / OTP Status */}
          {signupMsg && (
            <p className="text-center text-info">{signupMsg}</p>
          )}

          {/* OTP Section */}
          {signupStep === "OTP" && (
            <>
              <div className="mb-3">
                <label className="form-label">Enter OTP</label>
                <input
                  type="text"
                  className="form-control"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="Enter 6-digit OTP"
                  required
                />
              </div>

              <div className="text-center mb-2">
                {!canResend ? (
                  <small className="text-muted">
                    Resend OTP in {resendTimer}s
                  </small>
                ) : (
                  <button
                    type="button"
                    className="btn btn-link p-0"
                    onClick={handleResendOtp}
                  >
                    Resend OTP
                  </button>
                )}
              </div>
            </>
          )}

          {/* Submit */}
          <button type="submit" className="btn btn-success w-100">
            {signupStep === "FORM"
              ? "Send OTP"
              : "Verify OTP & Create Account"}
          </button>

          {/* Trust Note */}
          {signupStep === "FORM" && (
            <div className="text-center mt-2">
              
            </div>
          )}

        </form>
      </div>

    </div>
  </div>
</div>


      {/* LOGIN MODAL */}
      <div className="modal fade" id="loginModal" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Login</h5>
              <button className="btn-close" data-bs-dismiss="modal"></button>
            </div>

            <div className="modal-body">
              <form onSubmit={handleLogin}>
  <label className="form-label">Email</label>
  <input
    className="form-control mb-3"
    placeholder="Email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    required
  />

  <label className="form-label">Password</label>
  <input
    type="password"
    className="form-control mb-3"
    placeholder="Password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    required
  />

  {error && (
    <p className="text-danger text-center">{error}</p>
  )}

  <button className="btn btn-primary w-100">
    Login
  </button>
</form>
              

              
            </div>
          </div>
        </div>
      </div>

      {/* OFFCANVAS */}
      <div className="offcanvas offcanvas-end" id="userMenu">
        <div className="offcanvas-header">
          <h5>User Menu</h5>
          <button className="btn-close" data-bs-dismiss="offcanvas"></button>
        </div>

        <ul className="list-group list-group-flush">
          <li className="list-group-item" onClick={() => navigate("/")}>🏠 Home</li>
          <li className="list-group-item" onClick={() => navigate("/dashboard")}>🆘 Help</li>
          <li className="list-group-item" onClick={() => navigate("/profile")}>👤 Profile</li>
          <li className="list-group-item text-danger" onClick={handleLogout}>🚪 Logout</li>
        </ul>
      </div>
    </>
  );
};

export default Navbar;
import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";
import login from "../css/login.module.css";

const Admin_login = () => {
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false); // ✅ Loading state
  const navigate = useNavigate();

  const handlelogin = async () => {
    setError("");
    setLoading(true); // ✅ Start loading
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/admin"); // redirect after login
    } catch (err) {
      setError("Invalid email or password");
    } finally {
      setLoading(false); // ✅ Stop loading
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card shadow p-4" style={{ maxWidth: "400px", width: "100%" }}>
        <div className="card-body">
          <h3 className={`text-center mb-4 ${login.heading}`}>Admin Login</h3>
            {error && <p className="text-danger text-center">{error}</p>}

          <form
            className="d-flex flex-column gap-4"
            onSubmit={(e) => {
              e.preventDefault();
              handlelogin();
            }}
          >
            <div>
              <label htmlFor="email_id" className="form-label">
                Email
              </label>
              <input
                type="email"
                id="email_id"
                className="form-control"
                placeholder="Enter email"
                onChange={(e) => setemail(e.target.value)}
                disabled={loading}
              />
            </div>

            <div>
              <label htmlFor="password" className="form-label">
                Password
              </label>
              <input
                type="password"
                id="password"
                className="form-control"
                placeholder="Enter password"
                onChange={(e) => setpassword(e.target.value)}
                disabled={loading}
              />
            </div>
            <div className="text-center">
              <button
                type="submit"
                className="btn btn-primary w-100 d-flex justify-content-center align-items-center gap-2"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span
                      className="spinner-border spinner-border-sm"
                      role="status"
                      aria-hidden="true"
                    ></span>
                    <span>Checking...</span>
                  </>
                ) : (
                  "Login"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Admin_login;

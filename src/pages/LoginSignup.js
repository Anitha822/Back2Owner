import React, { useState, useEffect, useCallback } from "react";
import { Tab, Tabs, Form, Button, Alert, Spinner } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

// Google Identity Services requires you to add their script to index.html:
// <script src="https://accounts.google.com/gsi/client" async defer></script>

const CLIENT_ID = "YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com";

const LoginSignup = () => {
  const [key, setKey] = useState("login");
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [signupData, setSignupData] = useState({ name: "", email: "", password: "" });
  const [otpPhone, setOtpPhone] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");
  const [loadingOtp, setLoadingOtp] = useState(false);
  const navigate = useNavigate();

  // Login and Signup input handlers
  const handleLoginChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  const handleSignupChange = (e) => {
    setSignupData({ ...signupData, [e.target.name]: e.target.value });
  };

  // Login submit
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setMessage(`Logged in with email: ${loginData.email}`);
    setTimeout(() => navigate("/"), 1000);
  };

  // Signup submit
  const handleSignupSubmit = (e) => {
    e.preventDefault();
    setMessage(`Account created for: ${signupData.name}`);
    setTimeout(() => navigate("/"), 1000);
  };

  // OTP Handlers
  const handleSendOtp = (e) => {
    e.preventDefault();
    if (!otpPhone.match(/^\d{10}$/)) {
      setMessage("Please enter a valid 10-digit phone number.");
      return;
    }
    setLoadingOtp(true);
    setTimeout(() => {
      setOtpSent(true);
      setLoadingOtp(false);
      setMessage("OTP sent! Please check your phone.");
    }, 1500);
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (otp === "123456") {
      setMessage("Phone number verified successfully! Logging you in...");
      setTimeout(() => navigate("/"), 1000);
    } else {
      setMessage("Invalid OTP. Please try again.");
    }
  };

  // Memoized Google sign-in callback to avoid unnecessary reruns of useEffect
  const handleGoogleResponse = useCallback(
    (response) => {
      // response.credential is a JWT token - decode or send to backend here
      setMessage("Google sign-in successful!");
      setTimeout(() => navigate("/"), 1000);
    },
    [navigate]
  );

  // Google sign-in button initialization
  useEffect(() => {
    if (window.google) {
      window.google.accounts.id.initialize({
        client_id: CLIENT_ID,
        callback: handleGoogleResponse,
      });
      window.google.accounts.id.renderButton(
        document.getElementById("googleSignInDiv"),
        { theme: "outline", size: "large", width: "100%" }
      );
    }
  }, [handleGoogleResponse]);

  return (
    <div className="container mt-5" style={{ maxWidth: "500px" }}>
      <h2 className="text-center mb-4">Login / Signup</h2>
      {message && <Alert variant="info">{message}</Alert>}

      <Tabs id="login-signup-tabs" activeKey={key} onSelect={(k) => setKey(k)} className="mb-3">
        {/* EMAIL LOGIN */}
        <Tab eventKey="login" title="Login">
          <Form onSubmit={handleLoginSubmit}>
            <Form.Group className="mb-3" controlId="loginEmail">
              <Form.Label>Email address</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={loginData.email}
                onChange={handleLoginChange}
                placeholder="Enter email"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="loginPassword">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                name="password"
                value={loginData.password}
                onChange={handleLoginChange}
                placeholder="Password"
                required
              />
            </Form.Group>

            <Button variant="primary" type="submit" className="w-100 mb-3">
              Login
            </Button>
          </Form>
          <div id="googleSignInDiv" style={{ marginTop: "1rem" }}></div>
        </Tab>

        {/* EMAIL SIGNUP */}
        <Tab eventKey="signup" title="Signup">
          <Form onSubmit={handleSignupSubmit}>
            <Form.Group className="mb-3" controlId="signupName">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={signupData.name}
                onChange={handleSignupChange}
                placeholder="Enter name"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="signupEmail">
              <Form.Label>Email address</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={signupData.email}
                onChange={handleSignupChange}
                placeholder="Enter email"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="signupPassword">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                name="password"
                value={signupData.password}
                onChange={handleSignupChange}
                placeholder="Password"
                required
              />
            </Form.Group>

            <Button variant="success" type="submit" className="w-100">
              Signup
            </Button>
          </Form>
          <div id="googleSignInDiv" style={{ marginTop: "1rem" }}></div>
        </Tab>

        {/* OTP LOGIN/SIGNUP */}
        <Tab eventKey="otp" title="Login / Signup with OTP">
          {!otpSent ? (
            <Form onSubmit={handleSendOtp}>
              <Form.Group className="mb-3" controlId="otpPhone">
                <Form.Label>Phone Number</Form.Label>
                <Form.Control
                  type="tel"
                  value={otpPhone}
                  onChange={(e) => setOtpPhone(e.target.value)}
                  placeholder="Enter 10-digit phone number"
                  required
                />
              </Form.Group>
              <Button variant="primary" type="submit" disabled={loadingOtp} className="w-100">
                {loadingOtp ? (
                  <>
                    Sending OTP... <Spinner animation="border" size="sm" />
                  </>
                ) : (
                  "Send OTP"
                )}
              </Button>
            </Form>
          ) : (
            <Form onSubmit={handleVerifyOtp}>
              <Form.Group className="mb-3" controlId="otpInput">
                <Form.Label>Enter OTP</Form.Label>
                <Form.Control
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="Enter OTP"
                  required
                />
              </Form.Group>
              <Button variant="success" type="submit" className="w-100">
                Verify OTP
              </Button>
            </Form>
          )}
        </Tab>
      </Tabs>
    </div>
  );
};

export default LoginSignup;


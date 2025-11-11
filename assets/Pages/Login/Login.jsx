// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "./login.css";

// const Login = () => {
//   const navigate = useNavigate();
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [message, setMessage] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (!email || !password) {
//       alert("Zəhmət olmasa bütün sahələri doldurun!");
//       return;
//     }

//     const users = JSON.parse(localStorage.getItem("users")) || [];
//     const user = users.find(
//       (user) => user.email === email && user.password === password
//     );

//     if (user) {
//       // ✅ Login uğurlu
//       localStorage.setItem("isLoggedIn", "true"); // <-- ƏSAS HƏLL
//       navigate("/"); // Home səhifəsinə yönləndir
//       setEmail("");
//       setPassword("");
//     } else {
//       setMessage("Email və ya şifrə yanlışdır!");
//     }
//   };

//   return (
//     <div className="login-container">
//       <form className="login-form" onSubmit={handleSubmit}>
//         <h2>Login</h2>
//         {message && <p className="message">{message}</p>}
//         <label>Email:</label>
//         <input
//           type="email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//         />
//         <label>Password:</label>
//         <input
//           type="password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//         />
//         <button type="submit">Login</button>
//       </form>
//     </div>
//   );
// };

// export default Login;

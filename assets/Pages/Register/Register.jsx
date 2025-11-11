// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "./register.css";

// const Registration = () => {
//   const navigate = useNavigate();
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [message, setMessage] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (!name || !email || !password) {
//       alert("Zəhmət olmasa bütün sahələri doldurun!");
//       return;
//     }

//     const users = JSON.parse(localStorage.getItem("users")) || [];
//     const emailExists = users.find((user) => user.email === email);

//     if (emailExists) {
//       setMessage("Bu email artıq qeydiyyatdan keçib!");
//       return;
//     }

//     const newUser = { name, email, password };
//     users.push(newUser);
//     localStorage.setItem("users", JSON.stringify(users));

//     // ✅ Qeydiyyat uğurlu → istifadəçini MainPage-ə yönləndir
//     localStorage.setItem("isLoggedIn", "true");
//     navigate("/");

//     setName("");
//     setEmail("");
//     setPassword("");
//   };

//   return (
//     <div className="register-container">
//       <form className="register-form" onSubmit={handleSubmit}>
//         <h2>Register</h2>
//         {message && <p className="message">{message}</p>}
//         <label>Name:</label>
//         <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
//         <label>Email:</label>
//         <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
//         <label>Password:</label>
//         <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
//         <button type="submit">Register</button>
//       </form>
//     </div>
//   );
// };

// // 🔹 Bax indi BURADA export olunur
// export default Registration;

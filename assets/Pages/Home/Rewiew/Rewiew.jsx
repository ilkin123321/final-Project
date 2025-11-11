import React, { useState, useEffect } from "react";

const ReviewSection = () => {
  const [reviews, setReviews] = useState([]);
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const savedReviews = JSON.parse(localStorage.getItem("reviews"));
    if (savedReviews) setReviews(savedReviews);
  }, []);

  useEffect(() => {
    localStorage.setItem("reviews", JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleAddReview = (e) => {
    e.preventDefault();
    if (name.trim() === "" || text.trim() === "") return alert("Boş saxlama!");

    const newReview = {
      id: Date.now(),
      name,
      text,
      date: new Date().toLocaleString(),
    };

    setReviews([newReview, ...reviews]);
    setName("");
    setText("");
  };

  const handleDelete = (id) => {
    setReviews(reviews.filter((r) => r.id !== id));
  };

  
  let containerPadding, titleFontSize, inputFontSize, textareaFontSize, buttonFontSize, deleteFontSize;

  if (windowWidth <= 300) {
    containerPadding = "10px";
    titleFontSize = "16px";
    inputFontSize = "12px";
    textareaFontSize = "12px";
    buttonFontSize = "12px";
    deleteFontSize = "10px";
  } else if (windowWidth <= 600) {
    containerPadding = "15px";
    titleFontSize = "20px";
    inputFontSize = "14px";
    textareaFontSize = "14px";
    buttonFontSize = "14px";
    deleteFontSize = "12px";
  } else if (windowWidth <= 900) {
    containerPadding = "18px";
    titleFontSize = "22px";
    inputFontSize = "15px";
    textareaFontSize = "15px";
    buttonFontSize = "15px";
    deleteFontSize = "13px";
  } else {
    containerPadding = "20px";
    titleFontSize = "24px";
    inputFontSize = "16px";
    textareaFontSize = "16px";
    buttonFontSize = "16px";
    deleteFontSize = "14px";
  }

  const responsiveStyles = {
    container: {
      width: "90%",
      maxWidth: "700px",
      margin: "50px auto",
      padding: containerPadding,
      background: "#fff",
      borderRadius: "15px",
      boxShadow: "0 0 15px rgba(0,0,0,0.1)",
      boxSizing: "border-box",
    },
    title: {
      textAlign: "center",
      marginBottom: "20px",
      color: "#d32f2f",
      fontSize: titleFontSize,
    },
    form: {
      display: "flex",
      flexDirection: "column",
      gap: "10px",
    },
    input: {
      padding: "10px",
      borderRadius: "8px",
      border: "1px solid #ccc",
      fontSize: inputFontSize,
    },
    textarea: {
      padding: "10px",
      borderRadius: "8px",
      border: "1px solid #ccc",
      minHeight: "80px",
      fontSize: textareaFontSize,
    },
    button: {
      padding: "10px",
      borderRadius: "8px",
      border: "none",
      background: "#d32f2f",
      color: "#fff",
      cursor: "pointer",
      fontWeight: "bold",
      fontSize: buttonFontSize,
    },
    reviewList: {
      marginTop: "25px",
    },
    reviewCard: {
      background: "#f9f9f9",
      padding: "12px",
      borderRadius: "10px",
      marginBottom: "10px",
      border: "1px solid #eee",
    },
    deleteBtn: {
      background: "#ff4444",
      border: "none",
      color: "white",
      padding: "5px 10px",
      borderRadius: "6px",
      cursor: "pointer",
      fontSize: deleteFontSize,
      marginTop: "5px",
    },
  };

  return (
    <div style={responsiveStyles.container}>
      <h2 style={responsiveStyles.title}>💬 Rəy yaz</h2>

      <form onSubmit={handleAddReview} style={responsiveStyles.form}>
        <input
          type="text"
          placeholder="Adınızı yazın..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={responsiveStyles.input}
        />
        <textarea
          placeholder="Rəyinizi yazın..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={responsiveStyles.textarea}
        />
        <button type="submit" style={responsiveStyles.button}>Göndər</button>
      </form>

      <div style={responsiveStyles.reviewList}>
        {reviews.length === 0 ? (
          <p>Hələ rəy yoxdur. İlk sən yaz </p>
        ) : (
          reviews.map((r) => (
            <div key={r.id} style={responsiveStyles.reviewCard}>
              <div>
                <strong>{r.name}</strong> <span>({r.date})</span>
              </div>
              <p>{r.text}</p>
              <button
                onClick={() => handleDelete(r.id)}
                style={responsiveStyles.deleteBtn}
              >
                Sil
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ReviewSection;
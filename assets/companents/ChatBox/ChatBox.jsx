import React, { useState } from "react";
import "./ChatBox.css";

function ChatBox() {
  const [open, setOpen] = useState(false);

  return (
    <div className="chatbox">
      {open ? (
        <div className="chat-window">
          <button className="close-btn" onClick={() => setOpen(false)}>
            ✖
          </button>
          <p>
            Salam! Canlı dəstək hazırda aktiv deyil. <br />
            <strong>İş saatlarımız:</strong> Hər gün 09:00–21:00.
          </p>
          <p>
            İş saatlarımızda sənə sürətli geri dönüş etməyimiz üçün mesajını
            yazmağın kifayətdir.
          </p>

          <label>Ad:</label>
          <input type="text" placeholder="Adınızı daxil edin" />

          <label>E-mail:</label>
          <input type="email" placeholder="E-mail daxil edin" />

          <label>Mövzu:</label>
          <input type="text" placeholder="Mövzunu yazın" />

          <label>Mesaj:</label>
          <textarea placeholder="Mesajınızı yazın..."></textarea>

          <button className="send-btn">Mesajınızı göndərin</button>
        </div>
      ) : (
        <div className="chat-icon" onClick={() => setOpen(true)}>
          <img
            src="https://kontakt.az/static/version1761741182/frontend/Swissup/breeze-customized/az_Latn_AZ/images/consultation/lifechat-konsult.svg"
            alt="chat icon"
          />
        </div>
      )}
    </div>
  );
}

export default ChatBox;
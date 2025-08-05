import React, { useState } from "react";

const ONE =
  "https://images.pexels.com/photos/2249528/pexels-photo-2249528.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2";
const TWO =
  "https://images.pexels.com/photos/1061141/pexels-photo-1061141.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2";
const THREE =
  "https://images.pexels.com/photos/2249530/pexels-photo-2249530.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2";
const FOUR =
  "https://images.pexels.com/photos/1061139/pexels-photo-1061139.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2";
const FIVE =
  "https://images.pexels.com/photos/1010973/pexels-photo-1010973.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2";
const SIX =
  "https://images.pexels.com/photos/4772874/pexels-photo-4772874.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2";

function App() {
  return <Captcha />;
}

const Captcha = () => {
  // KODUNUZ BURAYA GELECEK
  const images = [
    { number: 1, url: "https://images.pexels.com/photos/2249528/pexels-photo-2249528.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" },
    { number: 2, url: "https://images.pexels.com/photos/1061141/pexels-photo-1061141.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" },
    { number: 3, url: "https://images.pexels.com/photos/2249530/pexels-photo-2249530.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" },
    { number: 4, url: "https://images.pexels.com/photos/1061139/pexels-photo-1061139.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" },
    { number: 5, url: "https://images.pexels.com/photos/1010973/pexels-photo-1010973.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" },
    { number: 6, url: "https://images.pexels.com/photos/4772874/pexels-photo-4772874.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" },
  ];

  const [showModal, setShowModal] = useState(false);
  const [targetNumber, setTargetNumber] = useState(null);

  const handleStartCaptcha = () => {
    const random = Math.floor(Math.random() * 6) + 1;
    setTargetNumber(random);
    setShowModal(true);
  };

  const handleImageClick = (clickedNumber) => {
    if (clickedNumber === targetNumber) {
      setShowModal(false);
      setTargetNumber(null);
    } else {
      alert("Yanlış seçim. Lütfen tekrar deneyin.");
    }
  };

  return (
    <div style={{ textAlign: "center", paddingTop: "40px" }}>
      <button onClick={handleStartCaptcha}>Ben robot değilim</button>

      {showModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 999,
          }}
        >
          <div
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "8px",
              maxWidth: "90%",
            }}
          >
            <h2>Lütfen "{targetNumber}" numaralı resmi seçin</h2>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
                marginTop: "20px",
                justifyContent: "center",
              }}
            >
              {images.map((img) => (
                <img
                  key={img.number}
                  src={img.url}
                  alt={`Image ${img.number}`}
                  style={{
                    width: "150px",
                    height: "100px",
                    cursor: "pointer",
                    objectFit: "cover",
                  }}
                  onClick={() => handleImageClick(img.number)}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default App;

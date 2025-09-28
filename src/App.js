import React, { useState } from "react";

function App() {
  const [activePage, setActivePage] = useState("Home");

  const navStyle = {
    display: "flex",
    gap: "20px",
    marginBottom: "20px",
    cursor: "pointer",
  };

  const pageStyle = {
    padding: "20px",
    border: "1px solid #ccc",
    borderRadius: "5px",
    fontFamily: "Arial",
  };

  const renderPage = () => {
    switch (activePage) {
      case "Home":
        return <h2>Welcome to Home</h2>;
      case "About":
        return <h2>About Us</h2>;
      case "Contact":
        return <h2>Contact Us</h2>;
      default:
        return <h2>Page Not Found</h2>;
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <nav style={navStyle}>
        <span onClick={() => setActivePage("Home")}>Home</span>
        <span onClick={() => setActivePage("About")}>About</span>
        <span onClick={() => setActivePage("Contact")}>Contact</span>
      </nav>

      <div style={pageStyle}>{renderPage()}</div>
    </div>
  );
}

export default App;

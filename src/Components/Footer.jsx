function Footer() {
  return (
    <footer
      style={{
        marginTop: "2rem",
        padding: "1.4rem 1rem",
        textAlign: "center",
        backgroundColor: "light pink",
        color: "#444",
        borderTop: "1px solid #eb7fbcff",
        fontFamily: "Poppins, sans-serif"
      }}
    >
      
      <div style={{ marginTop: "0.5rem", fontSize: "0.85rem", opacity: 0.7 }}>
        © {new Date().getFullYear()} PawDiary. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;

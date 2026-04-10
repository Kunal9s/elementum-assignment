import "./footer.css";

const Footer = () => {
  return (
    <>
      <section className="newsletter">
        <h2>
          Subscribe to <br /> our newsletter
        </h2>
        <p>To make your stay special and even more memorable</p>
        <button className="subscribe-btn">Subscribe Now</button>
      </section>

      <footer className="footer">
        <div className="footer-grid">
          <div className="footer-col">
            <h4>Company</h4>
            <a href="#">Home</a>
            <a href="#">Studio</a>
            <a href="#">Service</a>
            <a href="#">Blog</a>
          </div>
          <div className="footer-col">
            <h4>Terms & Policies</h4>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms & Conditions</a>
            <a href="#">Explore</a>
            <a href="#">Accessibility</a>
          </div>
          <div className="footer-col">
            <h4>Follow Us</h4>
            <a href="#">Instagram</a>
            <a href="#">LinkedIn</a>
            <a href="#">Youtube</a>
            <a href="#">Twitter</a>
          </div>
          <div className="footer-col">
            <h4>Terms & Policies</h4>
            <p>1498w Fluton ste, STE 20 Chicago, IL 63867.</p>
            <p>(123) 456789000</p>
            <p>info@elementum.com</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>@2023 Elementum. All rights reserved</p>
        </div>
      </footer>
    </>
  );
};

export default Footer;

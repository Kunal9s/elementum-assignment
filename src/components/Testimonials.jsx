import "./testimonials.css";

const Testimonials = () => {
  return (
    <section className="testimonials">
      <h2 className="testimonials-heading">
        What our customer <br /> says{" "}
        <span className="underline-yellow">About Us</span>
      </h2>

      <div className="testimonials-wrapper">
        <img src="/assets/14.png" alt="" className="t-avatar av1" />
        <img src="/assets/15.png" alt="" className="t-avatar av2" />
        <img src="/assets/16.png" alt="" className="t-avatar av3" />
        <img src="/assets/18.png" alt="" className="t-avatar av4" />
        <img src="/assets/19.png" alt="" className="t-avatar av5" />
        <img src="/assets/20.png" alt="" className="t-avatar av6" />
        <img src="/assets/21.png" alt="" className="t-avatar av7" />

        <div className="testimonial-card">
          <span className="quote-open">"</span>
          <p>
            Elementum delivered the site within the timeline as they requested.
            In the end, the client found a 50% increase in traffic within days
            since its launch. They also had an impressive ability to use
            technologies that the company hasn't used, which have also proved
            to be easy to use and reliable.
          </p>
          <span className="quote-close">"</span>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
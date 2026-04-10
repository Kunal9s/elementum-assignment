import OfferCard from "./OfferCard";
import "./offers.css";

const Offers = () => {
  const data = [
    {
      small: "Office of multiple interest content",
      title: "Colaborative & partnership",
    },
    {
      small: "The hanger US Air force digital experimental",
      title: "We talk about our weight",
    },
    {
      small: "Delta faucet content, social, digital",
      title: "Piloting digital confidence",
    },
  ];

  return (
    <section className="offers">
      <h2 className="offers-heading">
        What we <span className="highlight">can</span>
        <br />
        offer you!
      </h2>
      <div className="offers-list">
        {data.map((item, index) => (
          <div key={index} className="offer-row">
            <p className="offer-small">{item.small}</p>
            <h3 className="offer-title">{item.title}</h3>
            <span className="arrow">→</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Offers;

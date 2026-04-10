import './about.css';

const About = () => {
  return (
    <section className="about">
      <div className="about-block">
        <div className="about-text">
          <h2>Tomorrow should <br /> be better than <span className="underline-green">today</span></h2>
          <p>We are a team of strategists, designers communicators, researchers.
            Together, we believe that progress only happens when you refuse to play things safe.</p>
          <a href="#" className="read-more">Read more ——————</a>
        </div>
        <div className="about-image">
          <img src="/assets/9.png" alt="team" />
        </div>
      </div>

      <div className="about-block reverse">
        <div className="about-image">
          <img src="/assets/10.png" alt="team" />
        </div>
        <div className="about-text">
          <h2>See how we can <br /> help you <span className="underline-yellow">progress</span></h2>
          <p>We add a layer of fearless insights and action that allows change makers
            to accelerate their progress in areas such as brand, design digital,
            comms and social research.</p>
          <a href="#" className="read-more">Read more ——————</a>
        </div>
      </div>
    </section>
  );
};

export default About;
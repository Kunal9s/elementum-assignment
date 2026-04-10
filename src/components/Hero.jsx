import './hero.css';

const heroAvatars = [
  "/assets/1.png",
  "/assets/2.png",
  "/assets/3.png",
  "/assets/4.png",
  "/assets/5.png",
  "/assets/6.png",
  "/assets/7.png",
  "/assets/9.png",
];

const Hero = () => {
  return (
    <section className="hero">
      <h1>
        The <span className="underline">thinkers</span> and <br />
        doers were <span className="highlight-pink">changing</span> <br />
        the <span className="highlight-green">status</span> Quo with
      </h1>
      <p className="hero-sub">
        We are a team of strategists, designers communicators, researchers.
        Together, we believe that progress only happens when you refuse to
        play things safe.
      </p>
      <div className="hero-avatars">
        {heroAvatars.map((src, i) => (
          <img key={i} src={src} alt="team member" />
        ))}
      </div>
    </section>
  );
};

export default Hero;
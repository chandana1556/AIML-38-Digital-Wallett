import "./Hero.css";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">

        <h1>AI Smart Digital Wallet</h1>

        <p>
          Securely manage your money, track expenses,
          and make smart financial decisions using AI.
        </p>

        <Link to="/register"><button>Get Started</button></Link>

      </div>

      <div className="hero-image">
        💳
      </div>

    </section>
  );
}

export default Hero;

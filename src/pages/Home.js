// src/pages/Home.js
import React from "react";
import { useNavigate } from "react-router-dom";
import { Button, Container, Carousel } from "react-bootstrap";
import "./Home.css";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home">
      {/* Header Section */}
      <div className="hero-section text-center py-5">
        <img
          src="/logo.png"
          alt="Back2Owner Logo"
          className="app-logo mb-3"
        />
        <h1 className="app-title">Back2Owner</h1>
        <p className="tagline">Find lost items in campus easily</p>

        <div className="button-group mt-4">
          <Button
            variant="primary"
            size="lg"
            className="me-3 mb-2"
            onClick={() => navigate("/report")}
          >
            Report Lost Item
          </Button>
          <Button
            variant="success"
            size="lg"
            className="mb-2"
            onClick={() => navigate("/report")}
          >
            View Found Items
          </Button>
        </div>
      </div>

      {/* How It Works Carousel Section */}
      <section className="how-it-works py-5 bg-light">
        <Container>
          <h2 className="section-title text-center mb-5">How It Works</h2>
          <Carousel
            indicators
            controls
            interval={6000}
            pause="hover"
            variant="dark"
            className="how-carousel"
          >
            <Carousel.Item>
              <div className="carousel-content text-center p-4">
                <h3>🔍 1. Lost Something?</h3>
                <p>
                  Post the details of your lost item including location, description, and contact info.
                </p>
              </div>
            </Carousel.Item>
            <Carousel.Item>
              <div className="carousel-content text-center p-4">
                <h3>📢 2. Someone Found It</h3>
                <p>
                  Users upload found items with photos and relevant details.
                </p>
              </div>
            </Carousel.Item>
            <Carousel.Item>
              <div className="carousel-content text-center p-4">
                <h3>🤝 3. Get Reunited</h3>
                <p>
                  If your item matches, you get notified to coordinate the return.
                </p>
              </div>
            </Carousel.Item>
          </Carousel>
        </Container>
      </section>

      {/* Visual Illustration Section */}
      <div className="illustration-section text-center my-5">
        <img
          src="/campus-map.png"
          alt="Campus Map Illustration"
          className="campus-map"
        />
      </div>
    </div>
  );
};

export default Home;


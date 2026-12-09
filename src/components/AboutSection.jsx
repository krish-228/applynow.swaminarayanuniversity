import React, { useState } from 'react';

export default function AboutSection() {
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlay = () => {
    setIsPlaying(true);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handlePlay();
    }
  };

  return (
    <section className="about-section" id="about" aria-label="About Swaminarayan University">
      <div className="container">
        <div className="about-grid">
          <div
            className="about-video"
            role="button"
            tabIndex={0}
            onClick={handlePlay}
            onKeyDown={handleKeyDown}
            aria-label="Play university introduction video"
          >
            {isPlaying ? (
              <iframe
                className="about-video-iframe"
                src="https://www.youtube.com/embed/Rywy-TJXabA?autoplay=1"
                title="Swaminarayan University Introduction"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <>
                <img
                  src="https://www.swaminarayanuniversity.ac.in/applynow/assets/image/thumb_nn.JPG"
                  alt="University introduction video preview thumbnail"
                  className="about-video-thumb"
                  loading="lazy"
                />
                <div className="play-btn" aria-hidden="true">
                  <span>
                    <i className="fas fa-play"></i>
                  </span>
                </div>
              </>
            )}
          </div>

          <div className="about-text">
            <span className="eyebrow">Who We Are</span>
            <h2 className="section-title" style={{ marginTop: '10px', marginBottom: '22px' }}>
              About University
            </h2>
            <p>
              Established in 2022 under the Gujarat Private Universities Act, Swaminarayan University is a beacon of holistic education, seamlessly blending academic excellence with spiritual enrichment. Nestled in a 100+ acre campus in Kalol, Gujarat.
            </p>
            <p>
              Guided by Swaminarayan Sampradaya, we cultivate well-rounded individuals with strong ethics, critical thinking, and leadership skills. Our students thrive through extracurricular, sports, and community initiatives.
            </p>
            <a href="https://www.swaminarayanuniversity.ac.in/" target="_blank" rel="noopener noreferrer" className="about-cta">
              Explore More <i className="fas fa-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

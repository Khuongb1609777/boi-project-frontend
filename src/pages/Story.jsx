import React from 'react';

const Story = () => {
    return (
        <div className="page-container container">

            <div className="story-layout">
                <div className="story-image">
                    <img src="https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?q=80&w=1993&auto=format&fit=crop" alt="Loving couple" />
                </div>

                <div className="story-content">
                    <h2 className="section-title" style={{ left: 0, transform: 'none' }}>Once Upon a Dream ✨</h2>

                    <div className="story-text">
                        <p>
                            Hi there! We are so glad you found your way to our little corner of the internet. Bối is brought to life by a husband and wife team who share a deep love for all things adorable, aesthetic, and heartwarming.
                        </p>

                        <p>
                            It all started in our sunny living room. My husband noticed how my eyes would light up whenever I found tiny, perfectly designed items—a pearl hair clip, a pastel notebook, a cute plushie. He encouraged me to curate these little bursts of joy to share with the world, and that's how Bối was born!
                        </p>

                        <p>
                            "Bối" means precious, like a treasure. To us, every piece in our shop is a tiny treasure carefully chosen to bring a smile to your face. We believe that life shouldn't just be lived—it should be decorated with sweetness, warmth, and a sprinkle of magic.
                        </p>

                        <p className="signature">
                            With all our love,<br />
                            The Founders of Bối 💖
                        </p>
                    </div>
                </div>
            </div>

            <style jsx="true">{`
        .story-layout {
          display: flex;
          align-items: stretch;
          gap: 4rem;
          background: white;
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: 0 10px 40px rgba(253, 198, 208, 0.15);
          margin-top: 2rem;
        }

        .story-image {
          flex: 1;
        }

        .story-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          min-height: 500px;
        }

        .story-content {
          flex: 1.2;
          padding: 5rem 4rem 5rem 0;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .story-text {
          font-size: 1.15rem;
          line-height: 1.9;
          color: var(--color-text-secondary);
        }

        .story-text p {
          margin-bottom: 1.5rem;
        }

        .signature {
          font-family: 'Quicksand', sans-serif;
          font-weight: 800;
          font-size: 1.4rem;
          color: var(--color-accent-primary);
          margin-top: 3rem;
          line-height: 1.4;
        }

        @media (max-width: 900px) {
          .story-layout {
            flex-direction: column;
          }
          .story-image img {
            height: 300px;
            min-height: 300px;
          }
          .story-content {
            padding: 3rem;
          }
        }
      `}</style>
        </div>
    );
};

export default Story;

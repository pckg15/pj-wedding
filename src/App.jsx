import "./App.css";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

function ScratchCardCountdown({ timeLeft }) {
  const [scratched, setScratched] = useState(false);
  const [revealCountdown, setRevealCountdown] = useState(false);
  const canvasRef = useState(null)[1];

  useEffect(() => {
    if (scratched) {
      setTimeout(() => {
        setRevealCountdown(true);
      }, 300);
    }
  }, [scratched]);

  useEffect(() => {
    const canvas = document.querySelector(".scratch-canvas");
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    const container = canvas.parentElement;

    canvas.width = container.offsetWidth;
    canvas.height = container.offsetHeight;

    // Create scratch overlay
    ctx.fillStyle = "rgba(212, 175, 55, 0.4)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    let isDrawing = false;
    let scratchedPixels = 0;
    const totalPixels = canvas.width * canvas.height;
    const revealThreshold = totalPixels * 0.6; // 60%

    const startDrawing = (e) => {
      isDrawing = true;
      scratch(e);
    };

    const stopDrawing = () => {
      isDrawing = false;
    };

    const scratch = (e) => {
  if (!isDrawing) return;

  e.preventDefault();

  const rect = canvas.getBoundingClientRect();

  const point = e.touches ? e.touches[0] : e;

  const x = point.clientX - rect.left;
  const y = point.clientY - rect.top;

  // Bigger scratch brush for mobile
  ctx.clearRect(x - 28, y - 28, 56, 56);

  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imageData.data;

  scratchedPixels = 0;

  for (let i = 3; i < data.length; i += 4) {
    if (data[i] === 0) {
      scratchedPixels++;
    }
  }

  if (scratchedPixels > revealThreshold) {
    setScratched(true);
    canvas.style.pointerEvents = "none";
  }
};

    canvas.addEventListener("mousedown", startDrawing);
    canvas.addEventListener("mouseup", stopDrawing);
    canvas.addEventListener("mousemove", scratch);
    canvas.addEventListener("touchstart", startDrawing);
    canvas.addEventListener("touchend", stopDrawing);
    canvas.addEventListener("touchmove", scratch, {
  passive: false,
});

    return () => {
      canvas.removeEventListener("mousedown", startDrawing);
      canvas.removeEventListener("mouseup", stopDrawing);
      canvas.removeEventListener("mousemove", scratch);
      canvas.removeEventListener("touchstart", startDrawing);
      canvas.removeEventListener("touchend", stopDrawing);
      canvas.removeEventListener("touchmove", scratch);
    };
  }, []);

  return (
    <motion.section
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      style={{
        minHeight: "100vh",
        background: "#f8f4ec",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: "40px",
      }}
    >
      {!revealCountdown ? (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: scratched ? 0 : 1 }}
          transition={{ duration: 0.6 }}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "30px",
            width: "100%",
          }}
        >
          <div
            style={{
              fontSize: "1.8rem",
              color: "#7a5c1e",
              letterSpacing: "2px",
            }}
          >
            ✨ A Little Golden Secret ✨
          </div>

          <div
            className="scratch-card-container"
            style={{
              width: "min(700px, 90%)",
              height: "180px",
              borderRadius: "24px",
              overflow: "hidden",
              boxShadow: "0 20px 60px rgba(0,0,0,0.12)",
              cursor: "pointer",
              position: "relative",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(135deg, #fffbf0, #fef9f0)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                gap: "16px",
                zIndex: 1,
                pointerEvents: "none",
              }}
            >
              <div
                style={{
                  fontSize: "1.3rem",
                  color: "#7a5c1e",
                  fontWeight: 600,
                  letterSpacing: "1px",
                }}
              >
                Scratch To Reveal
              </div>
              <div
                style={{
                  fontSize: "2.2rem",
                  fontFamily: "'Great Vibes', cursive",
                  color: "#8a6417",
                }}
              >
                Your Wedding Countdown
              </div>
            </div>

            <canvas
              ref={canvasRef}
              className="scratch-canvas"
              style={{
                display: "block",
                cursor: "crosshair",
                position: "absolute",
                inset: 0,
                zIndex: 2,
              }}
            />
          </div>

          <div
            style={{
              fontSize: "0.95rem",
              color: "#7a5c1e",
              opacity: 0.7,
            }}
          >
            Scratch 60% to reveal
          </div>
        </motion.div>
      ) : null}

      {revealCountdown ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "0px",
            alignItems: "center",
            width: "100%",
          }}
        >
          {/* Sparkles */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            style={{
              fontSize: "2rem",
              marginBottom: "20px",
              letterSpacing: "8px",
            }}
          >
            ✨ ✨ ✨
          </motion.div>

          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{
              fontSize: "2.2rem",
              color: "#7a5c1e",
              fontFamily: "'Great Vibes', cursive",
              marginBottom: "12px",
              fontWeight: 400,
            }}
          >
            Our Forever Begins In
          </motion.h2>

          {/* Wedding Date */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            style={{
              fontSize: "1.6rem",
              color: "#8a6417",
              fontWeight: 700,
              marginBottom: "40px",
              letterSpacing: "1px",
            }}
          >
            5 February 2027
          </motion.p>

          {/* Live Countdown Label */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            style={{
              fontSize: "1rem",
              color: "#7a5c1e",
              fontFamily: "'Cinzel', serif",
              letterSpacing: "2px",
              textTransform: "uppercase",
              marginBottom: "28px",
            }}
          >
            Live Countdown
          </motion.p>

          {/* Countdown Cards Grid */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            style={{
              display: "flex",
              gap: "24px",
              flexWrap: "wrap",
              justifyContent: "center",
              width: "100%",
            }}
          >
            {[
              ["Days", timeLeft.days],
              ["Hours", timeLeft.hours],
              ["Minutes", timeLeft.minutes],
              ["Seconds", timeLeft.seconds],
            ].map(([label, value], index) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, scale: 0.85, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.8 + index * 0.1,
                  ease: "easeOut",
                }}
                whileHover={{ y: -5 }}
                style={{
                  background: "rgba(255,255,255,0.7)",
                  backdropFilter: "blur(12px)",
                  minWidth: "140px",
                  padding: "32px 24px",
                  borderRadius: "24px",
                  border: "1px solid rgba(212,175,55,0.2)",
                  boxShadow: "0 20px 50px rgba(0,0,0,0.08)",
                  transition: "all 0.3s ease",
                }}
              >
                <h2
                  style={{
                    fontSize: "clamp(2.5rem, 5vw, 4rem)",
                    color: "#7a5c1e",
                    margin: "0 0 12px 0",
                    fontWeight: 600,
                  }}
                >
                  {String(value).padStart(2, "0")}
                </h2>

                <p
                  style={{
                    fontSize: "1.1rem",
                    color: "#7a5c1e",
                    margin: 0,
                    letterSpacing: "1.5px",
                    fontWeight: 500,
                  }}
                >
                  {label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      ) : null}
    </motion.section>
  );
}

function App() {
  const weddingDate = new Date("2027-02-05T00:00:00");

  const [showFrontDoor, setShowFrontDoor] = useState(true);
  const [doorClicked, setDoorClicked] = useState(false);
  const [showGlow, setShowGlow] = useState(false);
  const [doorsOpening, setDoorsOpening] = useState(false);
  const [showContent, setShowContent] = useState(false);

  const handleDoorClick = () => {
    if (!doorClicked) {
      setDoorClicked(true);
      
      // Glow appears immediately
      setShowGlow(true);
      
      // Doors start opening after glow (500ms)
      setTimeout(() => {
        setDoorsOpening(true);
      }, 500);
      
      // Hero content fades in during door opening
      setTimeout(() => {
        setShowContent(true);
      }, 2400);
      
      // Remove door screen after full animation
      setTimeout(() => {
        setShowFrontDoor(false);
      }, 5400);
    }
  };

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const difference = weddingDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor(
            (difference / (1000 * 60 * 60)) % 24
          ),
          minutes: Math.floor(
            (difference / (1000 * 60)) % 60
          ),
          seconds: Math.floor(
            (difference / 1000) % 60
          ),
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (showFrontDoor) {
    return (
      <div
        onClick={handleDoorClick}
        className="palace-door-screen"
        style={{
          height: "100vh",
          width: "100%",
          position: "fixed",
          top: 0,
          left: 0,
          zIndex: 9999,
          display: "flex",
          perspective: "1400px",
          cursor: "pointer",
          overflow: "hidden",
        }}
      >
        {/* Glow effect */}
        <motion.div
          className="door-glow"
          initial={{ opacity: 0 }}
          animate={{ opacity: showGlow ? 1 : 0 }}
          transition={{ duration: 0.5 }}
          style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(circle at center, rgba(255,200,87,0.6) 0%, rgba(255,200,87,0.2) 30%, transparent 70%)",
            pointerEvents: "none",
            zIndex: 1,
          }}
        />

        {/* Left door */}
        <motion.div
          className="door-half door-left"
          initial={{ rotateY: 0 }}
          animate={{ rotateY: doorsOpening ? -120 : 0 }}
          transition={{
            duration: 4,
            ease: [0.22, 1, 0.36, 1],
            delay: 0.5,
          }}
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: "50%",
            height: "100%",
            backgroundImage: "url('/palace-door.png')",
            backgroundSize: "200% 100%",
            backgroundPosition: "left center",
            backgroundRepeat: "no-repeat",
            transformOrigin: "left center",
            transformStyle: "preserve-3d",
            zIndex: 2,
          }}
        />

        {/* Right door */}
        <motion.div
          className="door-half door-right"
          initial={{ rotateY: 0 }}
          animate={{ rotateY: doorsOpening ? 120 : 0 }}
          transition={{
            duration: 4,
            ease: [0.22, 1, 0.36, 1],
            delay: 0.5,
          }}
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            width: "50%",
            height: "100%",
            backgroundImage: "url('/palace-door.png')",
            backgroundSize: "200% 100%",
            backgroundPosition: "right center",
            backgroundRepeat: "no-repeat",
            transformOrigin: "right center",
            transformStyle: "preserve-3d",
            zIndex: 2,
          }}
        />

        {/* Hero content fade-in overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: showContent ? 1 : 0 }}
          transition={{ duration: 1, delay: 2.4 }}
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 0,
            pointerEvents: "none",
          }}
        />
      </div>
    );
  }

  return (
    <>
    <div className="page-wrapper">
      <div
        id="hero"
        style={{
          position: "fixed",
          top: 0,
          width: "100%",
          zIndex: 1000,
          background: "rgba(255,255,255,0.75)",
          backdropFilter: "blur(10px)",
          display: "flex",
          justifyContent: "center",
          gap: "30px",
          padding: "15px",
        }}
      >
        <a href="#hero">Home</a>
        <a href="#invitation">Invitation</a>
        <a href="#venue">Venue</a>
        <a href="#events">Events</a>
        <a href="#rsvp">RSVP</a>
      </div>
      <div className="particles">
        <div className="particle" style={{ left: "10%" }}></div>
        <div className="particle" style={{ left: "25%" }}></div>
        <div className="particle" style={{ left: "40%" }}></div>
        <div className="particle" style={{ left: "55%" }}></div>
        <div className="particle" style={{ left: "70%" }}></div>
        <div className="particle" style={{ left: "85%" }}></div>
      </div>
      <motion.img
        className="floating-feather"
        src="/feather.png"
        animate={{
          y: [0, -20, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 5,
        }}
        alt="Floating feather"
      />
      {/* HERO SECTION */}
      <div
        style={{
          minHeight: "100vh",
          position: "relative",
          background: "linear-gradient(180deg, rgba(255,250,240,0.98) 0%, rgba(248,241,239,0.96) 50%, rgba(255,255,255,0.94) 100%)",
          backgroundImage: "url('/invitation-bg.png')",
          backgroundBlendMode: "multiply",
          backgroundSize: "100% auto",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
          style={{
            textAlign: "center",
            color: "#7a5c1e",
            width: "90%",
            maxWidth: "1000px",
          }}
        >
          <h1
            style={{
              fontSize: "5.4rem",
              marginBottom: "20px",
              color: "#8a6417",
              letterSpacing: "4px",
            }}
          >
            JP
          </h1>
          <p
            style={{
              letterSpacing: "6px",
              fontSize: "1rem",
              marginBottom: "20px",
            }}
          >
            TOGETHER WITH THEIR FAMILIES
          </p>

          <h1
            style={{
              fontSize: "6.6rem",
              fontWeight: "700",
              marginBottom: "6px",
            }}
          >
            Jhanvi
          </h1>

          <h2
            style={{
              fontSize: "3.4rem",
              margin: "6px 0",
              color: "#7a5c1e",
              fontWeight: 500,
            }}
          >
            &
          </h2>

          <h1
            style={{
              fontSize: "6.6rem",
              fontWeight: "700",
              marginTop: "6px",
            }}
          >
            Parth
          </h1>

          <p style={{ marginTop: "20px", fontSize: "1.2rem", fontWeight: 600 }}>
            Save The Date
          </p>

          <p style={{ fontSize: "1.6rem", fontWeight: 700 }}>4-5 February 2027</p>

          <p
            style={{
              fontSize: "1.15rem",
              marginTop: "10px",
              fontWeight: 600,
            }}
          >
            Palm Resort
          </p>

          <p>Mandvi, Gujarat</p>
        </motion.div>
      </div>
      <motion.section
        id="invitation"
        className="invitation-section"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h1>Wedding Invitation</h1>

        <div className="invitation-copy">
          <p>
            With the blessings of our beloved elders,
            <br />
            Late Shri Kanaksingh Gokulgandhi & Late Shri Bhatia,
          </p>

          <p>Together with our families,</p>

          <p>We request the honor of your presence as we celebrate the union of</p>

          <p className="invitation-strong">
            <strong>Jhanvi</strong>
            <br />
            Daughter of Mrs. Tanuja & Mr. Jitesh Matani
          </p>

          <p className="invitation-strong">and</p>

          <p className="invitation-strong">
            <strong>Parth</strong>
            <br />
            Son of Mrs. Heena & Mr. Chetan Gandhi
          </p>

          <p>
            As two hearts become one and a new chapter begins, we warmly invite you
            to accept this as our personal wedding invitation and share in the joy
            of our special day.
          </p>
        </div>
      </motion.section>

      {/* COUNTDOWN WITH SCRATCH CARD */}
      <ScratchCardCountdown timeLeft={timeLeft} />

      {/* VENUE */}
      <motion.section
  id="venue"
  initial={{ opacity: 0, y: 60 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true }}
        style={{
          minHeight: "100vh",
          background: "#ffffff",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          padding: "40px",
        }}
      >
        <h1
          style={{
            color: "#7a5c1e",
            fontSize: "4rem",
            marginBottom: "20px",
          }}
        >
          Venue
        </h1>

        <h2>Palm Resort</h2>

        <p>Vijay Vilas Palace Road</p>
        <p>Mandvi Rural, Gujarat 370465</p>
        <div
  style={{
    width: "100%",
    maxWidth: "900px",
    marginTop: "30px",
  }}
>
  <iframe
    title="Palm Resort Map"
    src="https://www.google.com/maps?q=Palm+Resort+Mandvi+Gujarat&output=embed"
    width="100%"
    height="450"
    style={{
      border: 0,
      borderRadius: "20px",
    }}
    allowFullScreen=""
    loading="lazy"
  ></iframe>
</div>

        <a
          href="https://maps.app.goo.gl/3DCLLiJfVg5Di7hU9"
          target="_blank"
          rel="noreferrer"
          style={{
            marginTop: "30px",
            background: "#d4af37",
            color: "#fff",
            padding: "15px 30px",
            borderRadius: "50px",
            textDecoration: "none",
          }}
        >
          📍 View on Google Maps
        </a>
      </motion.section>

<motion.section
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true }}
  style={{
    minHeight: "100vh",
    background: "#ffffff",
    padding: "80px 30px",
    textAlign: "center",
  }}
>
  <h1
    style={{
      color: "#7a5c1e",
      fontSize: "4rem",
      marginBottom: "60px",
    }}
  >
    Discover Palm Resort
  </h1>

  <div
    style={{
      display: "grid",
      gridTemplateColumns:
        "repeat(auto-fit,minmax(350px,1fr))",
      gap: "30px",
      maxWidth: "1200px",
      margin: "0 auto",
    }}
  >
    <img
      src="/resort-sign.jpg"
      alt="Palm Resort"
      style={{
        width: "100%",
        borderRadius: "20px",
      }}
    />

    <img
      src="/resort-aerial.jpg"
      alt="Palm Resort"
      style={{
        width: "100%",
        borderRadius: "20px",
      }}
    />
  </div>
</motion.section>
      {/* CELEBRATIONS */}
      <motion.section
        id="events"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="celebrations-section"
      >
        <div className="celebrations-heading">
          <h1>Wedding Celebrations</h1>
          <p>A Journey Through Our Celebrations</p>
          <div className="celebrations-divider" />
        </div>

        <div className="timeline">
          <motion.div
            className="timeline-item timeline-item-left"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <div className="timeline-item-content">
              <span className="timeline-item-title">Haldi</span>
              <p className="timeline-item-date">4 February 2027</p>
              <p className="timeline-item-time">2:00 PM</p>
            </div>
          </motion.div>

          <motion.div
            className="timeline-item timeline-item-right"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="timeline-item-content">
              <span className="timeline-item-title">Sangeet</span>
              <p className="timeline-item-date">4 February 2027</p>
              <p className="timeline-item-time">8:00 PM</p>
            </div>
          </motion.div>

          <motion.div
            className="timeline-item timeline-item-left"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <div className="timeline-item-content">
              <span className="timeline-item-title">Mandva</span>
              <p className="timeline-item-date">5 February 2027</p>
              <p className="timeline-item-time">10:00 AM</p>
            </div>
          </motion.div>

          <motion.div
            className="timeline-item timeline-item-right"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            <div className="timeline-item-content">
              <span className="timeline-item-title">Phera</span>
              <p className="timeline-item-date">5 February 2027</p>
              <p className="timeline-item-time">4:00 PM</p>
            </div>
          </motion.div>
        </div>
      </motion.section>

      <motion.section
        id="rsvp"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        style={{
          minHeight: "100vh",
          background: "#ffffff",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          padding: "40px",
        }}
      >
        <h1
          style={{
            color: "#7a5c1e",
            fontSize: "4rem",
            marginBottom: "20px",
          }}
        >
          RSVP
        </h1>

        <p
          style={{
            marginBottom: "30px",
            maxWidth: "600px",
          }}
        >
          We would be honored to celebrate this special occasion with you.
        </p>

        <motion.a
          whileHover={{
            scale: 1.08,
            boxShadow: "0 0 30px rgba(212,175,55,0.4)",
          }}
          whileTap={{ scale: 0.95 }}
          href="https://forms.gle/your-google-form"
          style={{
            background: "#d4af37",
            color: "#ffffff",
            padding: "18px 40px",
            borderRadius: "50px",
            textDecoration: "none",
            fontWeight: "bold",
          }}
        >
          RSVP Now
        </motion.a>
      </motion.section>
          
      <footer
        style={{
          background: "#7a5c1e",
          color: "#ffffff",
          textAlign: "center",
          padding: "50px 20px",
        }}
      >
        <h2
          style={{
            marginBottom: "15px",
          }}
        >
          Parth & Jhanvi
        </h2>

        <p>4-5 February 2027</p>

        <p
          style={{
            marginTop: "15px",
          }}
        >
          Thank you for being part of our journey ❤️
        </p>
      </footer>
    </div>

    </>
  );
}

const cardStyle = {
  background: "#ffffff",
  padding: "25px",
  borderRadius: "20px",
  boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
};

export default App;
import React, { useState, useEffect, useRef, useCallback } from "react";

// =====================================================
// THE BEST MANAGER 2027 — OPTIMUS
// CINEMATIC DUNE EXPERIENCE V2
// =====================================================

const CONFIG = {
  eventDate: "2027-01-08T00:00:00+05:30",
  optimusLogo: "/optimus-logo.png",
  nirmaLogo: "/nirma-logo.png",
  registrationEndpoint: "",
  prize: "15,000",
  dates: "8 – 10 JANUARY 2027",
  contacts: [
    { name: "Aarush", phone: "+919316367220" },
    { name: "Rishika", phone: "+918200427330" },
  ],
};

// =====================================================
// OPTIMUS LOGO
// =====================================================

function Emblem({ size = 100 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="2">
        <circle cx="100" cy="100" r="44" />
        <circle cx="100" cy="100" r="35" />
        <circle cx="100" cy="100" r="12" />

        {Array.from({ length: 8 }, (_, i) => (
          <g key={i} transform={`rotate(${i * 45} 100 100)`}>
            <path d="M91 57V47H109V57" fill="currentColor" />
            <path d="M100 66V87" strokeWidth="6" />
          </g>
        ))}

        {Array.from({ length: 8 }, (_, i) => (
          <g key={i}>
            <path
              d={`M${60 - i} ${78 + i * 8}
              Q${18 + i} ${72 + i * 8}
              ${9 + i * 4} ${28 + i * 14}
              Q${30 + i} ${65 + i * 8}
              ${60 - i} ${85 + i * 8}Z`}
              fill="currentColor"
            />
            <path
              d={`M${140 + i} ${78 + i * 8}
              Q${182 - i} ${72 + i * 8}
              ${191 - i * 4} ${28 + i * 14}
              Q${170 - i} ${65 + i * 8}
              ${140 + i} ${85 + i * 8}Z`}
              fill="currentColor"
            />
          </g>
        ))}

        <path d="M65 151Q100 177 135 151" />
        <path d="M100 154L109 165L100 177L91 165Z" />
      </g>
    </svg>
  );
}

function OptimusLogo({ size = 70 }) {
  const [failed, setFailed] = useState(false);

  return failed ? (
    <Emblem size={size} />
  ) : (
    <img
      src={CONFIG.optimusLogo}
      alt="Optimus"
      width={size}
      height={size}
      style={{ objectFit: "contain" }}
      onError={() => setFailed(true)}
    />
  );
}

function NirmaLogo() {
  const [failed, setFailed] = useState(false);

  return failed ? (
    <div className="nirma-wordmark">
      <strong>NIRMA</strong>
      <span>UNIVERSITY</span>
      <small>INSTITUTE OF MANAGEMENT</small>
    </div>
  ) : (
    <img
      src={CONFIG.nirmaLogo}
      alt="Institute of Management, Nirma University"
      className="nirma-image"
      onError={() => setFailed(true)}
    />
  );
}

// =====================================================
// ADVANCED SAND PARTICLE ENGINE
// =====================================================

function SandParticles({ intense = false }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let width = 0;
    let height = 0;
    let particles = [];
    let frame = 0;
    let lastTime = 0;

    function createParticle(randomX = true) {
      const depth = Math.random();

      return {
        x: randomX ? Math.random() * width : -30,
        y: Math.random() * height,
        depth,
        size: 0.3 + depth * 1.8,
        speed: 0.5 + depth * 3.5,
        drift: Math.random() * 0.7 - 0.35,
        opacity: 0.08 + depth * 0.5,
      };
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 600 ? (intense ? 110 : 65) : intense ? 280 : 160;

      particles = Array.from({ length: count }, () => createParticle());
    }

    function animate(time) {
      const dt = lastTime ? Math.min((time - lastTime) / 16.67, 2) : 1;

      lastTime = time;

      ctx.clearRect(0, 0, width, height);

      const gust = 1 + Math.sin(time * 0.0006) * 0.4;

      particles.forEach((p, index) => {
        p.x += p.speed * gust * dt * (intense ? 2.8 : 1);

        p.y += (p.drift + Math.sin(time * 0.001 + index) * 0.2) * dt;

        if (p.x > width + 30) {
          particles[index] = createParticle(false);
          return;
        }

        if (p.y > height) p.y = 0;
        if (p.y < 0) p.y = height;

        ctx.beginPath();

        ctx.fillStyle = `rgba(244,187,108,${p.opacity})`;

        ctx.ellipse(
          p.x,
          p.y,
          p.size * (intense ? 3.5 : 2.1),
          p.size * 0.55,
          -0.13,
          0,
          Math.PI * 2,
        );

        ctx.fill();
      });

      frame = requestAnimationFrame(animate);
    }

    function visibilityChange() {
      cancelAnimationFrame(frame);

      if (!document.hidden) {
        lastTime = 0;
        frame = requestAnimationFrame(animate);
      }
    }

    resize();
    frame = requestAnimationFrame(animate);

    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", visibilityChange);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", visibilityChange);
    };
  }, [intense]);

  return <canvas ref={canvasRef} className="sand-canvas" aria-hidden="true" />;
}

// =====================================================
// CINEMATIC OPENING
// =====================================================

function Intro({ onComplete }) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 4600);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="intro">
      <div className="intro-eclipse" />
      <div className="intro-glow" />

      <div className="intro-storm storm-one" />
      <div className="intro-storm storm-two" />
      <div className="intro-storm storm-three" />

      <SandParticles intense />

      <div className="intro-content">
        <div className="intro-orbit orbit-one" />
        <div className="intro-orbit orbit-two" />
        <div className="intro-orbit orbit-three" />
        <div className="shockwave" />

        <div className="intro-emblem">
          <OptimusLogo size={155} />
        </div>

        <h2>OPTIMUS</h2>

        <p>THE OPERATIONS CLUB</p>

        <div className="intro-line" />

        <span className="intro-presents">P R E S E N T S</span>
      </div>

      <div className="intro-loading">
        <div />
      </div>

      <button className="skip-intro" onClick={onComplete}>
        SKIP INTRO »
      </button>
    </div>
  );
}

// =====================================================
// ORNITHOPTER — ANIMATED DESERT AIRCRAFT
// =====================================================

function Ornithopter({ second = false }) {
  return (
    <div className={`ornithopter ${second ? "second" : ""}`}>
      <svg viewBox="0 0 260 100" fill="none" aria-hidden="true">
        <g className="wing-left">
          <path
            d="M125 48L8 8L30 27L117 58Z"
            fill="#21170f"
            stroke="#b08454"
            strokeWidth=".8"
          />
          <path d="M120 51L12 79L40 82L130 58Z" fill="#302014" />
        </g>

        <g className="wing-right">
          <path
            d="M135 48L252 8L230 27L143 58Z"
            fill="#21170f"
            stroke="#b08454"
            strokeWidth=".8"
          />
          <path d="M140 51L248 79L220 82L130 58Z" fill="#302014" />
        </g>

        <path
          d="M130 15L141 39L145 64L130 92L115 64L119 39Z"
          fill="#24170e"
          stroke="#ad8153"
        />

        <path d="M130 24L136 42L130 50L124 42Z" fill="#d1aa72" opacity=".7" />

        <circle
          cx="130"
          cy="70"
          r="3"
          fill="#f4bf69"
          className="aircraft-light"
        />
      </svg>
    </div>
  );
}

// =====================================================
// FOUR DESERT HOUSE BANNERS
// =====================================================

function Banner({ color, position, symbol }) {
  return (
    <div
      className={`house-banner ${position}`}
      style={{ "--banner-color": color }}
      aria-hidden="true"
    >
      <div className="banner-finial" />
      <div className="banner-pole" />
      <div className="banner-crossbar" />

      <div className="banner-cloth">
        <svg viewBox="0 0 100 100" fill="none">
          <g stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
            {symbol === "eagle" && (
              <>
                <path
                  d="M50 15L58 37L90 20L79 55
                  L50 83L21 55L10 20L42 37Z"
                />
                <path d="M50 15V83M10 20L50 52L90 20" />
                <path d="M21 55L50 63L79 55" />
              </>
            )}

            {symbol === "blade" && (
              <>
                <path d="M50 10L62 36L50 82L38 36Z" />
                <path d="M23 44H77M50 82V92" />
                <path d="M17 25L26 65L50 85L74 65L83 25" />
              </>
            )}

            {symbol === "sun" && (
              <>
                <circle cx="50" cy="50" r="23" />
                <circle cx="50" cy="50" r="12" />
                {Array.from({ length: 8 }, (_, i) => (
                  <path
                    key={i}
                    transform={`rotate(${i * 45} 50 50)`}
                    d="M50 7L55 24L45 24Z"
                    fill="currentColor"
                  />
                ))}
              </>
            )}

            {symbol === "crown" && (
              <>
                <path
                  d="M15 30L35 48L50 17L65 48
                  L85 30L75 72H25Z"
                />
                <path d="M25 80H75M35 60H65" />
                <circle cx="50" cy="58" r="6" />
              </>
            )}
          </g>
        </svg>
      </div>
    </div>
  );
}

// =====================================================
// DESERT WORLD
// =====================================================

function DesertScene() {
  const sceneRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const move = (e) => {
      if (!sceneRef.current) return;

      sceneRef.current.style.setProperty(
        "--mx",
        `${(e.clientX / window.innerWidth - 0.5) * 28}px`,
      );

      sceneRef.current.style.setProperty(
        "--my",
        `${(e.clientY / window.innerHeight - 0.5) * 18}px`,
      );
    };

    window.addEventListener("pointermove", move);

    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <div className="desert-scene" ref={sceneRef} aria-hidden="true">
      <div className="desert-sky" />
      <div className="solar-glow" />

      <div className="eclipse">
        <div className="eclipse-corona" />
        <div className="eclipse-core" />
      </div>

      <div className="planet planet-large" />
      <div className="planet planet-small" />
      <div className="planet-ring" />

      <div className="sky-haze" />
      <div className="sky-haze haze-two" />

      <Ornithopter />
      <Ornithopter second />

      {/* DISTANT MOUNTAINS */}

      <svg
        className="mountain-layer"
        viewBox="0 0 1440 500"
        preserveAspectRatio="xMidYMax slice"
      >
        <defs>
          <linearGradient id="mountainColor" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ad7142" />
            <stop offset="100%" stopColor="#30180e" />
          </linearGradient>
        </defs>

        <path
          fill="url(#mountainColor)"
          d="M0 500V220L80 165L130 205L200 110
          L270 190L340 150L440 275L520 240
          L610 300L740 250L820 290L930 180
          L1020 225L1110 90L1170 170L1250 110
          L1340 200L1440 120V500Z"
        />

        <path
          fill="#7a4528"
          opacity=".65"
          d="M0 500V310L110 230L220 300L310 180
          L440 320L600 240L720 350L920 270
          L1100 320L1250 190L1440 280V500Z"
        />
      </svg>

      {/* DESERT CITADEL */}

      <svg className="citadel" viewBox="0 0 400 400">
        <defs>
          <linearGradient id="castle" x2="100%" y2="100%">
            <stop stopColor="#8e5833" />
            <stop offset="1" stopColor="#24130d" />
          </linearGradient>
        </defs>

        {Array.from({ length: 23 }, (_, i) => {
          const h = 65 + Math.sin((i / 22) * Math.PI) * 210 + (i % 3) * 25;

          const x = 10 + i * 16;

          return (
            <g key={i}>
              <path
                fill="url(#castle)"
                stroke="#bc8752"
                strokeWidth=".65"
                d={`M${x} 400
                V${400 - h}
                L${x + 7} ${365 - h}
                L${x + 14} ${400 - h}
                V400Z`}
              />

              {Array.from({ length: 5 }, (_, j) => (
                <path
                  key={j}
                  d={`M${x + 5} ${410 - h + j * 25}v9`}
                  stroke="#e7b36c"
                  opacity=".4"
                />
              ))}
            </g>
          );
        })}
      </svg>

      {/* GIANT SANDWORM */}

      <div className="worm-container">
        <svg className="sandworm" viewBox="0 0 400 380">
          <defs>
            <radialGradient id="wormMouth">
              <stop stopColor="#050302" />
              <stop offset=".55" stopColor="#190b05" />
              <stop offset="1" stopColor="#855332" />
            </radialGradient>

            <linearGradient id="wormSkin">
              <stop stopColor="#3a2012" />
              <stop offset=".45" stopColor="#aa7144" />
              <stop offset="1" stopColor="#482819" />
            </linearGradient>
          </defs>

          <path
            d="M25 380Q40 140 195 115
            Q340 120 375 380Z"
            fill="url(#wormSkin)"
          />

          {Array.from({ length: 10 }, (_, i) => (
            <path
              key={i}
              d={`M${35 + i * 5} ${360 - i * 20}
              Q200 ${320 - i * 20}
              ${360 - i * 4} ${360 - i * 20}`}
              stroke="#c38c58"
              strokeWidth="4"
              opacity=".5"
              fill="none"
            />
          ))}

          <g transform="translate(195 120) rotate(-22)">
            {Array.from({ length: 8 }, (_, i) => (
              <ellipse
                key={i}
                cx={-i * 5}
                cy={i * 9}
                rx={122 - i * 4}
                ry={96 - i * 3}
                fill="#58321e"
                stroke="#b47c48"
                strokeWidth="3"
              />
            ))}

            <ellipse
              rx="119"
              ry="93"
              fill="url(#wormMouth)"
              stroke="#c38b53"
              strokeWidth="5"
            />

            {Array.from({ length: 52 }, (_, i) => (
              <path
                key={i}
                transform={`rotate(${i * (360 / 52)})`}
                d="M-5 -90L0 -55L6 -90Z"
                fill="#d0a16c"
                opacity=".9"
              />
            ))}

            {Array.from({ length: 32 }, (_, i) => (
              <path
                key={i}
                transform={`rotate(${i * 11.25})`}
                d="M-3 -57L0 -35L4 -57Z"
                fill="#a67b51"
                opacity=".65"
              />
            ))}
          </g>
        </svg>

        <div className="worm-dust dust-one" />
        <div className="worm-dust dust-two" />
        <div className="worm-dust dust-three" />
      </div>

      {/* MULTILAYER DESERT DUNES */}

      <svg
        className="dune dune-back"
        viewBox="0 0 1440 350"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="duneBack" x2="0%" y2="100%">
            <stop stopColor="#c17b40" />
            <stop offset="1" stopColor="#482318" />
          </linearGradient>
        </defs>

        <path
          fill="url(#duneBack)"
          d="M0 130Q240 -20 510 145
          T1000 150Q1260 10 1440 100V350H0Z"
        />
      </svg>

      <svg
        className="dune dune-middle"
        viewBox="0 0 1440 350"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="duneMid" x2="0%" y2="100%">
            <stop stopColor="#9b552b" />
            <stop offset="1" stopColor="#29130c" />
          </linearGradient>
        </defs>

        <path
          fill="url(#duneMid)"
          d="M0 220Q300 40 620 180
          Q920 300 1160 120Q1320 30 1440 90V350H0Z"
        />
      </svg>

      <svg
        className="dune dune-front"
        viewBox="0 0 1440 300"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="duneFront" x2="0%" y2="100%">
            <stop stopColor="#69351c" />
            <stop offset="1" stopColor="#100906" />
          </linearGradient>
        </defs>

        <path
          fill="url(#duneFront)"
          d="M0 140Q220 30 490 170
          Q800 290 1060 160Q1280 50 1440 180V300H0Z"
        />

        {Array.from({ length: 9 }, (_, i) => (
          <path
            key={i}
            d={`M0 ${150 + i * 12}
            Q220 ${40 + i * 12} 490 ${180 + i * 12}
            Q800 ${300 + i * 12} 1060 ${170 + i * 12}
            Q1280 ${60 + i * 12} 1440 ${190 + i * 12}`}
            fill="none"
            stroke="#d2985c"
            strokeWidth=".7"
            opacity=".12"
          />
        ))}
      </svg>

      {/* FOUR HOUSE FLAGS */}

      <Banner color="#454c2d" position="banner-left-one" symbol="eagle" />

      <Banner color="#702a25" position="banner-left-two" symbol="blade" />

      <Banner color="#243c4e" position="banner-right-one" symbol="sun" />

      <Banner color="#a16a29" position="banner-right-two" symbol="crown" />

      <div className="desert-wind" />
      <div className="desert-wind wind-two" />
      <div className="desert-wind wind-three" />

      <div className="heat-haze" />
      <div className="scene-vignette" />
    </div>
  );
}

// =====================================================
// COUNTDOWN
// =====================================================

function Countdown() {
  const calculate = () => {
    const diff = Math.max(0, new Date(CONFIG.eventDate).getTime() - Date.now());

    return [
      Math.floor(diff / 86400000),
      Math.floor((diff / 3600000) % 24),
      Math.floor((diff / 60000) % 60),
      Math.floor((diff / 1000) % 60),
    ];
  };

  const [time, setTime] = useState(calculate);

  useEffect(() => {
    const timer = setInterval(() => setTime(calculate()), 1000);

    return () => clearInterval(timer);
  }, []);

  const labels = ["DAYS", "HOURS", "MINUTES", "SECONDS"];

  return (
    <div className="countdown">
      {time.map((value, i) => (
        <div className="countdown-unit" key={labels[i]}>
          <div className="countdown-number">
            <span key={value}>{String(value).padStart(2, "0")}</span>
          </div>

          <span className="countdown-label">{labels[i]}</span>
        </div>
      ))}
    </div>
  );
}

// =====================================================
// GOLDEN ORNAMENTS
// =====================================================

function Ornament() {
  return (
    <div className="ornament" aria-hidden="true">
      <span />
      <i />
      <b />
      <i />
      <span />
    </div>
  );
}

function HouseSymbol({ type }) {
  return (
    <svg viewBox="0 0 100 100" fill="none">
      <g stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
        {type === "lead" && (
          <>
            <path
              d="M50 18L59 39L84 25L73 55
              L50 81L27 55L16 25L41 39Z"
            />
            <path d="M50 18V81M27 55L50 46L73 55" />
            <path d="M16 25L50 46L84 25" />
          </>
        )}

        {type === "strategy" && (
          <>
            <path d="M50 12L87 50L50 88L13 50Z" />
            <circle cx="50" cy="50" r="24" />
            <circle cx="50" cy="50" r="8" />
            <path d="M50 12V42M50 58V88M13 50H42M58 50H87" />
          </>
        )}

        {type === "conquer" && (
          <>
            <path d="M50 10L58 30L50 74L42 30Z" />
            <path d="M28 42H72M35 47H65" />
            <path d="M50 74V90M42 90H58" />
            <path d="M19 30L29 68L50 85L71 68L81 30" />
          </>
        )}
      </g>
    </svg>
  );
}

// =====================================================
// REGISTRATION PORTAL
// =====================================================

const EMPTY_FORM = {
  name: "",
  email: "",
  phone: "",
  institute: "",
  programme: "",
  year: "",
  consent: false,
};

function Registration() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [reference, setReference] = useState("");

  function update(e) {
    const { name, value, checked, type } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? checked
          : name === "phone"
            ? value.replace(/\D/g, "").slice(0, 10)
            : value,
    }));

    setError("");
  }

  async function submit(e) {
    e.preventDefault();

    if (status === "loading") return;

    if (!form.name.trim() || !form.institute.trim() || !form.programme.trim()) {
      setError("Please complete all required fields.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!form.consent) {
      setError("Please confirm your registration consent.");
      return;
    }

    // Connect the registration endpoint in CONFIG before launch.
    // No personal information is stored in localStorage.

    if (!CONFIG.registrationEndpoint) {
      setError(
        "Registrations are not open yet. Please contact an event coordinator.",
      );
      return;
    }

    setStatus("loading");
    setError("");

    const id = `TBM-${Date.now().toString(36).toUpperCase()}`;

    try {
      const response = await fetch(CONFIG.registrationEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain;charset=UTF-8",
        },
        body: JSON.stringify({
          ...form,
          name: form.name.trim(),
          email: form.email.trim(),
          institute: form.institute.trim(),
          programme: form.programme.trim(),
          reference: id,
          event: "The Best Manager 2027",
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error("Unable to submit registration.");
      }

      const result = await response.json();

      if (!result.success) {
        throw new Error(result.message || "Unable to confirm registration.");
      }

      setReference(result.reference || id);
      setStatus("success");
      setForm(EMPTY_FORM);
    } catch (err) {
      setError(err.message || "Please try again in a moment.");
      setStatus("idle");
    }
  }

  function reset() {
    setForm(EMPTY_FORM);
    setStatus("idle");
    setReference("");
    setError("");
  }

  return (
    <section className="registration-section" id="register">
      <div className="registration-aura" />
      <div className="portal-ring portal-ring-one" />
      <div className="portal-ring portal-ring-two" />

      <div className="section-heading reveal">
        <span className="eyebrow">THE GATEWAY AWAITS</span>

        <h2>Claim Your Destiny</h2>

        <Ornament />

        <p>
          Every great leader begins with a decision.
          <br />
          Make yours.
        </p>
      </div>

      <div className="registration-frame reveal">
        <div className="corner corner-tl" />
        <div className="corner corner-tr" />
        <div className="corner corner-bl" />
        <div className="corner corner-br" />

        <div className="frame-light" />

        {status === "success" ? (
          <div className="success-screen" role="status">
            <div className="success-emblem">
              <OptimusLogo size={110} />
            </div>

            <h3>Your Destiny Awaits</h3>

            <p>Your registration for The Best Manager has been received.</p>

            <div className="reference-box">
              <small>REGISTRATION REFERENCE</small>
              <strong>{reference}</strong>
            </div>

            <button className="gold-button" onClick={reset}>
              RETURN TO PORTAL
            </button>
          </div>
        ) : (
          <form onSubmit={submit}>
            <div className="form-heading">
              <span className="form-index">01 / ENTRY PORTAL</span>

              <h3>Register Now</h3>

              <p>Enter your details to begin the journey.</p>
            </div>

            <div className="form-grid">
              <div className="field full-width">
                <label htmlFor="name">Full Name *</label>

                <input
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={update}
                  placeholder="Enter your full name"
                  autoComplete="name"
                  minLength={2}
                  maxLength={100}
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="email">Email Address *</label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={update}
                  placeholder="yourname@email.com"
                  autoComplete="email"
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="phone">Mobile Number *</label>

                <div className="phone-field">
                  <span>+91</span>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    inputMode="numeric"
                    value={form.phone}
                    onChange={update}
                    placeholder="10-digit number"
                    autoComplete="tel-national"
                    maxLength={10}
                    pattern="[6-9][0-9]{9}"
                    required
                  />
                </div>
              </div>

              <div className="field full-width">
                <label htmlFor="institute">College / University *</label>

                <input
                  id="institute"
                  name="institute"
                  value={form.institute}
                  onChange={update}
                  placeholder="Name of your institution"
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="programme">Programme *</label>

                <input
                  id="programme"
                  name="programme"
                  value={form.programme}
                  onChange={update}
                  placeholder="e.g. MBA, B.Tech"
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="year">Year of Study *</label>

                <select
                  id="year"
                  name="year"
                  value={form.year}
                  onChange={update}
                  required
                >
                  <option value="">Select your year</option>
                  <option value="1">First Year</option>
                  <option value="2">Second Year</option>
                  <option value="3">Third Year</option>
                  <option value="4">Fourth Year</option>
                  <option value="5">Fifth Year</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <label className="consent">
              <input
                type="checkbox"
                name="consent"
                checked={form.consent}
                onChange={update}
                required
              />

              <span>
                I confirm that the details provided are correct and agree to be
                contacted by the event organisers regarding my registration.
              </span>
            </label>

            {error && (
              <div className="form-error" role="alert">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="gold-button submit-button"
              disabled={status === "loading"}
            >
              {status === "loading" ? "PROCESSING..." : "ENTER THE ARENA"}

              <span>→</span>
            </button>

            <p className="form-footnote">LEAD · STRATEGISE · CONQUER</p>
          </form>
        )}
      </div>
    </section>
  );
}

// =====================================================
// MAIN APPLICATION
// =====================================================

export default function App() {
  const [intro, setIntro] = useState(true);
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const progressRef = useRef(null);

  const finishIntro = useCallback(() => {
    setIntro(false);
  }, []);

  useEffect(() => {
    document.title = "The Best Manager 2027 | Optimus";

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIntro(false);
    }

    function onScroll() {
      const top = window.scrollY;

      const total = document.documentElement.scrollHeight - window.innerHeight;

      const progress = total > 0 ? top / total : 0;

      setScrolled(top > 40);

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
      }
    }

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    window.addEventListener("resize", onScroll);

    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (intro) return;

    const elements = document.querySelectorAll(".reveal");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 },
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [intro]);

  useEffect(() => {
    const previous = document.body.style.overflow;

    if (intro) {
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.body.style.overflow = previous;
    };
  }, [intro]);

  useEffect(() => {
    function escapeMenu(e) {
      if (e.key === "Escape") setMenu(false);
    }

    window.addEventListener("keydown", escapeMenu);

    return () => window.removeEventListener("keydown", escapeMenu);
  }, []);

  return (
    <>
      <style>{CSS}</style>

      {intro && <Intro onComplete={finishIntro} />}

      <div
        className={`website ${intro ? "website-hidden" : ""}`}
        aria-hidden={intro ? true : undefined}
      >
        {!intro && <SandParticles />}

        <div className="scroll-progress" ref={progressRef} />

        {/* NAVIGATION */}

        <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
          <a
            href="#home"
            className="brand"
            aria-label="Optimus home"
            onClick={() => setMenu(false)}
          >
            <OptimusLogo size={49} />

            <div>
              <strong>OPTIMUS</strong>
              <small>THE OPERATIONS CLUB</small>
            </div>
          </a>

          <nav
            id="navigation"
            className={menu ? "nav-links open" : "nav-links"}
          >
            <a href="#home" onClick={() => setMenu(false)}>
              Home
            </a>

            <a href="#about" onClick={() => setMenu(false)}>
              The Challenge
            </a>

            <a href="#contact" onClick={() => setMenu(false)}>
              Contact
            </a>

            <a
              className="nav-register"
              href="#register"
              onClick={() => setMenu(false)}
            >
              Register
            </a>
          </nav>

          <button
            className={`menu-toggle ${menu ? "active" : ""}`}
            aria-label="Toggle navigation"
            aria-expanded={menu}
            aria-controls="navigation"
            onClick={() => setMenu(!menu)}
          >
            <span />
            <span />
            <span />
          </button>
        </header>

        <main>
          {/* HERO */}

          <section className="hero" id="home">
            <DesertScene />

            <div className="hero-top">
              <NirmaLogo />

              <div className="edition">
                <span className="edition-dot" />
                THE 2027 EDITION
              </div>
            </div>

            <div className="hero-content">
              <div className="hero-presenter">
                <span />
                OPTIMUS PRESENTS
                <span />
              </div>

              <div className="title-container">
                <div className="title-orbit" />
                <div className="title-orbit-inner" />

                <span className="title-the">THE</span>

                <h1>
                  <span>BEST</span>
                  <span>MANAGER</span>
                </h1>

                <Ornament />
              </div>

              <p className="hero-tagline">
                LEAD <i /> STRATEGISE <i /> CONQUER
              </p>

              <p className="hero-description">
                Beyond the ordinary. Beyond the predictable.
                <br />
                The arena belongs to those who dare to lead.
              </p>

              {/* FIXED PRIZE BOX — NO TEXT COLLISION */}

              <div className="hero-prize">
                <span className="hero-prize-label">PRIZES WORTH</span>

                <strong className="hero-prize-value">₹{CONFIG.prize}</strong>
              </div>

              <div className="hero-date">
                <span>◇</span>
                <time dateTime="2027-01-08">{CONFIG.dates}</time>
                <span>◇</span>
              </div>

              <a href="#register" className="gold-button hero-cta">
                CLAIM YOUR PLACE <span>→</span>
              </a>

              <a className="scroll-indicator" href="#about">
                <span>DISCOVER THE ARENA</span>
                <i />
              </a>
            </div>

            <div className="hero-coordinate left-coordinate">IMNU / 2027</div>

            <div className="hero-coordinate right-coordinate">
              THE BEST MANAGER
            </div>
          </section>

          {/* COUNTDOWN */}

          <section className="countdown-section">
            <div className="countdown-decoration" />

            <div className="reveal">
              <span className="eyebrow">THE COUNTDOWN HAS BEGUN</span>

              <h2>The Arena Opens In</h2>

              <Countdown />
            </div>
          </section>

          {/* CHALLENGE */}

          <section className="about-section" id="about">
            <div className="section-heading reveal">
              <span className="eyebrow">BEYOND THE HORIZON</span>

              <h2>Not Everyone Is Born to Lead.</h2>

              <h2 className="accent-heading">Some Are Forged.</h2>

              <Ornament />

              <p>
                The Best Manager is an immersive management challenge that puts
                your leadership, strategic thinking and decision-making
                abilities to the test. Navigate uncertainty, adapt under
                pressure and prove what sets you apart.
              </p>
            </div>

            <div className="house-grid">
              {[
                {
                  title: "Lead",
                  type: "lead",
                  number: "I",
                  color: "#b7a46b",
                  description: "Take charge when the path ahead is uncertain.",
                },
                {
                  title: "Strategise",
                  type: "strategy",
                  number: "II",
                  color: "#d38a48",
                  description:
                    "Think beyond the obvious. Make every decision count.",
                },
                {
                  title: "Conquer",
                  type: "conquer",
                  number: "III",
                  color: "#b77b62",
                  description:
                    "Adapt, overcome and rise above the competition.",
                },
              ].map((item, index) => (
                <article
                  key={item.title}
                  className="house-card reveal"
                  style={{
                    "--house-color": item.color,
                    "--delay": `${index * 130}ms`,
                  }}
                >
                  <div className="card-shine" />

                  <span className="house-number">CHAPTER {item.number}</span>

                  <div className="house-symbol">
                    <div className="symbol-ring" />
                    <HouseSymbol type={item.type} />
                  </div>

                  <h3>{item.title}</h3>

                  <div className="house-divider" />

                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </section>

          {/* PRIZE */}

          <section className="prize-section">
            <div className="prize-orbit prize-orbit-one" />
            <div className="prize-orbit prize-orbit-two" />
            <div className="prize-orbit prize-orbit-three" />

            <div className="prize-content reveal">
              <span className="eyebrow">GLORY HAS ITS REWARDS</span>

              <Ornament />

              <span className="prize-label">PRIZES WORTH</span>

              <div className="big-prize">₹{CONFIG.prize}</div>

              <Ornament />

              <p>
                The reward is more than the prize.
                <br />
                It is the distinction of being The Best Manager.
              </p>

              <a href="#register" className="outline-button">
                ACCEPT THE CHALLENGE →
              </a>
            </div>
          </section>

          <Registration />

          {/* CONTACT */}

          <section className="contact-section" id="contact">
            <div className="section-heading reveal">
              <span className="eyebrow">YOUR GUIDES TO THE ARENA</span>

              <h2>Get in Touch</h2>

              <Ornament />

              <p>Questions about the event? Reach out to us.</p>
            </div>

            <div className="contact-grid">
              {CONFIG.contacts.map((person) => (
                <a
                  className="contact-card reveal"
                  href={`tel:${person.phone}`}
                  key={person.name}
                >
                  <div className="contact-icon">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path
                        d="M7 3H4C2 3 3 9 7 14
                        S18 22 20 20L21 17L16 14
                        L13 17Q8 14 7 10L10 7Z"
                      />
                    </svg>
                  </div>

                  <div className="contact-details">
                    <small>EVENT COORDINATOR</small>
                    <h3>{person.name}</h3>
                    <p>{person.phone}</p>
                  </div>

                  <span className="contact-arrow">↗</span>
                </a>
              ))}
            </div>
          </section>
        </main>

        {/* FOOTER */}

        <footer>
          <div className="footer-brand">
            <OptimusLogo size={85} />

            <h3>OPTIMUS</h3>

            <p>THE OPERATIONS CLUB</p>
          </div>

          <Ornament />

          <p>Institute of Management, Nirma University</p>

          <div className="footer-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#register">Register</a>
            <a href="#contact">Contact</a>
          </div>

          <small>© 2027 Optimus · The Best Manager</small>
        </footer>

        <a
          href="#register"
          className={`mobile-register ${scrolled ? "show" : ""}`}
        >
          REGISTER NOW <span>→</span>
        </a>
      </div>
    </>
  );
}

// =====================================================
// COMPLETE CSS — RESPONSIVE + CINEMATIC ANIMATIONS
// =====================================================

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700;800;900&family=Cormorant+Garamond:wght@400;500;600;700&family=Montserrat:wght@400;500;600;700&display=swap');

:root {
  --gold: #e5bd79;
  --gold-light: #ffe3a6;
  --bronze: #a16a36;
  --dark: #100906;
  --text: #e5d5be;
  --muted: #bda68d;
  --heading: 'Cinzel', Georgia, serif;
  --body: 'Montserrat', Arial, sans-serif;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: 95px;
  color-scheme: dark;
  -webkit-text-size-adjust: 100%;
}

body {
  margin: 0;
  display: block;
  min-width: 280px;
  min-height: 100vh;
  background: var(--dark);
  color: var(--text);
  font-family: var(--body);
  font-size: 16px;
  line-height: 1.6;
  overflow-x: hidden;
}

#root {
  width: 100%;
  max-width: none;
  margin: 0;
  padding: 0;
  min-height: 100vh;
  text-align: initial;
}

img, svg {
  max-width: 100%;
}

button, input, select {
  font: inherit;
}

button {
  cursor: pointer;
}

a {
  color: inherit;
  text-decoration: none;
}

a:hover {
  color: inherit;
}

button, a {
  -webkit-tap-highlight-color: transparent;
}

button:focus-visible,
a:focus-visible,
input:focus-visible,
select:focus-visible {
  outline: 2px solid var(--gold-light);
  outline-offset: 4px;
}

::selection {
  background: #a66c31;
  color: #fff;
}

::-webkit-scrollbar {
  width: 6px;
}

::-webkit-scrollbar-track {
  background: #100906;
}

::-webkit-scrollbar-thumb {
  background: #976135;
}

.website {
  position: relative;
  width: 100%;
  overflow: clip;
  animation: websiteEnter 1.2s ease both;
}

.website-hidden {
  visibility: hidden;
  animation: none;
}

.sand-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 35;
}

.scroll-progress {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
  transform: scaleX(0);
  transform-origin: left;
  background: linear-gradient(
    90deg, #97612b, #ffe0a1, #fff4d4
  );
  box-shadow: 0 0 12px #eeb35d;
  z-index: 200;
}

/* ================= INTRO ================= */

.intro {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: grid;
  place-items: center;
  overflow: hidden;
  background: radial-gradient(
    ellipse at center,
    #5a2e16 0%,
    #1b0e08 40%,
    #050302 80%
  );
  animation: introExit 4.6s ease forwards;
}

.intro-eclipse {
  position: absolute;
  width: min(75vw, 550px);
  aspect-ratio: 1;
  border-radius: 50%;
  background: #0d0805;
  border: 1px solid #e9b16a;
  box-shadow:
    0 0 45px #ef9b3d55,
    0 0 120px #ce692b44,
    inset 0 0 30px #9b562a55;
  animation: eclipseEntry 3s ease both;
}

.intro-glow {
  position: absolute;
  width: min(95vw, 800px);
  aspect-ratio: 1;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    #ffb65322,
    #ba5d1711 40%,
    transparent 70%
  );
  animation: sunPulse 2s ease-in-out infinite alternate;
}

.intro-content {
  position: relative;
  text-align: center;
  color: var(--gold-light);
  z-index: 2;
}

.intro-emblem {
  position: relative;
  display: grid;
  place-items: center;
  margin: auto;
  width: 190px;
  height: 190px;
  filter: drop-shadow(0 0 24px #ed9b48);
  animation: emblemEntry 2s cubic-bezier(.2,.8,.2,1) both;
}

.intro-content h2 {
  font-family: var(--heading);
  font-size: clamp(2rem, 7vw, 4rem);
  letter-spacing: .25em;
  padding-left: .25em;
  line-height: 1.4;
  animation: introText 1.2s .7s both;
}

.intro-content p {
  font-size: .7rem;
  letter-spacing: .35em;
  margin-top: 12px;
  animation: introText 1s 1.1s both;
}

.intro-line {
  height: 1px;
  width: 180px;
  margin: 25px auto;
  background: linear-gradient(
    90deg, transparent, var(--gold), transparent
  );
  animation: lineGrow 1s 1.4s both;
}

.intro-presents {
  font-size: .7rem;
  animation: introText 1s 1.7s both;
}

.intro-orbit {
  position: absolute;
  left: 50%;
  top: 95px;
  width: 250px;
  height: 250px;
  border: 1px solid #e9bb6550;
  border-radius: 50%;
  transform: translate(-50%, -50%);
  animation: orbitPulse 2.5s infinite;
}

.orbit-two {
  width: 300px;
  height: 300px;
  animation-delay: .5s;
  border-style: dashed;
}

.orbit-three {
  width: 350px;
  height: 350px;
  animation-delay: 1s;
}

.shockwave {
  position: absolute;
  top: 95px;
  left: 50%;
  width: 200px;
  height: 200px;
  border: 3px solid #ffcf80;
  border-radius: 50%;
  box-shadow: 0 0 30px #ffb34b;
  animation: shockwave 2s .7s both;
}

.intro-storm {
  position: absolute;
  width: 160%;
  height: 30%;
  background: linear-gradient(
    0deg, transparent, #e8a25935, transparent
  );
  filter: blur(22px);
  transform: rotate(-15deg);
  animation: stormSweep 2.5s linear infinite;
}

.storm-two {
  animation-delay: -1.3s;
  opacity: .6;
  top: 20%;
}

.storm-three {
  animation-delay: -.7s;
  bottom: 10%;
  opacity: .4;
}

.intro-loading {
  position: absolute;
  bottom: 40px;
  left: 50%;
  transform: translateX(-50%);
  width: min(180px, 35vw);
  height: 1px;
  background: #e8b46b25;
}

.intro-loading div {
  height: 100%;
  background: var(--gold);
  transform-origin: left;
  animation: introLoad 4.4s linear both;
}

.skip-intro {
  position: absolute;
  bottom: 24px;
  right: 25px;
  border: 1px solid #d9a86d60;
  color: var(--gold);
  background: #130b08;
  border-radius: 0;
  padding: 12px 18px;
  font-size: .65rem;
  letter-spacing: .15em;
  z-index: 40;
}

/* ================= NAVIGATION ================= */

.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  height: 86px;
  padding: 0 6%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: background .4s, height .4s;
  background: linear-gradient(
    #100906e0, transparent
  );
}

.navbar.scrolled {
  height: 72px;
  background: #100906f2;
  backdrop-filter: blur(18px);
  border-bottom: 1px solid #b77b3433;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--gold-light);
  flex-shrink: 0;
}

.brand strong {
  display: block;
  font-family: var(--heading);
  letter-spacing: .18em;
  font-size: 1rem;
  line-height: 1.4;
}

.brand small {
  display: block;
  font-size: .47rem;
  letter-spacing: .15em;
  margin-top: 4px;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 32px;
}

.nav-links a {
  position: relative;
  font-size: .73rem;
  font-weight: 600;
  letter-spacing: .08em;
  transition: color .3s;
}

.nav-links a:not(.nav-register)::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: -7px;
  width: 100%;
  height: 1px;
  background: var(--gold);
  transform: scaleX(0);
  transition: transform .3s;
}

.nav-links a:hover::after {
  transform: scaleX(1);
}

.nav-links a:hover {
  color: var(--gold-light);
}

.nav-register {
  border: 1px solid var(--bronze);
  padding: 12px 24px;
  color: var(--gold);
}

.nav-register:hover {
  background: #d8a35720;
}

.menu-toggle {
  display: none;
  border: 0;
  background: transparent;
  padding: 10px;
}

.menu-toggle span {
  display: block;
  height: 1px;
  width: 24px;
  margin: 6px 0;
  background: var(--gold);
  transition: transform .3s, opacity .3s;
}

/* ================= HERO ================= */

.hero {
  min-height: 100vh;
  min-height: 100svh;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  padding: 175px 24px 85px;
  isolation: isolate;
}

.desert-scene {
  position: absolute;
  inset: 0;
  overflow: hidden;
  z-index: -1;
  background: #351b0e;
  --mx: 0px;
  --my: 0px;
}

.desert-sky {
  position: absolute;
  inset: 0;
  background: radial-gradient(
    ellipse at 50% 75%,
    #efb16b 0%,
    #ad6836 22%,
    #542b16 45%,
    #170d09 85%
  );
}

.solar-glow {
  position: absolute;
  width: 70%;
  height: 70%;
  bottom: -15%;
  left: 15%;
  background: radial-gradient(
    ellipse, #ffd18b55, transparent 70%
  );
  animation: sunPulse 6s ease-in-out infinite alternate;
}

/* ================= ECLIPSE ================= */

.eclipse {
  position: absolute;
  top: 12%;
  left: 42%;
  width: clamp(90px, 15vw, 220px);
  aspect-ratio: 1;
  opacity: .45;
  animation: eclipseFloat 15s ease-in-out infinite;
}

.eclipse-corona {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: #eeb66b;
  box-shadow:
    0 0 25px #ffcb7d,
    0 0 65px #ed9b46,
    0 0 120px #e17c2944;
  animation: coronaPulse 5s infinite alternate;
}

.eclipse-core {
  position: absolute;
  inset: 4px;
  border-radius: 50%;
  background: #24150d;
  transform: translate(-3px, 1px);
}

/* ================= PLANETS ================= */

.planet {
  position: absolute;
  border-radius: 50%;
  background:
    repeating-linear-gradient(
      130deg,
      transparent 0px,
      #3d1b0c25 9px,
      transparent 21px
    ),
    radial-gradient(
      circle at 28% 25%,
      #f8c17b,
      #ae6539 35%,
      #452014 65%,
      #140a06 90%
    );
  box-shadow:
    -3px -2px 15px #ffb15a66,
    inset 2px 2px 8px #ffcb91;
}

.planet-large {
  width: clamp(100px, 17vw, 250px);
  aspect-ratio: 1;
  top: 12%;
  right: 7%;
  animation: planetFloat 9s ease-in-out infinite;
}

.planet-small {
  width: clamp(45px, 7vw, 100px);
  aspect-ratio: 1;
  top: 25%;
  right: 25%;
  animation: planetFloat 7s -2s ease-in-out infinite;
}

.planet-ring {
  position: absolute;
  width: 28vw;
  height: 8vw;
  top: 24%;
  right: 1%;
  border: 1px solid #e3aa6540;
  border-radius: 50%;
  transform: rotate(-27deg);
}

.sky-haze {
  position: absolute;
  width: 150%;
  height: 70%;
  top: 5%;
  left: -25%;
  background: repeating-linear-gradient(
    -25deg,
    transparent 0%,
    #e6a25e12 5%,
    transparent 11%
  );
  filter: blur(15px);
  animation: hazeDrift 15s linear infinite alternate;
}

.haze-two {
  top: 35%;
  animation-delay: -6s;
}

/* ================= AIRCRAFT ================= */

.ornithopter {
  position: absolute;
  top: 29%;
  left: 0;
  width: clamp(55px, 9vw, 135px);
  opacity: .8;
  animation: aircraftFly 24s linear infinite;
}

.ornithopter.second {
  top: 39%;
  width: clamp(35px, 5vw, 80px);
  opacity: .5;
  animation-duration: 33s;
  animation-delay: -12s;
}

.wing-left {
  transform-origin: 125px 50px;
  animation: wingLeft .13s ease-in-out infinite alternate;
}

.wing-right {
  transform-origin: 135px 50px;
  animation: wingRight .13s ease-in-out infinite alternate;
}

.aircraft-light {
  animation: aircraftLight 2s infinite;
}

/* ================= LANDSCAPE ================= */

.mountain-layer {
  position: absolute;
  width: 110%;
  max-width: none;
  height: 65%;
  bottom: 7%;
  left: -5%;
  opacity: .8;
  transform: translate(var(--mx), var(--my));
}

.citadel {
  position: absolute;
  width: min(33vw, 480px);
  right: 1%;
  bottom: 12%;
  opacity: .8;
  transform: translate(var(--mx), var(--my));
}

.worm-container {
  position: absolute;
  width: min(30vw, 420px);
  left: -3%;
  bottom: 12%;
  opacity: .85;
}

.sandworm {
  width: 100%;
  display: block;
  transform-origin: bottom center;
  animation: wormRise 14s ease-in-out infinite;
}

.worm-dust {
  position: absolute;
  bottom: 0;
  width: 140%;
  height: 30%;
  left: -20%;
  border-radius: 50%;
  background: radial-gradient(
    ellipse, #d69a5b88, transparent 70%
  );
  filter: blur(10px);
  animation: wormDust 7s ease-in-out infinite;
}

.dust-two {
  animation-delay: -2s;
}

.dust-three {
  animation-delay: -4s;
}

.dune {
  position: absolute;
  left: -5%;
  width: 110%;
  max-width: none;
  bottom: -1px;
}

.dune-back {
  height: 37%;
  animation: duneShift 13s ease-in-out infinite alternate;
}

.dune-middle {
  height: 29%;
  animation: duneShift 10s -3s ease-in-out infinite alternate;
}

.dune-front {
  height: 18%;
  animation: duneShift 8s -2s ease-in-out infinite alternate;
}

/* ================= HOUSE BANNERS ================= */

.house-banner {
  position: absolute;
  width: clamp(45px, 7vw, 105px);
  height: clamp(180px, 28vw, 400px);
  bottom: 0;
  transform-origin: bottom center;
  z-index: 1;
}

.banner-left-one {
  left: 2%;
  transform: rotate(-5deg);
}

.banner-left-two {
  left: 10%;
  height: clamp(140px, 22vw, 320px);
  transform: rotate(-3deg);
  opacity: .85;
}

.banner-right-one {
  right: 10%;
  height: clamp(140px, 22vw, 320px);
  transform: rotate(3deg);
  opacity: .85;
}

.banner-right-two {
  right: 2%;
  transform: rotate(5deg);
}

.banner-pole {
  position: absolute;
  left: 50%;
  top: 0;
  bottom: 0;
  width: 5px;
  background: linear-gradient(
    90deg, #24140b, #c28d50, #402315
  );
}

.banner-finial {
  position: absolute;
  top: -8px;
  left: calc(50% - 4px);
  width: 12px;
  height: 12px;
  background: #c28d50;
  transform: rotate(45deg);
}

.banner-crossbar {
  position: absolute;
  left: 0;
  right: 0;
  top: 14px;
  height: 4px;
  background: linear-gradient(
    90deg, #61401f, #d2a269, #61401f
  );
  z-index: 2;
}

.banner-cloth {
  position: absolute;
  top: 18px;
  left: 6%;
  width: 88%;
  height: 60%;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 22% 10% 0;
  background:
    repeating-linear-gradient(
      90deg,
      #00000028 0,
      transparent 18%,
      #ffffff0a 30%,
      #00000028 45%
    ),
    var(--banner-color);
  color: #d5b477;
  border: 1px solid #c39a60;
  clip-path: polygon(
    0 0, 100% 0, 100% 88%,
    75% 96%, 50% 100%, 25% 96%, 0 88%
  );
  transform-origin: top center;
  animation: flagWave 3.5s ease-in-out infinite;
  box-shadow: inset 0 0 25px #0005;
}

.banner-left-two .banner-cloth {
  animation-delay: -.7s;
}

.banner-right-one .banner-cloth {
  animation-delay: -1.4s;
}

.banner-right-two .banner-cloth {
  animation-delay: -2s;
}

/* ================= SANDSTORM ================= */

.desert-wind {
  position: absolute;
  width: 150%;
  height: 20%;
  bottom: 15%;
  background: linear-gradient(
    transparent,
    #efb67825,
    #ffbd6e12,
    transparent
  );
  filter: blur(12px);
  animation: windFlow 7s linear infinite;
  z-index: 2;
}

.wind-two {
  bottom: 35%;
  animation-delay: -3s;
  opacity: .6;
}

.wind-three {
  bottom: 5%;
  height: 12%;
  animation-duration: 4s;
  animation-delay: -1s;
}

.heat-haze {
  position: absolute;
  inset: 60% 0 0;
  background: repeating-linear-gradient(
    0deg,
    transparent 0px,
    #ffcf8c08 8px,
    transparent 15px
  );
  animation: heatShimmer 3s infinite alternate;
}

.scene-vignette {
  position: absolute;
  inset: 0;
  z-index: 3;
  background:
    linear-gradient(
      0deg, #100906 0%, transparent 30%, #08040220 75%
    ),
    radial-gradient(
      ellipse at center,
      #0e070460 0%,
      #0d07043b 40%,
      #0d0704a0 100%
    );
}

/* ================= HERO CONTENT ================= */

.hero-top {
  position: absolute;
  top: 100px;
  left: 6%;
  right: 6%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
}

.nirma-image {
  width: 150px;
  height: auto;
  object-fit: contain;
}

.nirma-wordmark {
  text-align: center;
  color: #f3dec0;
  font-family: Georgia, serif;
}

.nirma-wordmark strong {
  display: block;
  font-size: 1.6rem;
  letter-spacing: .1em;
  line-height: 1.2;
}

.nirma-wordmark span {
  display: block;
  font-size: .65rem;
  letter-spacing: .28em;
}

.nirma-wordmark small {
  display: block;
  margin-top: 5px;
  font-family: var(--body);
  font-size: .42rem;
}

.edition {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: .62rem;
  letter-spacing: .2em;
  color: var(--gold);
}

.edition-dot {
  width: 5px;
  height: 5px;
  background: var(--gold);
  border-radius: 50%;
  box-shadow: 0 0 10px var(--gold);
  animation: aircraftLight 2s infinite;
}

.hero-content {
  position: relative;
  width: 100%;
  min-width: 0;
  max-width: 1250px;
  text-align: center;
  z-index: 5;
}

.hero-presenter {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 18px;
  color: var(--gold-light);
  font-size: clamp(.57rem, 1.3vw, .8rem);
  letter-spacing: .4em;
  margin-bottom: 35px;
  animation: riseIn 1s .15s both;
}

.hero-presenter span {
  width: 45px;
  height: 1px;
  background: linear-gradient(
    90deg, transparent, var(--gold)
  );
}

.hero-presenter span:last-child {
  transform: rotate(180deg);
}

.title-container {
  position: relative;
  animation: titleReveal 1.8s .25s both;
}

.title-orbit {
  position: absolute;
  top: -20px;
  left: 50%;
  width: min(65%, 600px);
  height: 85%;
  border: 1px solid #d7a75d77;
  border-bottom: none;
  border-radius: 50% 50% 0 0;
  transform: translateX(-50%);
  z-index: -1;
  box-shadow: 0 -5px 25px #ffae3910;
}

.title-orbit-inner {
  position: absolute;
  top: -29px;
  left: 50%;
  width: min(68%, 630px);
  height: 90%;
  border: 1px solid #d7a75d25;
  border-bottom: none;
  border-radius: 50% 50% 0 0;
  transform: translateX(-50%);
  z-index: -1;
}

.title-the {
  display: block;
  font-family: var(--heading);
  color: var(--gold-light);
  font-size: clamp(1.1rem, 3vw, 2.2rem);
  letter-spacing: .45em;
  padding-left: .45em;
  line-height: 1.5;
  margin-bottom: 10px;
}

.hero h1 {
  font-family: var(--heading);
  font-size: clamp(3rem, 8.2vw, 8rem);
  line-height: 1.18;
  font-weight: 700;
  letter-spacing: -.035em;
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0 .2em;
  padding: .05em 0 .12em;
  margin: 0;
  background: linear-gradient(
    115deg,
    #8c4c21 0%,
    #f3d49a 20%,
    #fff1c8 35%,
    #a56a32 50%,
    #f7d99b 65%,
    #ac7138 85%,
    #f2cc89 100%
  );
  background-size: 220% auto;
  color: transparent;
  background-clip: text;
  -webkit-background-clip: text;
  filter: drop-shadow(0 5px 2px #1c0b04);
  animation: metallicShine 9s linear infinite;
}

.ornament {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  width: min(85%, 450px);
  margin: 22px auto;
  color: var(--gold);
}

.ornament span {
  flex: 1;
  height: 1px;
  background: linear-gradient(
    90deg, transparent, #c18b4b
  );
}

.ornament span:last-child {
  transform: rotate(180deg);
}

.ornament i {
  width: 5px;
  height: 5px;
  flex-shrink: 0;
  background: var(--gold);
  transform: rotate(45deg);
}

.ornament b {
  width: 13px;
  height: 13px;
  flex-shrink: 0;
  border: 1px solid var(--gold);
  transform: rotate(45deg);
  box-shadow: 0 0 10px #e3a65a44;
  animation: diamondGlow 3s infinite alternate;
}

.hero-tagline {
  font-family: var(--heading);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(10px, 2.5vw, 28px);
  letter-spacing: .2em;
  font-size: clamp(.65rem, 1.6vw, 1.1rem);
  color: var(--gold-light);
  animation: riseIn 1s .8s both;
}

.hero-tagline i {
  width: 5px;
  height: 5px;
  flex-shrink: 0;
  background: var(--gold);
  transform: rotate(45deg);
}

.hero-description {
  font-family: 'Cormorant Garamond', Georgia, serif;
  font-size: clamp(1.1rem, 2vw, 1.4rem);
  line-height: 1.6;
  margin: 24px auto;
  color: #f2dfc3;
  animation: riseIn 1s 1s both;
}

/* ================= FIXED PRIZE BOX ================= */

.hero-prize {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: fit-content;
  min-width: min(290px, 85%);
  max-width: calc(100% - 28px);
  margin: 0 auto;
  padding: 22px clamp(25px, 5vw, 55px) 25px;
  background: #150b07b5;
  border: 1px solid #c69255;
  box-shadow:
    inset 0 0 25px #a66a2520,
    0 0 35px #0002;
  animation: riseIn 1s 1.2s both;
}

.hero-prize::before,
.hero-prize::after {
  content: '';
  position: absolute;
  width: 12px;
  height: 12px;
  border: 1px solid var(--gold);
  background: #3c2010;
  transform: rotate(45deg);
  top: calc(50% - 6px);
}

.hero-prize::before {
  left: -7px;
}

.hero-prize::after {
  right: -7px;
}

.hero-prize .hero-prize-label {
  display: block;
  position: static;
  font-family: var(--heading);
  letter-spacing: .25em;
  font-size: clamp(.65rem, 1.5vw, .85rem);
  line-height: 1.6;
  color: var(--gold);
  white-space: nowrap;
  margin: 0;
  padding: 0;
}

.hero-prize .hero-prize-value {
  display: block;
  position: static;
  font-family: var(--heading);
  font-size: clamp(2.5rem, 5.5vw, 4.3rem);
  line-height: 1.25;
  font-weight: 500;
  color: var(--gold-light);
  text-shadow: 0 0 20px #e0a34a40;
  white-space: nowrap;
  font-variant-numeric: lining-nums tabular-nums;
  margin: 0;
  padding: 0 0 .05em;
}

.hero-date {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 15px;
  font-family: var(--heading);
  font-size: clamp(.8rem, 2vw, 1.1rem);
  letter-spacing: .18em;
  line-height: 1.6;
  color: var(--gold-light);
  margin: 24px 0;
  animation: riseIn 1s 1.4s both;
}

/* ================= BUTTONS ================= */

.gold-button {
  position: relative;
  display: inline-flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
  min-height: 55px;
  max-width: 100%;
  padding: 17px 32px;
  background: linear-gradient(
    110deg, #a66c32, #f3d29a, #c28a45
  );
  color: #211108;
  border: 1px solid #ffdfa0;
  border-radius: 0;
  font-family: var(--heading);
  font-weight: 800;
  font-size: .8rem;
  letter-spacing: .13em;
  line-height: 1.6;
  overflow: hidden;
  isolation: isolate;
  transition: transform .3s, box-shadow .3s;
  box-shadow: 0 0 30px #d9933533;
}

.gold-button::after {
  content: '';
  position: absolute;
  width: 35%;
  height: 200%;
  top: -50%;
  left: -60%;
  background: #fff7d966;
  transform: rotate(25deg);
  animation: buttonShine 4s infinite;
  z-index: -1;
}

.gold-button:hover {
  color: #211108;
  transform: translateY(-4px);
  box-shadow: 0 0 35px #efb85d66;
}

.gold-button:active {
  transform: scale(.98);
}

.gold-button:disabled {
  opacity: .65;
  cursor: wait;
}

.hero-cta {
  animation: riseIn 1s 1.6s both;
}

.hero-cta span {
  transition: transform .3s;
}

.hero-cta:hover span {
  transform: translateX(5px);
}

.scroll-indicator {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  margin: 32px auto 0;
  width: fit-content;
  color: #d7b88b;
  animation: riseIn 1s 1.8s both;
}

.scroll-indicator span {
  font-size: .53rem;
  letter-spacing: .25em;
}

.scroll-indicator i {
  width: 9px;
  height: 9px;
  border-right: 1px solid var(--gold);
  border-bottom: 1px solid var(--gold);
  transform: rotate(45deg);
  animation: arrowBounce 1.6s infinite;
}

.hero-coordinate {
  position: absolute;
  bottom: 30px;
  font-size: .53rem;
  letter-spacing: .2em;
  color: #cba77d88;
}

.left-coordinate {
  left: 6%;
}

.right-coordinate {
  right: 6%;
}

/* ================= SHARED SECTIONS ================= */

section {
  position: relative;
}

.eyebrow {
  display: block;
  font-size: .65rem;
  font-weight: 600;
  letter-spacing: .32em;
  color: #d5a66c;
  line-height: 1.7;
}

.section-heading {
  text-align: center;
  max-width: 850px;
  margin: 0 auto 55px;
}

.section-heading h2,
.countdown-section h2 {
  font-family: var(--heading);
  font-size: clamp(1.65rem, 4vw, 3.2rem);
  line-height: 1.4;
  font-weight: 500;
  color: #efdbb9;
  margin-top: 14px;
}

.section-heading p {
  font-size: .9rem;
  line-height: 1.95;
  color: var(--muted);
  max-width: 670px;
  margin: auto;
}

.accent-heading {
  color: var(--gold) !important;
  margin-top: 0 !important;
}

.reveal {
  opacity: 0;
  transform: translateY(40px);
  transition:
    opacity .9s ease,
    transform .9s cubic-bezier(.2,.7,.2,1);
  transition-delay: var(--delay, 0ms);
}

.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}

/* ================= COUNTDOWN ================= */

.countdown-section {
  text-align: center;
  padding: 75px 20px;
  border-top: 1px solid #c28a4033;
  border-bottom: 1px solid #c28a4033;
  background: radial-gradient(
    ellipse at center, #382010, #130b07 75%
  );
  overflow: hidden;
  isolation: isolate;
}

.countdown-decoration {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 650px;
  height: 650px;
  border: 1px solid #b88a4820;
  border-radius: 50%;
  transform: translate(-50%, -50%);
  z-index: -1;
}

.countdown-section h2 {
  font-size: clamp(1.3rem, 3vw, 2rem);
}

.countdown {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 125px));
  justify-content: center;
  gap: clamp(8px, 3vw, 35px);
  max-width: 620px;
  margin: 35px auto 0;
}

.countdown-unit {
  min-width: 0;
}

.countdown-number {
  position: relative;
  height: clamp(65px, 12vw, 115px);
  display: grid;
  place-items: center;
  font-family: var(--heading);
  font-size: clamp(1.7rem, 5vw, 3.8rem);
  line-height: 1.2;
  color: var(--gold-light);
  border: 1px solid #a8743c88;
  background: linear-gradient(
    145deg, #47281766, #130b08
  );
  box-shadow: inset 0 0 20px #e5a34c0a;
  font-variant-numeric: lining-nums tabular-nums;
}

.countdown-number::before {
  content: '';
  position: absolute;
  top: -1px;
  left: 20%;
  right: 20%;
  height: 1px;
  background: var(--gold);
  box-shadow: 0 0 12px var(--gold);
}

.countdown-number span {
  animation: numberIn .35s ease both;
}

.countdown-label {
  display: block;
  margin-top: 13px;
  color: #c4a17a;
  font-size: clamp(.48rem, 1.3vw, .65rem);
  letter-spacing: .12em;
}

/* ================= CHALLENGE CARDS ================= */

.about-section {
  padding: 110px 6%;
  background:
    radial-gradient(
      ellipse at 50% 0%, #3c20124a, transparent 65%
    ),
    #100906;
}

.house-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
  max-width: 1100px;
  margin: auto;
}

.house-card {
  position: relative;
  text-align: center;
  min-height: 310px;
  padding: 35px 25px;
  border: 1px solid #9d744344;
  background: linear-gradient(
    150deg, #32201666, #140b07
  );
  overflow: hidden;
  transition:
    opacity .9s,
    transform .6s,
    border-color .4s,
    box-shadow .4s;
}

.house-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 10%;
  width: 80%;
  height: 1px;
  background: linear-gradient(
    90deg, transparent, var(--house-color), transparent
  );
}

.house-card::after {
  content: '';
  position: absolute;
  inset: 8px;
  border: 1px solid #b88b4817;
  pointer-events: none;
}

.house-card.visible:hover {
  transform: translateY(-10px);
  border-color: var(--house-color);
  box-shadow: 0 12px 45px #0007;
}

.card-shine {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(
    120deg, transparent 35%, #e5b36d12, transparent 65%
  );
  transform: translateX(-100%);
  transition: transform .9s;
}

.house-card:hover .card-shine {
  transform: translateX(100%);
}

.house-number {
  font-size: .57rem;
  letter-spacing: .25em;
  color: var(--muted);
}

.house-symbol {
  position: relative;
  width: 105px;
  height: 105px;
  margin: 20px auto;
  color: var(--house-color);
  filter: drop-shadow(0 0 12px #c98b3540);
  transition: transform .6s;
}

.symbol-ring {
  position: absolute;
  inset: -5px;
  border: 1px dashed var(--house-color);
  opacity: .3;
  border-radius: 50%;
  animation: rotateRing 25s linear infinite;
}

.house-card:hover .house-symbol {
  transform: scale(1.12);
}

.house-card h3 {
  font-family: var(--heading);
  color: var(--house-color);
  font-size: 1.5rem;
  font-weight: 500;
  line-height: 1.5;
}

.house-divider {
  width: 35px;
  height: 1px;
  background: var(--house-color);
  margin: 17px auto;
}

.house-card p {
  font-size: .78rem;
  line-height: 1.9;
  color: var(--muted);
}

/* ================= PRIZE SECTION ================= */

.prize-section {
  text-align: center;
  padding: 100px 20px;
  overflow: hidden;
  isolation: isolate;
  border-top: 1px solid #a8753733;
  border-bottom: 1px solid #a8753733;
  background: radial-gradient(
    ellipse at center,
    #62351c,
    #2b170e 40%,
    #130b07 75%
  );
}

.prize-orbit {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 500px;
  height: 500px;
  border: 1px solid #e3b36c22;
  border-radius: 50%;
  z-index: -1;
  animation: prizeRotate 25s linear infinite;
}

.prize-orbit-two {
  width: 620px;
  height: 620px;
  border-style: dashed;
  animation-direction: reverse;
}

.prize-orbit-three {
  width: 720px;
  height: 720px;
  animation-duration: 40s;
}

.prize-orbit::after {
  content: '';
  position: absolute;
  top: 0;
  left: 50%;
  width: 8px;
  height: 8px;
  background: var(--gold);
  box-shadow: 0 0 20px var(--gold);
  transform: rotate(45deg);
}

.prize-label {
  display: block;
  font-family: var(--heading);
  letter-spacing: .35em;
  color: var(--gold);
  font-size: .9rem;
  line-height: 1.6;
  margin-bottom: 12px;
}

.big-prize {
  display: block;
  font-family: var(--heading);
  font-size: clamp(3rem, 11vw, 8rem);
  line-height: 1.35;
  font-weight: 600;
  padding: .05em 0 .1em;
  font-variant-numeric: lining-nums tabular-nums;
  background: linear-gradient(
    120deg,
    #a76b2c,
    #ffe5ac,
    #a66a31,
    #f8d99d
  );
  background-size: 220%;
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
  animation: metallicShine 7s linear infinite;
}

.prize-content p {
  font-family: 'Cormorant Garamond', Georgia, serif;
  font-size: 1.4rem;
  line-height: 1.6;
  color: #e2c8a4;
}

.outline-button {
  display: inline-block;
  margin-top: 28px;
  padding: 16px 25px;
  border: 1px solid var(--bronze);
  font-family: var(--heading);
  font-size: .75rem;
  letter-spacing: .1em;
  color: var(--gold);
  transition: background .3s, box-shadow .3s;
}

.outline-button:hover {
  background: #d9a25320;
  box-shadow: 0 0 20px #c08b3540;
}

/* ================= REGISTRATION ================= */

.registration-section {
  padding: 110px 20px;
  background: #100906;
  overflow: hidden;
  isolation: isolate;
}

.registration-aura {
  position: absolute;
  inset: 0;
  background: radial-gradient(
    ellipse at 50% 50%, #75411e40, transparent 65%
  );
  z-index: -1;
}

.portal-ring {
  position: absolute;
  top: 55%;
  left: 50%;
  width: 950px;
  height: 950px;
  border: 1px solid #d7a45e12;
  border-radius: 50%;
  z-index: -1;
  animation: prizeRotate 40s linear infinite;
}

.portal-ring-two {
  width: 1050px;
  height: 1050px;
  border-style: dashed;
  animation-direction: reverse;
}

.registration-frame {
  position: relative;
  max-width: 760px;
  margin: auto;
  padding: clamp(25px, 5vw, 55px);
  border: 1px solid #b7864d80;
  background: linear-gradient(
    145deg, #26170f, #140c08 60%
  );
  box-shadow: 0 20px 100px #0006;
}

.frame-light {
  position: absolute;
  top: -1px;
  left: 10%;
  width: 80%;
  height: 1px;
  background: linear-gradient(
    90deg, transparent, #f5d59b, transparent
  );
  box-shadow: 0 0 15px #e5a657;
  animation: diamondGlow 3s infinite alternate;
}

.corner {
  position: absolute;
  width: 24px;
  height: 24px;
  border-color: var(--gold);
  border-style: solid;
  pointer-events: none;
}

.corner-tl {
  top: -1px;
  left: -1px;
  border-width: 2px 0 0 2px;
}

.corner-tr {
  top: -1px;
  right: -1px;
  border-width: 2px 2px 0 0;
}

.corner-bl {
  bottom: -1px;
  left: -1px;
  border-width: 0 0 2px 2px;
}

.corner-br {
  bottom: -1px;
  right: -1px;
  border-width: 0 2px 2px 0;
}

.form-heading {
  margin-bottom: 30px;
}

.form-index {
  font-size: .57rem;
  letter-spacing: .25em;
  color: #bd8e57;
}

.form-heading h3 {
  font-family: var(--heading);
  font-size: clamp(1.5rem, 4vw, 2.3rem);
  color: var(--gold-light);
  font-weight: 500;
  line-height: 1.4;
  margin: 10px 0;
}

.form-heading p {
  font-size: .8rem;
  line-height: 1.7;
  color: var(--muted);
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 23px 20px;
}

.full-width {
  grid-column: 1 / -1;
}

.field {
  min-width: 0;
}

.field label {
  display: block;
  font-size: .73rem;
  font-weight: 600;
  color: #e0c49e;
  margin-bottom: 10px;
  transition: color .3s;
}

.field:focus-within label {
  color: var(--gold-light);
}

.field input,
.field select {
  width: 100%;
  min-width: 0;
  min-height: 52px;
  padding: 14px;
  border: 1px solid #8d633c66;
  background: #10090699;
  color: #f5e3c7;
  border-radius: 0;
  outline: none;
  font-size: 16px;
  line-height: 1.4;
  transition:
    border-color .3s,
    box-shadow .3s,
    background .3s;
}

.field input::placeholder {
  color: #9a8571;
  font-size: .75rem;
}

.field input:focus,
.field select:focus {
  border-color: var(--gold);
  background-color: #21140c;
  box-shadow: 0 0 18px #c98c3520;
  outline: none;
}

.field select {
  appearance: none;
  padding-right: 30px;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath d='M1 1L6 6L11 1' stroke='%23c9a26c' fill='none'/%3E%3C/svg%3E");
  background-position: right 15px center;
  background-repeat: no-repeat;
}

.field select option {
  background: #20130c;
  color: #e9d5b8;
}

.phone-field {
  display: flex;
  align-items: center;
  border: 1px solid #8d633c66;
  background: #10090699;
  min-width: 0;
}

.phone-field:focus-within {
  border-color: var(--gold);
  box-shadow: 0 0 18px #c98c3520;
}

.phone-field span {
  padding: 0 13px;
  color: var(--gold);
  font-size: .8rem;
  border-right: 1px solid #8d633c66;
  flex-shrink: 0;
}

.phone-field input {
  border: 0;
  background: transparent;
  box-shadow: none !important;
}

.consent {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin: 25px 0;
  cursor: pointer;
}

.consent input {
  flex-shrink: 0;
  width: 17px;
  height: 17px;
  margin-top: 3px;
  accent-color: #d4a464;
}

.consent span {
  font-size: .73rem;
  line-height: 1.8;
  color: var(--muted);
}

.submit-button {
  width: 100%;
  min-height: 60px;
}

.form-footnote {
  text-align: center;
  margin-top: 20px;
  font-family: var(--heading);
  color: #b08b5e;
  font-size: .58rem;
  letter-spacing: .25em;
}

.form-error {
  color: #ffcfb5;
  padding: 13px;
  border: 1px solid #b9574144;
  background: #8d291c18;
  margin-bottom: 20px;
  font-size: .78rem;
  line-height: 1.6;
}

.success-screen {
  text-align: center;
  padding: 25px 0;
  animation: riseIn .8s both;
}

.success-emblem {
  color: var(--gold);
  filter: drop-shadow(0 0 25px #e8a34a66);
  animation: successPulse 3s infinite;
}

.success-screen h3 {
  font-family: var(--heading);
  color: var(--gold-light);
  font-size: clamp(1.4rem, 4vw, 2.2rem);
  margin: 25px 0 15px;
  line-height: 1.5;
}

.success-screen p {
  font-size: .85rem;
  line-height: 1.8;
  color: var(--muted);
}

.reference-box {
  padding: 20px;
  margin: 25px auto;
  border: 1px solid #aa794255;
  max-width: 300px;
}

.reference-box small {
  display: block;
  font-size: .6rem;
  letter-spacing: .15em;
  color: var(--muted);
  margin-bottom: 10px;
}

.reference-box strong {
  color: var(--gold-light);
  overflow-wrap: anywhere;
}

/* ================= CONTACT ================= */

.contact-section {
  padding: 90px 6%;
  background: linear-gradient(
    #160d08, #100906
  );
  border-top: 1px solid #ad793533;
}

.contact-grid {
  max-width: 900px;
  margin: auto;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px;
}

.contact-card {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 26px;
  border: 1px solid #b17b3e44;
  background: #27180e66;
  transition:
    transform .5s,
    opacity .8s,
    border-color .3s,
    box-shadow .3s;
}

.contact-card.visible:hover {
  border-color: var(--gold);
  transform: translateY(-5px);
  box-shadow: 0 10px 30px #0004;
}

.contact-icon {
  width: 45px;
  height: 45px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border: 1px solid #b17b3e66;
  color: var(--gold);
}

.contact-details {
  min-width: 0;
}

.contact-card small {
  font-size: .48rem;
  letter-spacing: .13em;
  color: var(--muted);
}

.contact-card h3 {
  font-family: var(--heading);
  font-size: 1.2rem;
  color: var(--gold-light);
  margin: 5px 0;
  line-height: 1.4;
}

.contact-card p {
  font-size: .8rem;
  color: #d2b28c;
  overflow-wrap: anywhere;
}

.contact-arrow {
  margin-left: auto;
  color: var(--gold);
  flex-shrink: 0;
}

/* ================= FOOTER ================= */

footer {
  text-align: center;
  padding: 55px 20px 35px;
  background: #0b0604;
  border-top: 1px solid #ad793533;
}

.footer-brand {
  color: var(--gold);
}

.footer-brand h3 {
  font-family: var(--heading);
  letter-spacing: .25em;
  margin-top: 8px;
  font-size: 1.5rem;
  line-height: 1.5;
}

.footer-brand p {
  font-size: .57rem;
  letter-spacing: .25em;
  margin-top: 8px;
}

footer > p {
  font-size: .8rem;
  color: var(--muted);
  line-height: 1.8;
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 25px;
  margin: 25px 0;
  font-size: .7rem;
  color: #c9ab85;
}

.footer-links a:hover {
  color: var(--gold-light);
}

footer > small {
  font-size: .62rem;
  color: #a18a72;
}

.mobile-register {
  display: none;
}

/* ================= ANIMATION LIBRARY ================= */

@keyframes introExit {
  0%, 85% { opacity: 1; }
  100% { opacity: 0; }
}

@keyframes eclipseEntry {
  from {
    opacity: 0;
    transform: scale(1.4);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes emblemEntry {
  0% {
    opacity: 0;
    transform: scale(.3) rotate(-25deg);
    filter: blur(18px);
  }
  60% {
    opacity: 1;
    transform: scale(1.08) rotate(0);
    filter: drop-shadow(0 0 40px #ffc76b);
  }
  100% {
    transform: scale(1);
    filter: drop-shadow(0 0 20px #ed9b48);
  }
}

@keyframes shockwave {
  0% {
    transform: translate(-50%, -50%) scale(.3);
    opacity: 0;
  }
  15% { opacity: .9; }
  100% {
    transform: translate(-50%, -50%) scale(4);
    opacity: 0;
  }
}

@keyframes introText {
  from {
    opacity: 0;
    transform: translateY(15px);
    filter: blur(5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
    filter: blur(0);
  }
}

@keyframes lineGrow {
  from { transform: scaleX(0); opacity: 0; }
  to { transform: scaleX(1); opacity: 1; }
}

@keyframes introLoad {
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
}

@keyframes orbitPulse {
  0% {
    transform: translate(-50%, -50%) scale(.7);
    opacity: 0;
  }
  40% { opacity: .7; }
  100% {
    transform: translate(-50%, -50%) scale(1.4);
    opacity: 0;
  }
}

@keyframes stormSweep {
  from { transform: translateX(-70%) rotate(-15deg); }
  to { transform: translateX(70%) rotate(-15deg); }
}

@keyframes websiteEnter {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes sunPulse {
  from { transform: scale(.9); opacity: .65; }
  to { transform: scale(1.15); opacity: 1; }
}

@keyframes planetFloat {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-18px); }
}

@keyframes eclipseFloat {
  0%, 100% { transform: translate(0, 0); }
  50% { transform: translate(12px, -15px); }
}

@keyframes coronaPulse {
  from {
    box-shadow:
      0 0 25px #ffcb7d,
      0 0 65px #ed9b46;
  }
  to {
    box-shadow:
      0 0 45px #ffcb7d,
      0 0 100px #ed9b46;
  }
}

@keyframes hazeDrift {
  from { transform: translateX(-8%) rotate(-2deg); }
  to { transform: translateX(8%) rotate(2deg); }
}

@keyframes wormRise {
  0%, 100% {
    transform: translateY(42%) rotate(-7deg);
  }
  35% {
    transform: translateY(5%) rotate(-2deg);
  }
  55% {
    transform: translateY(-5%) rotate(3deg);
  }
  80% {
    transform: translateY(25%) rotate(-3deg);
  }
}

@keyframes wormDust {
  0% {
    transform: translateX(-10%) scale(.7);
    opacity: 0;
  }
  35% { opacity: .8; }
  100% {
    transform: translateX(35%) scale(1.5);
    opacity: 0;
  }
}

@keyframes duneShift {
  from {
    transform: translateX(-1.5%) scaleY(1);
  }
  to {
    transform: translateX(1.5%) scaleY(1.06);
  }
}

@keyframes windFlow {
  from { transform: translateX(-60%) skewX(-20deg); }
  to { transform: translateX(60%) skewX(-20deg); }
}

@keyframes heatShimmer {
  from { transform: translateY(-3px) skewX(-1deg); }
  to { transform: translateY(3px) skewX(1deg); }
}

@keyframes aircraftFly {
  0% {
    transform: translateX(-160px) translateY(0) rotate(-8deg);
  }
  40% {
    transform: translateX(45vw) translateY(-35px) rotate(3deg);
  }
  100% {
    transform: translateX(calc(100vw + 180px))
    translateY(10px) rotate(-5deg);
  }
}

@keyframes wingLeft {
  from { transform: rotate(-8deg) scaleY(.55); }
  to { transform: rotate(8deg) scaleY(1); }
}

@keyframes wingRight {
  from { transform: rotate(8deg) scaleY(.55); }
  to { transform: rotate(-8deg) scaleY(1); }
}

@keyframes aircraftLight {
  0%, 100% { opacity: .45; }
  50% { opacity: 1; }
}

@keyframes flagWave {
  0%, 100% {
    transform: perspective(300px) rotateY(-12deg) skewX(-3deg);
  }
  50% {
    transform: perspective(300px) rotateY(15deg) skewX(5deg);
  }
}

@keyframes metallicShine {
  from { background-position: 0% center; }
  to { background-position: 220% center; }
}

@keyframes titleReveal {
  from {
    opacity: 0;
    transform: scale(.92);
    filter: blur(12px);
  }
  to {
    opacity: 1;
    transform: scale(1);
    filter: blur(0);
  }
}

@keyframes riseIn {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes buttonShine {
  0%, 35% { left: -60%; }
  65%, 100% { left: 130%; }
}

@keyframes arrowBounce {
  0%, 100% {
    transform: translateY(0) rotate(45deg);
    opacity: .5;
  }
  50% {
    transform: translateY(7px) rotate(45deg);
    opacity: 1;
  }
}

@keyframes numberIn {
  from {
    opacity: .3;
    transform: translateY(5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes prizeRotate {
  from {
    transform: translate(-50%, -50%) rotate(0deg);
  }
  to {
    transform: translate(-50%, -50%) rotate(360deg);
  }
}

@keyframes rotateRing {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes successPulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.06); }
}

@keyframes diamondGlow {
  from { opacity: .55; }
  to { opacity: 1; }
}

/* ================= LARGE DESKTOP ================= */

@media (min-width: 1600px) {
  .hero {
    padding-top: 185px;
    padding-bottom: 100px;
  }

  .hero-content {
    max-width: 1450px;
  }

  .hero h1 {
    font-size: 8.5rem;
  }

  .hero-description {
    font-size: 1.6rem;
  }
}

/* ================= TABLETS ================= */

@media (max-width: 1000px) {
  .navbar {
    padding: 0 4%;
  }

  .nav-links {
    gap: 20px;
  }

  .hero h1 {
    font-size: clamp(3rem, 9vw, 6rem);
  }

  .hero {
    padding-top: 185px;
  }

  .house-grid {
    gap: 15px;
  }

  .house-card {
    padding: 25px 15px;
  }

  .contact-card {
    gap: 12px;
    padding: 20px;
  }

  .banner-left-two,
  .banner-right-one {
    opacity: .5;
  }
}

/* ================= MOBILE ================= */

@media (max-width: 700px) {
  html {
    scroll-padding-top: 78px;
  }

  .navbar,
  .navbar.scrolled {
    height: 68px;
    padding: 0 20px;
  }

  .brand strong {
    font-size: .85rem;
  }

  .brand small {
    font-size: .42rem;
  }

  .brand img,
  .brand svg {
    width: 40px;
    height: 40px;
  }

  .menu-toggle {
    display: block;
  }

  .menu-toggle.active span:nth-child(1) {
    transform: translateY(7px) rotate(45deg);
  }

  .menu-toggle.active span:nth-child(2) {
    opacity: 0;
  }

  .menu-toggle.active span:nth-child(3) {
    transform: translateY(-7px) rotate(-45deg);
  }

  .nav-links {
    position: absolute;
    top: 68px;
    left: 0;
    right: 0;
    background: #140b08fa;
    border-bottom: 1px solid #b47b3b66;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    padding: 25px;
    gap: 0;
    opacity: 0;
    visibility: hidden;
    transform: translateY(-12px);
    transition:
      opacity .3s,
      transform .3s,
      visibility .3s;
  }

  .nav-links.open {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
  }

  .nav-links a {
    padding: 17px 12px;
    border-bottom: 1px solid #b47b3b22;
  }

  .nav-links a::after {
    display: none;
  }

  .nav-links .nav-register {
    margin-top: 15px;
    text-align: center;
    border: 1px solid var(--bronze);
  }

  .hero {
    min-height: 100svh;
    padding: 175px 16px 65px;
  }

  .hero-top {
    top: 85px;
    left: 20px;
    right: 20px;
  }

  .nirma-image {
    width: 105px;
  }

  .nirma-wordmark strong {
    font-size: 1.2rem;
  }

  .nirma-wordmark span {
    font-size: .5rem;
  }

  .nirma-wordmark small {
    font-size: .35rem;
  }

  .edition {
    font-size: .48rem;
    letter-spacing: .12em;
  }

  .hero-presenter {
    gap: 10px;
    letter-spacing: .25em;
    margin-bottom: 25px;
  }

  .hero-presenter span {
    width: 20px;
  }

  .hero h1 {
    display: flex;
    flex-direction: column;
    font-size: clamp(2.5rem, 11.5vw, 4.7rem);
    line-height: 1.15;
    letter-spacing: -.025em;
    gap: 0;
  }

  .title-the {
    font-size: 1.2rem;
  }

  .title-orbit {
    width: 90%;
  }

  .title-orbit-inner {
    width: 95%;
  }

  .hero-tagline {
    font-size: .62rem;
    letter-spacing: .12em;
    gap: 10px;
  }

  .hero-description {
    margin: 18px auto;
    font-size: 1.1rem;
    line-height: 1.6;
  }

  .hero-prize {
    min-width: 0;
    gap: 8px;
    padding: 18px 32px 20px;
  }

  .hero-prize .hero-prize-value {
    font-size: clamp(2.5rem, 10vw, 3.5rem);
    line-height: 1.3;
  }

  .hero-prize .hero-prize-label {
    font-size: .68rem;
    line-height: 1.6;
  }

  .hero-date {
    margin: 22px 0;
    letter-spacing: .1em;
    gap: 10px;
    font-size: .82rem;
  }

  .gold-button {
    padding: 16px 23px;
    font-size: .72rem;
  }

  .planet-large {
    width: 120px;
    top: 17%;
    right: -5%;
  }

  .planet-small {
    width: 48px;
    top: 26%;
    right: 30%;
  }

  .eclipse {
    width: 100px;
    left: 25%;
    top: 20%;
  }

  .worm-container {
    width: 48vw;
    left: -15%;
    bottom: 18%;
  }

  .citadel {
    width: 55vw;
    right: -10%;
    bottom: 14%;
  }

  .house-banner {
    width: 48px;
    height: 220px;
    opacity: .6;
  }

  .banner-left-one {
    left: -9px;
  }

  .banner-right-two {
    right: -9px;
  }

  .banner-left-two,
  .banner-right-one {
    display: none;
  }

  .hero-coordinate {
    display: none;
  }

  .countdown-section {
    padding: 55px 15px;
  }

  .countdown {
    gap: 10px;
    max-width: 390px;
  }

  .about-section,
  .registration-section,
  .contact-section {
    padding: 70px 20px;
  }

  .section-heading {
    margin-bottom: 35px;
  }

  .section-heading p {
    font-size: .82rem;
    line-height: 1.9;
  }

  .eyebrow {
    font-size: .56rem;
    letter-spacing: .22em;
  }

  .house-grid {
    grid-template-columns: 1fr;
    max-width: 400px;
    gap: 20px;
  }

  .house-card {
    min-height: 260px;
    padding: 25px;
  }

  .house-symbol {
    width: 85px;
    height: 85px;
    margin: 15px auto;
  }

  .prize-section {
    padding: 75px 15px;
  }

  .prize-content p {
    font-size: 1.2rem;
  }

  .prize-orbit-one {
    width: 350px;
    height: 350px;
  }

  .prize-orbit-two {
    width: 420px;
    height: 420px;
  }

  .prize-orbit-three {
    width: 500px;
    height: 500px;
  }

  .registration-frame {
    padding: 27px 20px;
  }

  .form-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .contact-grid {
    grid-template-columns: 1fr;
  }

  .contact-card {
    padding: 20px;
  }

  .intro-emblem {
    width: 160px;
    height: 160px;
  }

  .intro-orbit {
    top: 80px;
    width: 210px;
    height: 210px;
  }

  .orbit-two {
    width: 250px;
    height: 250px;
  }

  .orbit-three {
    width: 290px;
    height: 290px;
  }

  .shockwave {
    top: 80px;
  }

  .skip-intro {
    bottom: 20px;
    right: 20px;
  }

  .intro-loading {
    bottom: 85px;
  }

  footer {
    padding-bottom: 110px;
  }

  .mobile-register {
    position: fixed;
    left: 50%;
    bottom: max(14px, env(safe-area-inset-bottom));
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 15px;
    width: min(300px, calc(100% - 40px));
    min-height: 46px;
    background: linear-gradient(
      110deg, #a66c32, #f3d29a, #c28a45
    );
    border: 1px solid #ffe0a4;
    color: #211108;
    font-family: var(--heading);
    font-size: .7rem;
    font-weight: 800;
    letter-spacing: .15em;
    box-shadow: 0 8px 35px #0009;
    transform: translate(-50%, 120px);
    opacity: 0;
    visibility: hidden;
    transition:
      transform .4s,
      opacity .4s,
      visibility .4s;
    z-index: 90;
  }

  .mobile-register.show {
    transform: translate(-50%, 0);
    opacity: 1;
    visibility: visible;
  }

  .website:has(#register:focus-within) .mobile-register,
  .website:has(#register:target) .mobile-register {
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
  }
}

/* ================= SMALL PHONES ================= */

@media (max-width: 350px) {
  .hero {
    padding-left: 10px;
    padding-right: 10px;
  }

  .hero h1 {
    font-size: clamp(2rem, 11.5vw, 2.5rem);
  }

  .hero-tagline {
    font-size: .53rem;
    gap: 7px;
  }

  .hero-prize {
    padding: 16px 25px 18px;
  }

  .hero-prize .hero-prize-value {
    font-size: 2.3rem;
  }

  .hero-date {
    font-size: .7rem;
  }

  .registration-section {
    padding-left: 12px;
    padding-right: 12px;
  }

  .registration-frame {
    padding: 24px 16px;
  }

  .contact-card {
    padding: 15px;
    gap: 10px;
  }

  .contact-icon {
    width: 35px;
    height: 35px;
  }

  .countdown {
    gap: 6px;
  }

  .countdown-label {
    font-size: .44rem;
  }

  .intro-content p {
    letter-spacing: .2em;
  }

  .intro-content h2 {
    font-size: 1.8rem;
  }
}

/* ================= SHORT LANDSCAPE SCREENS ================= */

@media (max-height: 500px) and (orientation: landscape) {
  .intro-content {
    transform: scale(.7);
  }

  .hero {
    min-height: 750px;
  }

  .intro-loading {
    bottom: 20px;
  }
}

/* ================= MOBILE PERFORMANCE ================= */

@media (hover: none) and (pointer: coarse) {
  .house-card.visible:hover,
  .contact-card.visible:hover,
  .gold-button:hover {
    transform: none;
  }

  .sky-haze,
  .desert-wind {
    filter: blur(8px);
  }

  .worm-dust {
    filter: blur(6px);
  }

  .prize-orbit-three {
    display: none;
  }
}

/* ================= ACCESSIBILITY ================= */

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  *,
  *::before,
  *::after {
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .01ms !important;
  }

  .reveal {
    opacity: 1;
    transform: none;
  }

  .sand-canvas,
  .ornithopter,
  .desert-wind {
    display: none;
  }
}
`;

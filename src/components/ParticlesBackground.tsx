import { useEffect, useMemo, useState } from "react";
import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { initParticlesEngine } from "@tsparticles/react";
import type { ISourceOptions } from "@tsparticles/engine";

export default function ParticlesBackground() {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setIsReady(true);
    });
  }, []);

  const options = useMemo<ISourceOptions>(
    () => ({
      background: {
        color: {
          value: "#0b0d10"
        }
      },
      fpsLimit: 120,
      interactivity: {
        detectsOn: "window",
        events: {
          onHover: {
            enable: true,
            mode: "repulse"
          },
          resize: {
            enable: true
          }
        },
        modes: {
          repulse: {
            distance: 120,
            duration: 0.3
          }
        }
      },
      particles: {
        color: {
          value: ["#d1d5db", "#94a3b8", "#9ca3af"]
        },
        links: {
          color: "#4b5563",
          distance: 140,
          enable: true,
          opacity: 0.25,
          width: 1
        },
        move: {
          direction: "none",
          enable: true,
          outModes: {
            default: "out"
          },
          random: true,
          speed: 1.3,
          straight: false
        },
        number: {
          density: {
            enable: true,
            area: 900
          },
          value: 90
        },
        opacity: {
          value: {
            min: 0.2,
            max: 0.55
          }
        },
        shape: {
          type: "circle"
        },
        size: {
          value: {
            min: 1,
            max: 3.5
          }
        }
      },
      detectRetina: true
    }),
    []
  );

  if (!isReady) {
    return null;
  }

  return <Particles id="tsparticles" options={options} className="particles-canvas" />;
}

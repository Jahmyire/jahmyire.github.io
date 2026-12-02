import Starfield from "../components/Starfield";
import Portfolio from "../components/Portfolio";
import LightRays from "../components/ui/LightRays";

export default function Home() {
  return (
    <>
      <Starfield />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-screen z-[5] pointer-events-none"
      >
        <LightRays
          raysOrigin="top-center"
          raysColor="#ffffff"
          raysSpeed={1}
          lightSpread={0.5}
          rayLength={3}
          followMouse={true}
          mouseInfluence={0.1}
          noiseAmount={0}
          distortion={0}
          pulsating={false}
          fadeDistance={1}
          saturation={1}
        />
      </div>
      <Portfolio />
    </>
  );
}

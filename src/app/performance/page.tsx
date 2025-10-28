import Hero from "@/components/hero";
import performanceImg from "../../../public/performance.jpg";
export default function PerformancePage() {
  return (
    <div>
      <Hero
        imageData={performanceImg}
        altText="welding"
        title="We serve high performance applications"
      />
    </div>
  );
}


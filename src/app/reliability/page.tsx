import Hero from "@/components/hero";
import reliabilityImg from "../../../public/reliability.jpg";
export default function ReliabilityPage() {
  return (
    <div>
      <Hero
        imageData={reliabilityImg}
        altText="welding"
        title="Super high reliability hosting"
      />
    </div>
  );
}


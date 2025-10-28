import Hero from "@/components/hero";
import imageData from "../../public/home.jpg";
export default function Home() {
  return (
    <div>
      <Hero
        imageData={imageData}
        altText="Home Image"
        title="Professional Cloud Hosting"
      />
      <h1>Hello World</h1>
    </div>
  );
}

import Hero from "@/components/home/Hero";
import WebHostingPlan from "@/components/home/WebHostingPlan";

export default function HomePage() {
  return (
    <div>
        <Hero />
        <h2 className="text-4xl font-bold text-center my-7 text-gray-900">
            Choose Your Web Hosting Plan
        </h2>
        <div className="container m-auto flex flex-wrap items-center my-7 justify-center md:gap-7">
            <WebHostingPlan />
            <WebHostingPlan />
            <WebHostingPlan />
        </div>
    </div>
  );
}

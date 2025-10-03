import Image from "next/image";
import { Button } from "@/components/ui/button";

const services = [
  {
    title: "Brand Strategy",
    description: "Defining your unique voice and market position to build a lasting brand identity.",
  },
  {
    title: "Digital Marketing",
    description: "Creating impactful campaigns that convert and resonate with your target audience.",
  },
  {
    title: "Content Creation",
    description: "Telling your story through compelling visuals, copy, and multimedia experiences.",
  },
  {
    title: "Web Design",
    description: "Building beautiful, high-performance digital experiences that are intuitive and engaging.",
  },
  {
    title: "SEO & Analytics",
    description: "Driving growth through data-driven insights and optimizing your online presence.",
  },
  {
    title: "Social Media",
    description: "Engaging your audience, building a community, and amplifying your brand message.",
  },
];

const portfolio = [
  {
    title: "Project Alpha",
    description: "A complete brand overhaul for a leading tech startup, resulting in a 200% increase in market recognition.",
    image: "https://picsum.photos/seed/project1/800/600",
    imageHint: "modern branding"
  },
  {
    title: "Project Beta",
    description: "A viral digital marketing campaign for a global fashion brand, reaching over 50 million unique users.",
    image: "https://picsum.photos/seed/project2/800/600",
    imageHint: "fashion campaign"
  },
  {
    title: "Project Gamma",
    description: "An award-winning website redesign for an e-commerce platform, boosting conversions by 40%.",
    image: "https://picsum.photos/seed/project3/800/600",
    imageHint: "ecommerce design"
  },
  {
    title: "Project Delta",
    description: "A content strategy that positioned a B2B client as a thought leader, generating a 5x increase in qualified leads.",
    image: "https://picsum.photos/seed/project4/800/600",
    imageHint: "content strategy"
  }
];

export default function Home() {
  return (
    <div className="w-full min-h-screen bg-white text-black">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Hero Section */}
        <div className="pt-32 pb-16">
          <div className="flex flex-col items-center justify-center space-y-4">
            <Image
              src="https://picsum.photos/seed/fragment1/1200/300"
              alt="High-end product detail top"
              width={1200}
              height={300}
              className="w-full h-auto object-contain"
              data-ai-hint="luxury product"
            />
            <Image
              src="https://picsum.photos/seed/fragment2/1200/300"
              alt="High-end product detail middle"
              width={1200}
              height={300}
              className="w-full h-auto object-contain"
              data-ai-hint="sleek gadget"
            />
            <Image
              src="https://picsum.photos/seed/fragment3/1200/300"
              alt="High-end product detail bottom"
              width={1200}
              height={300}
              className="w-full h-auto object-contain"
              data-ai-hint="modern design"
            />
          </div>
        </div>

        {/* Services Section */}
        <div className="py-24">
          <h2 className="text-4xl font-medium tracking-tight text-center mb-16">
            Our Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {services.map((service) => (
              <div key={service.title} className="bg-white p-6 text-center">
                <h3 className="text-xl font-medium mb-3">{service.title}</h3>
                <p className="text-base text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Portfolio Section */}
        <div className="py-24">
           <h2 className="text-4xl font-medium tracking-tight text-center mb-16">
            Our Work
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {portfolio.map((item) => (
              <div key={item.title}>
                 <Image
                  src={item.image}
                  alt={item.title}
                  width={800}
                  height={600}
                  className="w-full h-auto object-cover mb-6"
                  data-ai-hint={item.imageHint}
                />
                <h3 className="text-2xl font-medium mb-2">{item.title}</h3>
                <p className="text-base text-gray-600 mb-4">{item.description}</p>
                <Button variant="link" className="text-black px-0">View Case Study</Button>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

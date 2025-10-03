import Image from "next/image";

const services = [
  {
    title: "Brand Strategy",
    description: "Defining your unique voice and market position.",
  },
  {
    title: "Digital Marketing",
    description: "Creating impactful campaigns that convert.",
  },
  {
    title: "Content Creation",
    description: "Telling your story through compelling visuals and copy.",
  },
  {
    title: "Web Design",
    description: "Building beautiful, high-performance digital experiences.",
  },
  {
    title: "SEO & Analytics",
    description: "Driving growth through data-driven insights.",
  },
  {
    title: "Social Media",
    description: "Engaging your audience and building a community.",
  },
];

export default function Home() {
  return (
    <div className="w-full min-h-screen bg-white text-black">
      <div className="container mx-auto px-4 md:px-6 pt-32 pb-16">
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

        <div className="mt-24 pt-16">
          <h2 className="text-4xl font-medium tracking-tight text-center mb-12">
            Our Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {services.map((service) => (
              <div key={service.title} className="bg-white p-6">
                <h3 className="text-xl font-medium mb-2">{service.title}</h3>
                <p className="text-base text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

import Image from "next/image";

export default function Home() {
  return (
    <div className="w-full min-h-screen bg-white text-black">
      <div className="container mx-auto px-4 md:px-6 pt-32">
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
    </div>
  );
}

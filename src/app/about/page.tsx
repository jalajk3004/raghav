export default function AboutPage() {
  return (
    <div className="max-w-container-max mx-auto px-margin py-stack-lg min-h-[70vh]">
      <div className="mb-stack-md flex items-center justify-between border-b border-white/10 pb-stack-sm">
        <h1 className="font-h1 text-h2 text-primary">About Elite Striker</h1>
      </div>
      <div className="max-w-3xl">
        <p className="font-body-lg text-body-lg text-on-surface-variant mb-6">
          Elite Striker was born out of a relentless passion for the beautiful game. 
          We believe that every champion deserves gear that matches their ambition.
        </p>
        <p className="font-body-lg text-body-lg text-on-surface-variant mb-6">
          Our mission is to provide high-end athletic equipment that blends the 
          intensity of night-time stadium lights with a premium, futuristic aesthetic.
          We cater to athletes who demand nothing but the best from their gear.
        </p>
        <div className="mt-stack-md grid grid-cols-1 md:grid-cols-2 gap-gutter">
          <div className="bg-[#121212]/80 backdrop-blur-md border border-white/10 rounded-lg p-8">
            <h3 className="font-h3 text-h3 text-primary mb-4 text-xl">Our Vision</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              To be the leading innovator in football equipment, empowering players worldwide.
            </p>
          </div>
          <div className="bg-[#121212]/80 backdrop-blur-md border border-white/10 rounded-lg p-8">
            <h3 className="font-h3 text-h3 text-primary mb-4 text-xl">Quality First</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              We never compromise. Every product is rigorously tested for peak performance.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

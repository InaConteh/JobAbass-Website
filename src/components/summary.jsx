export default function Summary() {
  return (
    <section className="relative py-20 px-10 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 overflow-hidden ">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-60 h-60 bg-purple-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-60 h-60 bg-blue-500 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent leading-tight mb-6">
          My Legacy
        </h1>
        <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
          My story has no doubt had a very significant influence on the lives of hundreds of thousands in my home nation and around the world. My prayer and wish is that this platform will provide the source of motivation and transformation for countless more lives all around the world.
        </p>
      </div>
    </section>
  );
}

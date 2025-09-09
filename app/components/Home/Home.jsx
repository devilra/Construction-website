"use client";

const HomePage = () => {
  return (
    <div>
      <section
        className="relative md:mb-48 h-screen flex items-center"
        style={{
          backgroundImage: `url("/home/h1.jpg")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay for dark effect */}
        <div className="absolute inset-0 bg-black/45"></div>

        {/* Content */}
        <div className="relative z-10 max-w-6xl px-8 flex flex-col md:flex-row items-center justify-between w-full">
          {/* Left Content */}
          <div className="text-white md:mt-36 md:w-1/2">
            <p className="flex items-center gap-2 text-orange-400 font-semibold">
              🏆 5th Consistent Award Winning Year!
            </p>
            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mt-4">
              Modern Design <br /> Solutions
            </h1>
            <p className="mt-4 text-lg text-gray-200">
              A descriptive paragraph that tells clients how good you are and
              proves that you are the best choice.
            </p>
            <button className="mt-6 px-6 py-3 bg-orange-500 hover:bg-orange-600 rounded-full text-lg font-medium shadow-lg">
              See Our Projects →
            </button>
          </div>

          {/* Right Image */}
          <div className="absolute md:-right-24 md:top-36  md:w-1/2 flex justify-center mt-10 md:mt-0">
            <img
              src="/home/h2.jpg"
              alt="Design"
              className="relative  md:static w-[300px] md:w-[650px] md:h-[520px] rounded-lg shadow-lg"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

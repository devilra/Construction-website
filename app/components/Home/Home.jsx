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
      {/* section-2 */}

      <section className="relative py-20 md:pb-36 md:mt-16 bg-white overflow-hidden">
        <h1 className="absolute top-5 md:left-5 text-[20px] md:text-[115px] text-gray-200 opacity-20 select-none tracking-wide font-extrabold">
          INTERIOR DESIGN
        </h1>
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-4xl pt-16 font-bold text-gray-900">
              Interior Design Doesn't Have to Be <br />
              <span className="text-black">
                Expensive or Complicated! It Should Be <br /> Smart & User
                Friendly
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-10 md:gap-32 md:pt-36  items-center">
            {/* Left Image */}

            {/* drop shadow */}

            {/* <div>
              <img
                src="/home/h3.jpg"
                alt="Team"
                className="rounded-lg w-full object-cover drop-shadow-[0_5px_25px_rgba(128,128,128,0.7)]"
              />
            </div> */}

            {/* normal shadow   */}
            <div>
              <img
                src="/home/h3.jpg"
                alt="Team"
                className="rounded-lg w-full object-cover shadow-[10px_0_35px_rgba(128,128,128,0.6),0_10px_100px_rgba(112,128,144,0.6)]"
              />
            </div>

            {/* Right Text */}
            <div>
              <p className="uppercase font-semibold text-[12px] tracking-[1px]  mb-2">
                Established MMXVIII
              </p>
              <h3 className="text-3xl font-bold leading-[40px] mb-4">
                Interior Design Firm Based in New York
              </h3>
              <p className="text-gray-500 font-[100] leading-[30px] md:pr-20">
                A descriptive paragraph that tells clients how good you are and
                proves that you are the best choice that they’ve made. This
                paragraph is also for those who are looking out for a reliable
                interior design firm.
              </p>
              <p className="md:pr-20 text-gray-500 font-[100] leading-[30px] py-10 ">
                You can use a few enticing words and flaunt your capabilities
                that will attract future clients and encourage them to hire you
                right away.
              </p>
              <button className="border border-neutral-700 rounded-full px-5 py-2 text-sm hover:bg-black hover:text-white transition ease-in-out duration-300 cursor-pointer">
                Know More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* section-3 */}

      <section className="pb-36">
        <div
          style={{ backgroundImage: 'url("/home/h4.jpg")' }}
          className="h-[600px] relative bg-cover"
        >
          <div className="absolute right-10 -bottom-32 shadow h-[550px] w-[480px] bg-white rounded">
            <div className="py-10 px-10 ">
              <h5 className="font-semibold text-[12px] md:py-2 tracking-[1px]">
                OUR RECENT
              </h5>
              <h1 className="text-[33px] py-2 font-bold">
                Award Winning Projects
              </h1>
              <p className="md:pr-20 text-gray-500 font-[100] leading-[30px] py-3 ">
                A descriptive paragraph that tells clients how good you are and
                proves that you are the best choice that they’ve made.
              </p>
              <p className="md:pr-20 text-gray-500 font-[100] leading-[30px] py-3 ">
                This paragraph is also for those who are looking out for a
                reliable interior design firm.
              </p>

              <ul className="list-disc marker:text-orange-300 marker:text-4xl pl-6">
                <li>NY Interior Design Firm of The Year - 2020</li>
                <li>US Best Interior Firm - 2020</li>
                <li>International Design Awards Nominee - 2019</li>
              </ul>
              <button className="border my-5 border-neutral-700 rounded-full px-5 py-2 text-sm hover:bg-black hover:text-white transition ease-in-out duration-300 cursor-pointer">
                View All Projects
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

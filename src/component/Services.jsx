import React from "react";

const servicesData = [
  {
    title: "Airline/Train",
    img: "https://w7.pngwing.com/pngs/997/403/png-transparent-airplane-flight-fixed-wing-aircraft-airliner-airplane-photography-mode-of-transport-airplane-thumbnail.png",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt placeat natus veritatis consequatur",
  },
  {
    title: "Magazine/Newspaper",
    img: "https://w7.pngwing.com/pngs/990/116/png-transparent-graphic-design-concept-art-magazine-magazine-ad-furniture-logo-brochure-thumbnail.png",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt placeat natus veritatis consequatur",
  },
  {
    title: "Banner",
    img: "https://w7.pngwing.com/pngs/708/357/png-transparent-best-ad-text-photography-logo-thumbnail.png",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt placeat natus veritatis consequatur",
  },
  {
    title: "TV/Radio",
    img: "https://w7.pngwing.com/pngs/534/533/png-transparent-value-added-special-offer-text-people-orange-thumbnail.png",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt placeat natus veritatis consequatur",
  },
  {
    title: "Magazine/Newspaper",
    img: "https://w7.pngwing.com/pngs/990/116/png-transparent-graphic-design-concept-art-magazine-magazine-ad-furniture-logo-brochure-thumbnail.png",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt placeat natus veritatis consequatur",
  },
  {
    title: "Magazine/Newspaper",
    img: "https://w7.pngwing.com/pngs/990/116/png-transparent-graphic-design-concept-art-magazine-magazine-ad-furniture-logo-brochure-thumbnail.png",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt placeat natus veritatis consequatur",
  },
];

const Services = () => {
  return (
    <div className="relative">
      <h1
        className="absolute mt-16 left-1/2 
                 -translate-x-1/2 -translate-y-1/2 
                 text-white font-bold text-4xl"
      >
        Our Services
      </h1>
      <div className="flex flex-wrap gap-16 p-24 mx-36">
        {servicesData.map((service, index) => (
          <div
            key={index}
            className="w-60 h-72 border-[4px] border-[#238284] rounded-2xl p-2 bg-[#1f2533]"
          >
            <h1 className="text-white font-bold mb-2">{service.title}</h1>
            <div className="">
              <img
                className="rounded-xl w-full h-32 object-cover mb-2"
                src={service.img}
                alt={service.title}
              />
            </div>
            <p className="text-white text-sm">{service.desc}</p>
          </div>
        ))}
      </div>

      <div className=" w-[80%] h-64 mx-28">
        <div className="w-3/4">
          <h1 className="text-white text-3xl font-bold">
            Confused? <br />
            We Can Help You Plan the perferct Campaign
          </h1>
          <p className="text-white">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam,
            sapiente.lorem10 Lorem ipsum dolor sit amet consectetur adipisicing
            elit. Nisi dolore asperiores nam accusamus fugit deserunt amet ab
            voluptatem facilis repellat.
          </p>
        </div>
        <div className="bg-red-400 ">
          <img
            src="https://pngtree.com/freepng/web-development-illustration-modern_4461018.html"
            alt=""
          />
        </div>

        <div className="text-3xl">
            <h1 className="text-5xl text-white mt-16">FAQ's</h1>
           

        </div>
      </div>
    </div>
  );
};

export default Services;

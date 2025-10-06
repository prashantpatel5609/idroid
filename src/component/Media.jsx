import React from 'react'

const Media = () => {
  const cards = [
    {
      title: "Cinema",
      img: "https://w7.pngwing.com/pngs/275/309/png-transparent-cinema-film-popcorn-food-film-poster-clapperboard-thumbnail.png"
    },
    {
      title: "Newspaper",
      img: "https://w7.pngwing.com/pngs/596/47/png-transparent-newspaper-drawing-newspaper-journalism-a-pencil-illustration-a-newspaper-feature-pencil-text-color-pencil-thumbnail.png"
    },
    {
      title: "Digital Display",
      img: "https://w7.pngwing.com/pngs/479/244/png-transparent-digital-marketing-display-advertising-online-advertising-mobile-ads-thumbnail.png"
    },
    {
      title: "Influencer",
      img: "https://w7.pngwing.com/pngs/1012/424/png-transparent-infographic-influencers-infographic-gadget-text-thumbnail.png"
    },
     {
      title: "Location",
      img: "https://w7.pngwing.com/pngs/897/784/png-transparent-location-pin-location-location-pointer-map-navigation-gps-3d-icon-thumbnail.png"
    },
    
    {
      title: "Magazine",
      img: "https://w7.pngwing.com/pngs/556/35/png-transparent-magazine-open-guidebook-magazine-cover-miscellaneous-gadget-brochure-thumbnail.png"
    },
    {
      title: "Digital Display",
      img: "https://w7.pngwing.com/pngs/479/244/png-transparent-digital-marketing-display-advertising-online-advertising-mobile-ads-thumbnail.png"
    },
    {
      title: "Newspaper",
      img: "https://w7.pngwing.com/pngs/596/47/png-transparent-newspaper-drawing-newspaper-journalism-a-pencil-illustration-a-newspaper-feature-pencil-text-color-pencil-thumbnail.png"
    },
    {
      title: "Location",
      img: "https://w7.pngwing.com/pngs/897/784/png-transparent-location-pin-location-location-pointer-map-navigation-gps-3d-icon-thumbnail.png"
    },
    
    {
      title: "Outdoor Panels",
      img: "https://w7.pngwing.com/pngs/96/660/png-transparent-outdoor-advertising-panels-outdoor-advertising-panels-cities-large-billboards-show-pictures-thumbnail.png"
    },
    {
      title: "Outdoor Panels",
      img: "https://w7.pngwing.com/pngs/96/660/png-transparent-outdoor-advertising-panels-outdoor-advertising-panels-cities-large-billboards-show-pictures-thumbnail.png"
    },
    {
      title: "TV",
      img: "https://w7.pngwing.com/pngs/680/827/png-transparent-tv-frame-frame-tv-decoration-thumbnail.png"
    },
    {
      title: "Radio",
      img: "https://w7.pngwing.com/pngs/894/671/png-transparent-computer-icons-value-added-added-value-others-miscellaneous-service-logo-thumbnail.png"
    },
    
    {
      title: "Sports",
      img: "https://w7.pngwing.com/pngs/680/827/png-transparent-tv-frame-frame-tv-decoration-thumbnail.png"
    },
   
  ];

  return (
    <div className="flex flex-wrap gap-6 p-28 mt-8">
      {cards.map((card, index) => (
        <div 
          key={index} 
          className='h-32 w-32 bg-[#1f313a] text-white font-bold rounded-xl flex flex-col items-center shadow-cyan-500/50 border-[2px] border-[#248e90]'
        >
          <div className='w-full h-[83%] rounded-xl flex items-center justify-center'>
            <img 
              className='rounded-xl max-h-full max-w-full object-contain' 
              src={card.img} 
              alt={card.title} 
            />
          </div>
          <h2 className="text-sm text-center">{card.title}</h2>
        </div>
      ))}
    </div>
  )
}

export default Media

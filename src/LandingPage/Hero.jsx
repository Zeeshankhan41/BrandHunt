import React from 'react';
import { motion } from 'framer-motion';
import HeroBg from '../assets/images/Hero.jpg';

const Hero = () => {
  // Animation variants
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.2
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <motion.section 
      className="text-textcolor min-h-[80vh] flex items-center relative"
      style={{
        backgroundImage: `url(${HeroBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
      initial="hidden"
      animate="visible"
      variants={container}
    >
      <div className="absolute inset-0 bg-black/40 z-0"></div>
      
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
        <motion.div 
          className="flex flex-col justify-center space-y-6"
          variants={container}
        >
          <motion.h1 
            className="text-3xl md:text-4xl font-bold leading-tight"
            variants={item}
          >
            Your Trusted Partner for<br className="hidden md:block" />
            <span className="text-secondary"> Comprehensive Technical Services</span>
          </motion.h1>
          
          <motion.p 
            className="text-lg text-white/90"
            variants={item}
          >
            From tiling to HVAC, plumbing to plastering — <strong>BRAND HUNT TECHNICAL SERVICES L.L.C</strong> delivers high-quality, reliable solutions for residential and commercial spaces across the UAE.
          </motion.p>
          
          <motion.div 
            className="flex space-x-4 pt-8"
            variants={item}
          >
            <button className="bg-secondary text-textcolor px-6 py-3 rounded-lg text-sm font-semibold hover:bg-secondary/80 transition-all">
              Request a Quote
            </button>
            <button className="border border-white/60 text-white px-6 py-3 rounded-lg text-sm font-semibold hover:bg-white/10 transition-all">
              Learn More
            </button>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Hero;

// import React, { useState, useEffect } from 'react';
// import Img1 from '../assets/images/Hero.jpg';
// import Img2 from '../assets/images/Hero.jpg';
// import Img3 from '../assets/images/Hero.jpg';

// const images = [Img1, Img2, Img3];

// const Hero = () => {
//   const [current, setCurrent] = useState(0);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
//     }, 4000); // change slide every 4 seconds

//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <section className="bg-custom-gradient text-textcolor min-h-[80vh] flex items-center">
//       <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-8">
//         {/* Left Side Text */}
//         <div className="flex flex-col justify-center space-y-6">
//           <h1 className="text-3xl md:text-4xl font-bold leading-tight">
//             Your Trusted Partner for<br className="hidden md:block" />
//             <span className="text-secondary"> Comprehensive Technical Services</span>
//           </h1>
//           <p className="text-lg text-white/90">
//             From tiling to HVAC, plumbing to plastering — <strong>BRAND HUNT TECHNICAL SERVICES L.L.C</strong> delivers high-quality, reliable solutions for residential and commercial spaces across the UAE.
//           </p>
//           <div className="flex space-x-4 pt-8">
//             <button className="bg-secondary text-textcolor px-6 py-3 rounded-lg text-sm font-semibold hover:bg-secondary/80 transition-all">
//               Request a Quote
//             </button>
//             <button className="border border-white/60 text-white px-6 py-3 rounded-lg text-sm font-semibold hover:bg-white/10 transition-all">
//               Learn More
//             </button>
//           </div>
//         </div>

//         {/* Right Side: Image Slider */}
//         <div className="hidden md:flex items-center justify-center relative w-full max-w-md">
//           <img
//             src={images[current]}
//             alt={`Slide ${current + 1}`}
//             className="w-full h-auto rounded-xl shadow-lg transition-all duration-700"
//           />
//           {/* Optional: Dots */}
//           <div className="absolute bottom-3 flex space-x-2 justify-center w-full">
//             {images.map((_, index) => (
//               <div
//                 key={index}
//                 className={`w-3 h-3 rounded-full ${index === current ? 'bg-secondary' : 'bg-white/50'} transition-all`}
//               />
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Hero;

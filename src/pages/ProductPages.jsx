// import React from 'react';
// import { useParams } from 'react-router-dom';
// import productList from '../data/ProductList';

// const ProductPage = () => {
//   const { slug } = useParams();
//   const product = productList.find((item) => item.slug === slug);

//   if (!product)
//     return (
//       <div className="text-center py-20 text-2xl font-roboto text-gray-800">
//         Product Not Found
//       </div>
//     );

//   return (
//     <div className="bg-white">
//       <style>
//         {`
//           .hero-image {
//             transition: transform 0.5s ease;
//           }
//           .hero-section:hover .hero-image {
//             transform: scale(1.05);
//           }
//         `}
//       </style>

//       {/* Hero Section */}
//       <div className="relative w-full h-[60vh] sm:h-[70vh] overflow-hidden bg-black hero-section">
//         <img
//           src={product.heroImage}
//           alt={product.title}
//           className="w-full h-full object-cover hero-image"
//         />
//         <div className="absolute inset-0 bg-black bg-opacity-50" />
//         <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 z-10">
//           <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-roboto text-secondary mb-4">
//             {product.title}
//           </h1>
//           {product.heroDescription && (
//             <p className="max-w-3xl text-base sm:text-lg md:text-xl text-gray-200">
//               {product.heroDescription}
//             </p>
//           )}
//         </div>
        
//       </div>

//       {/* Related Services - Alternating Layout */}
//       {product.relatedServices && product.relatedServices.length > 0 && (
//         <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 space-y-16">
//           {product.relatedServices.map((service, index) => (
//             <div
//               key={index}
//               className={`grid md:grid-cols-2 gap-8 items-center ${index % 2 === 1 ? 'md:flex-row-reverse' : ''
//                 }`}
//             >
//               {/* Image */}
//               <div className={`${index % 2 === 1 ? 'md:order-2' : ''}`}>
//                 <img
//                   src={service.image}
//                   alt={service.title}
//                   className="w-full h-72 object-cover rounded-lg shadow-md"
//                 />
//               </div>

//               {/* Text */}
//               <div className={`${index % 2 === 1 ? 'md:order-1' : ''}`}>
//                 <h2 className="text-2xl sm:text-3xl font-bold text-secondary mb-4">
//                   {service.title}
//                 </h2>
//                 <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
//                   {service.description}
//                 </p>
//               </div>
              
//             </div>
//           ))}
//         </div>
//       )}

//       {/* Sections */}
//       <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-12 sm:pb-20">
//         {product.sections?.map((section, idx) => (
//           <div key={idx} className="mb-12 sm:mb-16">
//             <h2 className="text-xl sm:text-2xl font-bold text-center font-roboto text-gray-800 mb-6 mt-6">
//               {section.heading}
//             </h2>
//             <p className="text-base sm:text-lg text-gray-800 font-roboto  mx-auto mb-6">
//               {section.sectionDescription}
//             </p>
//             <div className="flex justify-center">
//               <div
//                 className={`grid gap-4 sm:gap-6 justify-items-center ${section.items.length === 1
//                     ? 'grid-cols-1'
//                     : section.items.length === 2
//                       ? 'grid-cols-1 sm:grid-cols-2'
//                       : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'
//                   }`}
//               >
//                 {section.items.map((item, i) => (
//                   <div key={i} className="flex flex-col items-center text-center">
//                     <img
//                       src={item.image}
//                       alt={item.label}
//                       className="w-full max-w-[20rem] h-48 object-cover rounded-lg shadow-md"
//                     />
//                     <p className="mt-3 text-base sm:text-lg font-semibold font-roboto text-gray-800">
//                       {item.label}
//                     </p>
//                     <p className="mt-1 text-sm text-gray-600 font-roboto">
//                       {item.description}
//                     </p>
                    
//                   </div>
//                 ))}
                  
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default ProductPage;

import React, { useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import productList from '../data/ProductList';
import { motion } from 'framer-motion'; // Import framer-motion for better animations

const ProductPage = () => {
  const { slug } = useParams();
  const product = productList.find((item) => item.slug === slug);
  const containerRef = useRef(null);

  // Animation variants for framer-motion
  const imageVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.7 } }
  };

  const textVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.7 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  if (!product)
    return (
      <div className="text-center py-20 text-2xl font-roboto text-gray-800">
        Product Not Found
      </div>
    );

  return (
    <div className="bg-white" ref={containerRef}>
      {/* Hero Section */}
      <div className="relative w-full h-[60vh] sm:h-[70vh] overflow-hidden bg-black">
        <motion.img
          src={product.heroImage}
          alt={product.title}
          className="w-full h-full object-cover"
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          whileHover={{ scale: 1.05 }}
        />
        <div className="absolute inset-0 bg-black bg-opacity-50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 z-10">
          <motion.h1 
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-roboto text-secondary mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            {product.title}
          </motion.h1>
          {product.heroDescription && (
            <motion.p 
              className="max-w-3xl text-base sm:text-lg md:text-xl text-gray-200"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              {product.heroDescription}
            </motion.p>
          )}
        </div>
      </div>

      {/* Related Services - Alternating Layout */}
      {product.relatedServices && product.relatedServices.length > 0 && (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 space-y-16">
          {product.relatedServices.map((service, index) => (
            <motion.div
              key={index}
              className={`grid md:grid-cols-2 gap-8 items-center ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={{
                visible: { transition: { staggerChildren: 0.2 } }
              }}
            >
              {/* Image - Animates from left/right based on index */}
              <motion.div 
                className={`${index % 2 === 1 ? 'md:order-2' : ''}`}
                variants={index % 2 === 0 ? imageVariants : textVariants}
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-72 object-cover rounded-lg shadow-md"
                />
              </motion.div>

              {/* Text - Animates from opposite side */}
              <motion.div 
                className={`${index % 2 === 1 ? 'md:order-1' : ''}`}
                variants={index % 2 === 0 ? textVariants : imageVariants}
              >
                <h2 className="text-2xl sm:text-3xl font-bold text-secondary mb-4">
                  {service.title}
                </h2>
                <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Sections */}
<div className="max-w-6xl mx-auto px-4 sm:px-6 pb-12 sm:pb-20">
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: "-50px" }}
    variants={{
      visible: { transition: { staggerChildren: 0.3 } }, 
    }}
  >
    {product.sections?.map((section, idx) => (
      <motion.div 
        key={idx} 
        className="mb-12 sm:mb-16"
        variants={{
          hidden: { opacity: 0, y: 30 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
        }}
      >
        <h2 className="text-xl sm:text-2xl font-bold text-center font-roboto text-gray-800 mb-6 mt-6">
          {section.heading}
        </h2>
        <p className="text-base sm:text-lg text-gray-800 font-roboto mx-auto mb-6">
          {section.sectionDescription}
        </p>
        <div className="flex justify-center">
          <motion.div
            className={`grid gap-4 sm:gap-6 justify-items-center ${
              section.items.length === 1
                ? 'grid-cols-1'
                : section.items.length === 2
                ? 'grid-cols-1 sm:grid-cols-2'
                : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'
            }`}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              visible: { transition: { staggerChildren: 0.15 } }, // items also stagger
            }}
          >
            {section.items.map((item, i) => (
              <motion.div 
                key={i} 
                className="flex flex-col items-center text-center"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
                }}
              >
                <img
                  src={item.image}
                  alt={item.label}
                  className="w-full max-w-[20rem] h-48 object-cover rounded-lg shadow-md"
                />
                <p className="mt-3 text-base sm:text-lg font-semibold font-roboto text-gray-800">
                  {item.label}
                </p>
                <p className="mt-1 text-sm text-gray-600 font-roboto">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    ))}
  </motion.div>
</div>

    </div>
  );
};

export default ProductPage;
// import React from 'react';
// import { ArrowRight } from 'lucide-react';
// import { Link } from 'react-router-dom';
// import productList from '../data/ProductList';

// const Product = () => {
//   return (
//     <section className="py-12 sm:py-16 px-4 sm:px-6 md:px-20 bg-gray-100">
//       <style>
//         {`
//           .card-hover {
//             transition: transform 0.3s ease, box-shadow 0.3s ease;
//           }
//           .card-hover:hover {
//             transform: translateY(-8px);
//             box-shadow: 0 10px 20px rgba(0, 0, 0, 0.15);
//           }
//           .image-hover {
//             transition: transform 0.3s ease;
//           }
//           .card-hover:hover .image-hover {
//             transform: scale(1.05);
//           }
//           .product-name {
//             min-height: 2.5rem;
//             display: -webkit-box;
//             -webkit-line-clamp: 2;
//             -webkit-box-orient: vertical;
//             overflow: hidden;
//             text-overflow: ellipsis;
//           }
//           .gradient-overlay {
//             background: linear-gradient(90deg, rgba(249, 115, 22, 0.8), rgba(249, 115, 22, 0.8));
//             transition: background 0.3s ease;
//           }
//           .card-hover:hover .gradient-overlay {
//             background: linear-gradient(90deg, rgba(234, 88, 12, 0.9), rgba(194, 65, 12, 0.9));
//           }
//         `}
//       </style>

//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="text-center mb-10 sm:mb-12">
//           <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4 font-roboto">Our Services</h2>
//           <div className="w-16 sm:w-24 h-1 bg-secondary mx-auto"></div>
//         </div>

//         {/* Product Cards */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
//           {productList.map((product) => (
//             <Link
//               key={product.id}
//               to={`/products/${product.slug}`}
//               className="card-hover bg-white rounded-xl overflow-hidden shadow-md"
//             >
//               <div className="relative aspect-[4/3] overflow-hidden">
//                 <img
//                   src={product.heroImage}
//                   alt={product.title}
//                   className="image-hover w-full h-full object-cover"
//                 />
//               </div>
//               <div className="gradient-overlay p-4 flex items-center justify-between text-white h-16">
//                 <h3 className="text-sm sm:text-base font-bold uppercase product-name font-roboto">
//                   {product.title}
//                 </h3>
//               </div>
//             </Link>
//           ))}
//         </div>
//           <div className="text-center mt-10 sm:mt-16">
//             <button
//               onClick={() => setShowAll(true)}
//               className="bg-secondary text-white px-6 sm:px-8 py-2 sm:py-3 rounded-lg font-semibold text-sm sm:text-base transition-all duration-300 hover:bg-secondary/45 font-roboto"
//             >
//               View All Products
//             </button>
//           </div>
//       </div>
//     </section>
//   );
// };

// export default Product;
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import productList from '../data/ProductList';
import { motion } from 'framer-motion';

const Product = () => {
  const navigate = useNavigate();

  // Animation configuration
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        when: "beforeChildren"
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  const handleViewAll = () => {
    navigate('/services'); // Navigate to services page
  };

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 md:px-20 bg-gray-100">
      <style>
        {`
          .card-hover {
            transition: transform 0.3s ease, box-shadow 0.3s ease;
          }
          .card-hover:hover {
            transform: translateY(-8px);
            box-shadow: 0 10px 20px rgba(0, 0, 0, 0.15);
          }
          .image-hover {
            transition: transform 0.3s ease;
          }
          .card-hover:hover .image-hover {
            transform: scale(1.05);
          }
          .product-name {
            min-height: 2.5rem;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
            text-overflow: ellipsis;
          }
          .gradient-overlay {
            background: linear-gradient(90deg, rgba(249, 115, 22, 0.8), rgba(249, 115, 22, 0.8));
            transition: background 0.3s ease;
          }
          .card-hover:hover .gradient-overlay {
            background: linear-gradient(90deg, rgba(234, 88, 12, 0.9), rgba(194, 65, 12, 0.9));
          }
        `}
      </style>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4 font-roboto">Our Services</h2>
          <div className="w-16 sm:w-24 h-1 bg-secondary mx-auto"></div>
        </div>

        {/* Product Cards */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {productList.map((product, index) => (
            <motion.div
              key={product.id}
              variants={item}
            >
              <Link
                to={`/products/${product.slug}`}
                className="card-hover bg-white rounded-xl overflow-hidden shadow-md"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={product.heroImage}
                    alt={product.title}
                    className="image-hover w-full h-full object-cover"
                  />
                </div>
                <div className="gradient-overlay p-4 flex items-center justify-between text-white h-16">
                  <h3 className="text-sm sm:text-base font-bold uppercase product-name font-roboto">
                    {product.title}
                  </h3>
                  <ArrowRight className="h-4 w-4" />
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div 
          className="text-center mt-10 sm:mt-16"
          variants={item}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <button
            onClick={handleViewAll}
            className="bg-secondary text-white px-6 sm:px-8 py-2 sm:py-3 rounded-lg font-semibold text-sm sm:text-base transition-all duration-300 hover:bg-secondary/45 font-roboto"
          >
            View All Services
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Product;
import { Images } from "lucide-react";
import images from "../components/Images";

const productList = [
{                          // 1
  id: 1,
  slug: 'floor-wall-tiling',
  title: 'Floor & Wall Tiling Works',
  heroImage: images.Floor,
  titledescription: 'Expert Tiling Solutions for Floors and Walls',
  heroDescription: 'Transform your space with our expert floor and wall tiling services. We specialize in the installation of premium ceramic and porcelain tiles, delivering flawless results that combine durability, functionality, and refined aesthetics. Whether for residential or commercial interiors, our team ensures precise craftsmanship and long-lasting beauty.',
  relatedServices: [
    {
      title: 'Floor Tiling',
      description: 'Professional floor tile installation using high-quality materials designed for durability, style, and easy maintenance. Our skilled team ensures level surfaces, seamless alignment, and resilient finishes for both indoor and outdoor flooring.',
      image: images.F1
    },
    {
      title: 'Wall Tiling',
      description: 'Elevate your interiors with expertly installed wall tiles. From kitchens and bathrooms to feature walls, we provide clean lines, accurate spacing, and premium materials to enhance any space with elegance and practicality.',
      image: images.F2
    },
    {
      title: 'Tile Repair & Replacement',
      description: 'Restore the appearance and integrity of your tiled surfaces with our tile repair and replacement services. We carefully match existing patterns and materials to deliver smooth, consistent results.',
      image: images.F3 
    },
    {
      title: 'Surface Preparation & Waterproofing',
      description: 'Achieve a flawless finish with our thorough surface preparation and waterproofing solutions. We ensure a solid foundation for tile installation, preventing moisture damage and ensuring long-term performance.',
      image: images.F4 
    }
  ],
  sections: [
    {
      heading: 'Bathroom & Kitchen Tiling Showcase',
      sectionDescription: 'Get inspired by our recent bathroom and kitchen tile installations — where functionality meets flawless design.',
      items: [
        {
          image: images.F5,
          label: 'Modern Bathroom Wall Tiling',
          description: 'Elegant and moisture-resistant tiles for a sleek, spa-like feel.'
        },
        {
          image: images.F6,
          label: 'Contemporary Kitchen Backsplash',
          description: 'Stylish and easy-to-clean kitchen tile work designed for daily use.'
        },
        {
          image:images.F7,
          label: 'Bathroom Floor Tiling',
          description: 'Slip-resistant and waterproof tiles installed with precision.'
        },
        {
          image: images.F8,
          label: 'Full Kitchen Wall Tiling',
          description: 'Seamless tile layouts for durable and hygienic kitchen walls.'
        }
      ]
    }
  ]
},
{                          // 2
  id: 2,
  slug: 'ac-ventilation',
  title: 'Air-Conditioning, Ventilations & Air Filtration Systems Installation & Maintenance',
  heroImage: images.Air,
  titledescription: 'Complete HVAC Solutions for Healthy, Comfortable Living',
  heroDescription: 'We specialize in the installation and maintenance of air-conditioning, ventilation, and air filtration systems for both residential and commercial properties. Our team ensures optimal indoor air quality, energy efficiency, and reliable system performance year-round.',
  relatedServices: [
    {
      title: 'Air Conditioning Installation',
      description: 'We provide professional installation of high-performance air conditioning systems, including split units, centralized HVAC, and ducted solutions. Our technicians ensure precise placement, optimal airflow distribution, and energy-efficient configuration tailored to your space. Whether it\'s for a residential apartment or a large commercial facility, we deliver consistent cooling comfort and system reliability from day one.',
      image: images.A1
    },
    {
      title: 'Ventilation Systems',
      description: 'Our ventilation solutions are tailored to ensure healthy indoor environments by promoting continuous air circulation and removing stale or contaminated air. We design and install systems for residential, commercial, and industrial spaces — including kitchens, bathrooms, basements, and large office areas. From exhaust fans to full ducted ventilation networks, we deliver quiet, energy-efficient systems that meet the latest air quality standards and building codes.',
      image: images.A2
    },
    {
      title: 'Air Filtration & Purification',
      description: 'We install high-performance air purification systems designed to improve indoor air quality by removing dust, allergens, bacteria, and odors. Our solutions include HEPA filters, activated carbon units, and UV sterilizers — ideal for homes, offices, and healthcare spaces.',
      image: images.A3
    },
    {
      title: 'HVAC Maintenance & Servicing',
      description: 'Ensure your HVAC systems operate at peak performance with our comprehensive maintenance services. We offer regular inspections, filter replacements, deep cleaning, and minor repairs — helping you reduce energy costs, prevent breakdowns, and extend system lifespan.',
      image: images.A4
    }
  ],
sections: [
  {
    heading: 'Specialized AC Services in Dubai',
    sectionDescription: 'We offer a wide range of air conditioning services across Dubai, tailored for the region’s climate and customer needs.',
    items: [
      {
        image: images.A5,
        label: 'Best AC Duct Cleaning',
        description: 'Thorough duct cleaning to improve airflow, reduce allergens, and enhance energy efficiency.'
      },
      {
        image: images.A6,
        label: 'Our AC Installation Services',
        description: 'Reliable and efficient installation of split, ducted, and central air conditioning systems by experienced technicians.'
      },
      {
        image: images.A7,
        label: 'Maintenance Services for All AC Conditioning Brands',
        description: 'Comprehensive maintenance solutions for all major AC brands, helping prevent breakdowns and extend equipment life.'
      },
      {
        image: images.A8,
        label: 'Air Conditioning Repair Services',
        description: 'Fast and effective repair services for AC units experiencing cooling issues, unusual noise, or system failure.'
      },
      {
         image: images.A10,
        label: 'AC Coil Cleaning',
        description: 'Professional coil cleaning to restore cooling efficiency and lower energy usage in dusty environments.'
      }
    ]
  },
  {
    heading: 'Heating, Ventilation, and Air Conditioning (HVAC) Project Showcase',
    sectionDescription: 'See how we’ve delivered clean, cool, and breathable spaces with our HVAC installations across various environments.',
    items: [
      {
        image: images.A11,
        label: 'Residential Split AC Installation',
        description: 'Wall-mounted unit for silent, high-efficiency cooling in a modern living room.'
      },
      {
        image: images.A12,
        label: 'Office Ventilation Ductwork',
        description: 'Ceiling-integrated duct system for smooth airflow throughout commercial workspaces.'
      },
      {
        image: images.A13,
        label: 'Kitchen Exhaust & Ventilation',
        description: 'High-performance exhaust fan and duct system for improved kitchen air quality.'
      },
      {
        image: images.A14,
        label: 'Whole-House Air Filtration System',
        description: 'Integrated HEPA filter system connected to central air unit, removing 99% of airborne contaminants.'
      }
    ]
  }
]

},
{                          //3
  id: 3,
  slug: 'engraving-ornamentation',
  title: 'Engraving & Ornamentation Works',
  heroImage: images.Ew,
  titledescription: 'Detailed Craftsmanship in Every Cut',
  heroDescription: 'Our engraving and ornamentation services bring elegance and personality to surfaces through time-honored craftsmanship and intricate detail.',
  descriptionImage: images.Ew1,
  sections: [
    {
    heading: 'Masterful Engraving & Artistic Detailing',
sectionDescription: 'Based in Dubai, our skilled artisans bring life to surfaces through intricate engraving and ornamentation, seamlessly blending traditional craftsmanship with innovative modern techniques. From the delicate curves of wood carving to the bold precision of metal etching, every project is a testament to our dedication to excellence. We specialize in working with a variety of premium materials including wood, metal, stone, and glass, offering unmatched versatility for both decorative and functional applications. Our designs range from elegant home interiors and bespoke furniture detailing to grand architectural statements for gates, facades, and feature walls. Each creation is carefully planned and executed to reflect your unique style, ensuring a perfect balance of artistry and durability. Whether you desire subtle embellishments or elaborate motifs, our team delivers work that enhances spaces and leaves a lasting impression. With an unwavering commitment to quality, we ensure every cut, carve, and curve meets the highest standards of beauty and precision.',
      items: [
        {
          image: images.Ew1,
          label: 'Wood Engraving',
          description: 'Intricate patterns carved into hardwoods to enhance interiors, furniture, and decorative panels.'
        },
        {
          image: images.Ew2,
          label: 'Metal Ornamentation',
          description: 'Fine detailing and motifs etched into steel, brass, and aluminum for gates, railings, and custom fixtures.'
        },
        // {
        //   image: images.E4,
        //   label: 'Stone Carving',
        //   description: 'Traditional stone engraving techniques for facades, plaques, and ornamental features.'
        // },
        // {
        //   image: images.E5,
        //   label: 'Glass Etching',
        //   description: 'Elegant frosted designs on glass surfaces using sandblasting and acid etching methods.'
        // }
      ]
    }
  ]
},
 {                          //4
  id: 4,
  slug: 'carpentry-wood',
  title: 'Carpentry & Wood Flooring Works',
  heroImage: images.Carpentry, 
  titledescription: 'Precision Woodwork & Elegant Flooring Solutions',
  heroDescription: 'Our carpentry and wood flooring services in Dubai deliver a perfect blend of beauty, durability, and craftsmanship. From custom-made wood furniture to flawless hardwood flooring installations, we bring warmth, character, and functionality to every space.',
  relatedServices: [
    {
      title: 'Custom Carpentry',
      description: 'Tailored woodwork solutions for interiors and exteriors, including doors, cabinets, shelves, wardrobes, and decorative fixtures, crafted to match your exact style and dimensions.',
      image: images.C1
    },
    {
      title: 'Hardwood Flooring',
      description: 'Premium hardwood flooring installation for a timeless, luxurious feel. We offer a range of finishes, patterns, and wood species to suit every interior.',
      image: images.C2
    },
    {
      title: 'Wood Restoration & Repair',
      description: 'Revitalize existing woodwork and flooring with expert sanding, polishing, refinishing, and repair services to restore natural beauty and extend lifespan.',
      image: images.C3
    },
    {
      title: 'Outdoor Wood Structures',
      description: 'Design and build of durable wooden decks, pergolas, and gazebos, treated for weather resistance and long-lasting performance.',
      image: images.C4
    }
  ],
  sections: [
    {
      heading: 'Master Craftsmanship in Dubai',
      sectionDescription: 'In Dubai, our carpentry and wood flooring works stand out for their superior craftsmanship and attention to detail. We specialize in using high-grade woods, sustainable materials, and advanced installation techniques to create both functional and decorative solutions. From sleek, modern interiors to rustic, traditional designs, our skilled artisans bring visions to life with unmatched precision. Whether it’s enhancing the elegance of a living room with herringbone parquet flooring or building a bespoke wooden staircase, every project is tailored to the client’s preferences. Our team ensures proper measurements, flawless finishing, and lasting durability, making your investment worthwhile for years to come. We also offer a wide selection of stains, finishes, and treatments to protect your woodwork from the UAE’s climate while preserving its natural charm.',
      items: [
        {
          image: images.C5,
          label: 'Bespoke Wooden Cabinets',
          description: 'Custom-designed cabinets crafted for style, functionality, and durability.'
        },
        {
          image: images.C6,
          label: 'Herringbone Parquet Flooring',
          description: 'Elegant patterned flooring for a sophisticated and timeless interior look.'
        },
        {
          image: images.C7,
          label: 'Luxury Wooden Staircases',
          description: 'Handcrafted staircases combining strength, style, and precision joinery.'
        },
        {
          image: images.C8,
          label: 'Outdoor Wooden Decks',
          description: 'Weather-treated wooden decks designed for comfort and durability in Dubai’s climate.'
        }
      ]
    }
  ]
},
 {                   // 5      
  id: 5,
  slug: 'insulation',
  title: 'Insulation Contracting',
  heroImage: images.AI1, 
  titledescription: 'Comprehensive Thermal & Acoustic Insulation Solutions',
  heroDescription: 'Our insulation contracting services in Dubai provide high-performance thermal and acoustic solutions to enhance energy efficiency, improve comfort, and reduce noise in residential, commercial, and industrial spaces.',
  descriptionImage: images.InsulationDesc, // Replace with your actual image
  sections: [
    {
      heading: 'Specialized Insulation Works in Dubai',
      sectionDescription: 'In Dubai’s hot climate, proper insulation is essential to maintain indoor comfort, improve energy efficiency, and protect buildings from extreme heat. Our expertise covers thermal insulation for air-conditioned spaces, acoustic insulation for noise control, and moisture protection to prevent condensation and mold. Using high-grade materials such as mineral wool, fiberglass, and reflective barriers, we ensure durable and effective results for homes, offices, retail spaces, and industrial facilities. From soundproofing meeting rooms to installing roof and wall insulation for temperature control, our solutions meet UAE building codes and international performance standards. We focus on precision installation, long-term durability, and client satisfaction, making your property more comfortable and cost-efficient all year round.',
      items: [
        {
          image: images.AI2,
          label: 'Roof & Wall Thermal Insulation',
          description: 'High-performance insulation to maintain cool indoor temperatures and reduce AC load.'
        },
        {
          image: images.AI3,
          label: 'Acoustic Insulation',
          description: 'Soundproofing for offices, homes, and commercial spaces to enhance privacy and reduce noise.'
        },
        {
          image: images.AI4,
          label: 'Moisture & Vapor Protection',
          description: 'Prevents condensation, mold, and structural damage in humid environments.'
        },
        {
          image: images.AI5,
          label: 'Fire-Resistant Insulation',
          description: 'Insulation solutions that combine heat resistance with safety compliance for buildings.'
        }
      ]
    }
  ]
},
 {                         //6 
  id: 6,
  slug: 'electromechanical',
  title: 'Electromechanical Equipment Installation and Maintenance',
  heroImage: images.E1, 
  titledescription: 'Reliable Mechanical & Electrical Solutions',
  heroDescription: 'We provide expert installation, commissioning, and maintenance of electromechanical equipment, ensuring optimal performance, safety, and efficiency for projects across Dubai.',
  sections: [
    {
      heading: 'Our Electromechanical Services',
      sectionDescription: 'Based in Dubai, we specialize in delivering comprehensive electromechanical solutions for residential, commercial, and industrial applications. Our services cover the design, supply, installation, and maintenance of mechanical and electrical systems, ensuring compliance with UAE building regulations and international standards. We work with HVAC systems, pumps, motors, generators, control panels, and other essential equipment to keep your operations running smoothly. Our installation process includes detailed site assessments, precision engineering, and rigorous testing to guarantee reliability from day one. On the maintenance side, we offer both preventive and corrective services aimed at minimizing downtime, extending equipment lifespan, and optimizing performance. Preventive schedules include inspections, cleaning, lubrication, component testing, and performance calibration, while our rapid-response teams handle urgent breakdowns using advanced diagnostic tools and high-quality parts. Whether for new builds, system upgrades, or emergency repairs, we ensure every project is completed with technical excellence, safety, and efficiency at the forefront.',
      items: [
        {
          image: images.E4,
          label: 'HVAC Installation & Maintenance',
          description: 'Efficient heating, ventilation, and air conditioning systems for comfort and climate control.'
        },
        {
          image: images.E5,
          label: 'Pumps & Motor Systems',
          description: 'Installation and servicing of pumping systems, motors, and related mechanical components.'
        },
        {
          image: images.E6,
          label: 'Electrical Panels & Control Systems',
          description: 'Design, assembly, and maintenance of electrical distribution and automation control panels.'
        },
        {
          image: images.E7,
          label: 'Generator Installation & Servicing',
          description: 'Reliable backup power solutions to keep your operations uninterrupted.'
        }
      ]
    }
  ],
  relatedServices: [
    {
      title: 'Electromechanical Equipment Installation',
      description: 'Professional installation of HVAC systems, pumps, motors, generators, and electrical panels with precise engineering, safety compliance, and performance testing.',
      image: images.E2
    },
    {
      title: 'Electromechanical Equipment Maintenance',
      description: 'Preventive and corrective maintenance services to ensure maximum equipment reliability, extended lifespan, and reduced downtime for all mechanical and electrical systems.',
      image: images.E3
    }
  ]
},
{                         //7                
  id: 7,
  slug: 'wallpaper-fixing',
  title: 'Wallpaper Fixing Works',
  heroImage: images.w1,
  titledescription: 'Elegant & Professional Wallpaper Installation',
  heroDescription: 'Transform your walls with premium wallpaper fixing services, offering style, precision, and lasting beauty.',
  sections: [
    {
      heading: 'Expert Wallpaper Installation & Finishing',
      sectionDescription: 'Based in Dubai, we provide professional wallpaper fixing services tailored to residential, commercial, and hospitality spaces. Our skilled team ensures seamless installation with precise alignment, smooth finishes, and long-lasting adhesion. From luxury designer wallpapers to textured and customized prints, we work with a variety of high-quality materials suited to Dubai’s climate. Whether refreshing a single room or completing a large-scale project, we guarantee a flawless result that enhances the elegance and ambiance of your interiors.',
      items: [
        {
          image: images.w2,
          label: 'Luxury & Designer Wallpapers',
          description: 'Premium wallpapers with exquisite patterns and textures.'
        },
        {
          image: images.w3,
          label: 'Customized Wall Coverings',
          description: 'Bespoke designs for personalized interior styling.'
        },
        {
          image: images.w4,
          label: 'Textured & 3D Wallpapers',
          description: 'Add depth and modern elegance with unique textures.'
        },
        {
          image: images.w5,
          label: 'Moisture-Resistant Wallpapers',
          description: 'Durable solutions ideal for kitchens and bathrooms.'
        }
      ]
    }
  ],
},
{                            //8              
  id: 8,
  slug: 'plaster',
  title: 'Plaster Works',
  heroImage: images.p1,
  titledescription: 'Flawless Finishes, Lasting Quality',
  heroDescription: 'Our plaster works deliver smooth, durable, and visually appealing finishes for walls, ceilings, and decorative features, combining precision craftsmanship with premium materials.',
  sections: [
    {
      heading: 'Expert Plastering & Finishing Solutions',
      sectionDescription: 'We specialize in providing high-quality plastering services for residential, commercial, and luxury properties across Dubai. From traditional plaster finishes to modern textured designs, our skilled craftsmen ensure perfect smoothness, durability, and aesthetic appeal. We work with gypsum, cement-based plasters, and decorative plaster mouldings, delivering results that enhance interiors and exteriors while standing up to Dubai’s climate.',
      items: [
        {
          image: images.p2,
          label: 'Smooth Wall & Ceiling Finishes',
          description: 'Perfectly leveled and polished surfaces for a clean, modern look.'
        },
        {
          image: images.p3,
          label: 'Decorative & Textured Plaster',
          description: 'Custom textures and designs to add character and elegance to your space.'
        },
      ]
    }
  ]
},
{                            //9
  id: 9,
  slug: 'glass-aluminum',
  title: 'Glass & Aluminum Installation & Maintenance',
  heroImage: images.G1,
  titledescription: 'Modern Glass & Aluminum Solutions',
  heroDescription: 'We specialize in high-quality glass and aluminum works, providing durable, stylish, and functional solutions for residential, commercial, and industrial projects.',
  sections: [
    {
      heading: 'Precision Glass & Aluminum Fabrication',
      sectionDescription: 'Based in Dubai, we offer complete glass and aluminum services — from fabrication to installation — tailored to meet the region’s architectural trends and climate conditions. Our work includes aluminum windows, doors, partitions, curtain walls, glass railings, shower enclosures, and shopfronts. Using premium-grade materials and advanced manufacturing techniques, we ensure durability, energy efficiency, and a sleek modern look that complements both residential and commercial spaces.',
      items: [
        {
          image: images.G2,
          label: 'Aluminum Doors & Windows',
          description: 'Strong, lightweight, and weather-resistant designs for homes and offices.'
        },
        {
          image: images.G3,
          label: 'Glass Partitions & Railings',
          description: 'Stylish, safe, and functional solutions for open and modern interiors.'
        },
        {
          image: images.G4,
          label: 'Curtain Wall Systems',
          description: 'Energy-efficient and visually striking facades ideal for Dubai’s modern architecture.'
        },
        {
          image: images.G5,
          label: 'Shower Enclosures',
          description: 'Elegant, space-saving designs crafted from tempered safety glass.'
        }
      ]
    }
  ]
},
   {                       //10                  
  id: 10,
  slug: 'cleaning',
  title: 'Building Cleaning Services',
  heroImage: images.B1,
  titledescription: 'Professional Building Cleaning Solutions in Dubai',
  heroDescription: 'We provide top-tier building cleaning services in Dubai, ensuring pristine interiors and exteriors that reflect elegance, hygiene, and professionalism.',
  sections: [
    {
      heading: 'Comprehensive Cleaning Expertise',
      sectionDescription: 'Our expert team uses advanced cleaning techniques and eco-friendly solutions to maintain buildings at the highest hygiene standards. From daily upkeep to deep cleaning, we tailor services for residential, commercial, and industrial properties in Dubai.',
      items: [
        {
          image: images.B2,
          label: 'Interior Deep Cleaning',
          description: 'Detailed cleaning for lobbies, offices, and living spaces, ensuring a fresh and welcoming environment.'
        },
        {
          image: images.B3,
          label: 'Facade & Glass Cleaning',
          description: 'High-rise glass and exterior surface cleaning using rope access and safe, modern equipment.'
        },
        {
          image: images.B4,
          label: 'Floor Polishing & Maintenance',
          description: 'Marble, tile, and wooden floor polishing to restore shine and enhance durability.'
        },
        {
          image: images.B5,
          label: 'Sanitization & Disinfection',
          description: 'Complete sanitization solutions to ensure a germ-free, safe, and healthy space.'
        }
      ]
    }
  ]
},
 {                        //11                 
  id: 11,
  slug: 'false-ceiling',
  title: 'False Ceiling & Light Partitions Installation',
  heroImage: images.Fc1,
  titledescription: 'Elegant & Functional Interior Solutions',
  heroDescription: 'Enhance your interiors with expertly crafted false ceilings and light partitions, combining modern aesthetics with functional design. Our solutions not only improve the beauty of your space but also deliver durability, insulation, and functionality tailored to residential, commercial, and office environments.',
  descriptionImage: 'https://images.unsplash.com/photo-1600585153881-22d3c34c6f25?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  detailedDescription: `We specialize in designing and installing modern false ceilings and lightweight partitions that bring style, comfort, and practicality to your property. Whether you are renovating your home, setting up a new office, or upgrading a commercial property in Dubai, our expert team ensures flawless execution using premium materials and the latest techniques. 

False ceilings provide thermal and acoustic insulation, hide unsightly wiring and ductwork, and allow the integration of lighting and air-conditioning systems seamlessly. Light partitions, on the other hand, are an excellent solution for creating new functional spaces without heavy construction. Our approach guarantees fast, cost-effective, and durable results with minimal disruption.`,
  relatedServices: [
    {
      id: 'R1',
      title: 'Gypsum Ceiling Installation',
      description: 'We provide high-quality gypsum ceiling installation that enhances both the aesthetics and functionality of your interiors. From simple designs to luxury finishes, our team ensures smooth surfaces, clean lines, and the flexibility to add recessed lighting, air-conditioning vents, or decorative patterns. Ideal for modern homes, offices, and showrooms across Dubai.',
      image: images.Fc3
    },
    {
      id: 'R2',
      title: 'Light Partition Installation',
      description: 'Our lightweight partitions are perfect for dividing spaces quickly and efficiently without the need for permanent walls. Using durable materials such as gypsum boards, aluminum frames, or composite panels, we deliver cost-effective solutions for creating offices, meeting rooms, or private areas while maintaining a sleek and modern look.',
      image: images.Fc2,
    },
    {
      id: 'R3',
      title: 'Acoustic Ceiling Solutions',
      description: 'For offices, schools, and residential spaces where sound control is essential, our acoustic ceilings provide both style and performance. We install specially designed panels and boards that reduce noise levels, improve sound quality, and maintain a refined appearance — making them ideal for conference rooms, classrooms, and entertainment spaces.',
      image: images.Fc3,
    },
    {
      id: 'R4',
      title: 'Decorative Ceiling Lighting',
      description: 'Transform your interiors with decorative ceiling lighting installations that combine function and elegance. From recessed LED panels to dramatic cove lighting and chandeliers, we design and install lighting solutions that complement your false ceiling structure and enhance the ambiance of any room.',
      image: images.Fc4,
    }
  ]
},
{                         //12                      
  id: 12,
  slug: 'plumbing',
  title: 'Plumbing & Sanitary Installation',
  heroImage: images.ps1,
  titledescription: 'Reliable Plumbing & Sanitary Solutions',
  heroDescription: 'From installations to maintenance, we provide complete plumbing and sanitary solutions that ensure efficiency, durability, and compliance with Dubai standards. Our team handles residential, commercial, and industrial projects with precision and care.',
  descriptionImage: 'https://images.unsplash.com/photo-1600585153490-4197c8a7b3e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
sections: [
  {
    heading: 'Comprehensive Plumbing Services',
    sectionDescription: 'We provide end-to-end plumbing and sanitary solutions across Dubai, covering everything from new installations to repairs and maintenance. Our services ensure smooth water flow, hygienic systems, and long-lasting performance for residential, commercial, and industrial projects. With a team of skilled professionals and modern tools, we guarantee leak-free joints, durable fixtures, and full compliance with Dubai’s strict plumbing standards, giving you complete peace of mind.',
    items: [
      {
        image: images.ps6,
        label: 'Water Supply Installation',
        description: 'Installation of tanks, pipelines, and water connections with durability.'
      },
      {
        image: images.ps7,
        label: 'Sanitary Fixture Fitting',
        description: 'Fitting of sinks, faucets, showers, and toilets with precision.'
      }
    ]
  }
],
relatedServices: [
  {
    id: 'P1',
    title: 'Bathroom Renovation',
    description: 'Transform your bathroom with modern plumbing and sanitary installations. From stylish fixtures to efficient water systems, we ensure a perfect balance of comfort, design, and durability.',
    image: images.ps2,
  },
  {
    id: 'P2',
    title: 'Kitchen Plumbing',
    description: 'Expert installation of sinks, pipelines, water filters, and drainage systems for kitchens. Our solutions are designed to improve functionality, prevent leaks, and support modern lifestyle needs.',
    image: images.ps3,
  },
  {
    id: 'P3',
    title: 'Leak Detection & Fixing',
    description: 'Using advanced tools, we identify hidden leaks in pipelines, bathrooms, and kitchens. Our quick repair services prevent water wastage, property damage, and costly long-term issues.',
    image: images.ps4,
  },
  {
    id: 'P4',
    title: 'Water Heater Installation',
    description: 'Reliable installation and maintenance of electric and gas water heaters. We ensure safe setup, energy efficiency, and long-lasting performance for both homes and commercial properties.',
    image: images.ps5,
  }
]
}
];

export default productList;
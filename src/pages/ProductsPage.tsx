import React, { type ReactNode, useState, useRef, useEffect } from 'react'
import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import Navigation from '../components/Navigation'
import { CLOUDINARY_URLS } from '../config/cloudinary'

function Container({ children }: { children: ReactNode }) {
  return <div className="w-full px-4 sm:px-6 lg:px-8">{children}</div>
}

function Hero() {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 500], [0, 150])

  return (
    <div className="relative min-h-screen overflow-hidden">
      <Navigation variant="transparent" />
      
      <motion.div style={{ y }} className="absolute inset-0">
        <img src={CLOUDINARY_URLS.products} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/80 via-gray-900/60 to-gray-900" />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/30 to-transparent" />
        <motion.div
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "linear"
          }}
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `linear-gradient(135deg, transparent 25%, rgba(255,255,255,0.1) 25%, rgba(255,255,255,0.1) 50%, transparent 50%, transparent 75%, rgba(255,255,255,0.1) 75%)`,
            backgroundSize: "60px 60px"
          }}
        />
      </motion.div>

      <Container>
        <div className="relative z-10 flex min-h-screen flex-col justify-center py-20">
          <div className="w-full md:w-2/3">
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
              className="max-w-4xl space-y-6"
            >
              <div className="space-y-2">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="inline-block"
                >
                  <span className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
                    ENGINEERING EXCELLENCE
                  </span>
                </motion.div>
                
                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 0.3 }}
                  className="text-4xl md:text-6xl lg:text-7xl font-extrabold uppercase leading-[0.9] tracking-wide text-white"
                >
                  PRECISION
                  <br />
                  COMPONENTS
                </motion.h1>
              </div>
              
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="mt-6 max-w-2xl text-lg md:text-xl text-white/80 leading-relaxed"
              >
                Advanced manufacturing solutions engineered to exact specifications. 
                Delivering superior accuracy, reliability, and performance for global industries.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.7 }}
                className="mt-8 flex flex-wrap gap-4"
              >
                <motion.a
                  whileHover={{ scale: 1.03, boxShadow: "0 10px 30px rgba(59, 130, 246, 0.3)" }}
                  whileTap={{ scale: 0.97 }}
                  className="magnetic-border relative inline-flex h-12 items-center justify-center rounded-lg bg-blue-600 px-8 text-sm font-semibold uppercase tracking-wide text-white shadow-lg transition-all duration-300 hover:bg-blue-700"
                  href="#precision-components"
                >
                  Explore Products
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.03, boxShadow: "0 10px 30px rgba(255, 255, 255, 0.2)" }}
                  whileTap={{ scale: 0.97 }}
                  className="magnetic-border relative inline-flex h-12 items-center justify-center rounded-lg border-2 border-white/30 bg-transparent px-8 text-sm font-semibold uppercase tracking-wide text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/10"
                  href="/contact"
                >
                  Get Quote
                </motion.a>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </Container>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />
    </div>
  )
}

function SectionHeader({ title }: { title: string }) {
  return (
    <div className="bg-[#f3f3f3] py-5">
      <Container>
        <div className="text-center text-[12px] font-semibold uppercase tracking-[0.18em] text-black/60">
          {title}
        </div>
      </Container>
    </div>
  )
}

function ProductCard({ 
  title, 
  description, 
  delay,
  detailedDescription,
  onViewDetails,
  backgroundImage
}: { 
  title: string; 
  description: string; 
  delay: number;
  detailedDescription?: string;
  onViewDetails?: (title: string, detailedDescription: string) => void;
  backgroundImage?: string;
}) {
  const ref = React.useRef(null)
  const isInView = useInView(ref, { once: true })
  const [isPressed, setIsPressed] = React.useState(false)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(0,0,0,0.15)" }}
      whileTap={{ scale: isPressed ? 0.98 : 1 }}
      onTapStart={() => setIsPressed(true)}
      onTapCancel={() => setIsPressed(false)}
      onTap={() => setIsPressed(false)}
      className="group rounded-xl border border-gray-200 bg-white overflow-hidden transition-all duration-300 hover:border-blue-300 cursor-pointer"
    >
      {/* Image Section */}
      <div className="relative h-48 sm:h-56 overflow-hidden">
        {backgroundImage ? (
          <motion.img 
            src={backgroundImage} 
            alt={title} 
            className="h-full w-full object-cover"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          />
        ) : (
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={isInView ? { scale: 1, rotate: 0 } : {}}
            transition={{ duration: 0.5, delay: delay + 0.2 }}
            whileHover={{ scale: 1.1, rotate: 10 }}
            className="h-full w-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-2xl shadow-lg"
          >
            <div className="w-8 h-8 bg-white/20 rounded-lg" />
          </motion.div>
        )}
        {/* Mobile touch indicator */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      
      {/* Content Section */}
      <div className="p-4 sm:p-6 text-center">
        <h3 className="text-base sm:text-lg font-bold text-gray-900">{title}</h3>
        <p className="mt-2 text-sm sm:text-base text-gray-600 leading-relaxed">{description}</p>
        
        <div className="mt-4 sm:mt-6 flex flex-col gap-3">
          <motion.a
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="magnetic-border inline-flex h-12 sm:h-10 items-center justify-center rounded-lg bg-blue-600 px-6 text-sm sm:text-xs font-semibold uppercase tracking-wide text-white shadow-lg transition-all duration-300 hover:bg-blue-700"
            href="/contact"
          >
            Get Quote
          </motion.a>
          {detailedDescription && onViewDetails && (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="magnetic-border inline-flex h-12 sm:h-10 items-center justify-center rounded-lg border-2 border-gray-300 bg-transparent px-6 text-sm sm:text-xs font-semibold uppercase tracking-wide text-gray-700 transition-all duration-300 hover:border-blue-300 hover:text-blue-600"
              onClick={() => onViewDetails(title, detailedDescription)}
            >
              View Details
            </motion.button>
          )}
        </div>
      </div>
      
      <motion.div
        initial={{ width: 0 }}
        animate={isInView ? { width: "100%" } : {}}
        transition={{ duration: 0.8, delay: delay + 0.4 }}
        className="h-0.5 bg-blue-500"
      />
    </motion.div>
  )
}

function ProductsPage() {
  const division1Ref = React.useRef(null)
  const division2Ref = React.useRef(null)
  const isDivision1InView = useInView(division1Ref, { once: true })
  const isDivision2InView = useInView(division2Ref, { once: true })
  
  // State for modal
  const [selectedProduct, setSelectedProduct] = React.useState<{title: string; description: string; detailedDescription: string} | null>(null)

  // Handle view details
  const handleViewDetails = (title: string, description: string, detailedDescription: string) => {
    setSelectedProduct({ title, description, detailedDescription })
  }

  // Close modal
  const closeModal = () => {
    setSelectedProduct(null)
  }

  // Division 1 Products (now Tool room Components)
  const precisionProducts = [
    {
      title: "Hydraulic End Fittings",
      description: "Precision hydraulic end fittings for fluid power systems",
      detailedDescription: `Hydraulic end fittings are critical components used in fluid power systems to connect hoses, tubes, and pipes while ensuring leak-free operation under high pressure. These fittings are designed to withstand extreme pressure conditions, vibration, and temperature variations while maintaining system integrity and performance.

At PMI Toolings, we manufacture precision hydraulic end fittings that meet international standards and specifications. Our fittings are engineered for use in various hydraulic applications including industrial machinery, mobile equipment, aerospace systems, and marine applications. We specialize in producing fittings from high-grade materials such as stainless steel, carbon steel, and brass to ensure durability and corrosion resistance.

Our hydraulic end fitting capabilities include precision machining, threading, forming, and assembly processes. We utilize advanced CNC machining centers, automated threading equipment, and precision measurement systems to ensure dimensional accuracy and consistent quality. Our fittings are designed to handle pressures ranging from low to ultra-high pressure applications.

We offer a comprehensive range of hydraulic end fittings including straight connectors, elbow fittings, tee fittings, cross fittings, and specialized custom configurations. Each fitting undergoes rigorous testing for pressure rating, leak resistance, and material integrity to ensure reliable performance in critical applications.

Our quality management system ensures that every hydraulic end fitting meets or exceeds customer requirements and industry standards. We provide custom machining services for unique fitting requirements and offer technical support for fitting selection and application guidance. With our commitment to precision manufacturing, we deliver hydraulic components that ensure optimal system performance and reliability.`,
      backgroundImage: CLOUDINARY_URLS.hydraulicEndFittings
    },
    {
      title: "Die Casting",
      description: "High-precision die casting components for complex shapes",
      detailedDescription: `Die casting is a metal casting process that involves forcing molten metal under high pressure into a mold cavity. The mold cavity is created using two hardened tool steel dies which have been machined into shape and work similarly to an injection mold during the process. Most die castings are made from non-ferrous metals, specifically zinc, copper, aluminum, magnesium, lead, pewter, and tin-based alloys. Depending on the type of metal being cast, a hot- or cold-chamber machine is used.

The casting equipment and the metal dies represent large capital costs and this tends to limit the process to high-volume production. Manufacture of parts using die casting is relatively simple, involving only four main steps, which keeps the incremental cost per item low. It is especially suited for a large quantity of small- to medium-sized castings, which is why die casting produces more castings than any other casting process. Die castings are characterized by a very good surface finish and dimensional consistency.

At PMI Toolings, we specialize in high-precision die casting solutions that deliver exceptional quality and accuracy. Our advanced die casting capabilities enable us to produce complex components with tight tolerances and excellent surface finishes. We work with a variety of metals including aluminum, zinc, and magnesium alloys to meet diverse industry requirements.

Our die casting process is optimized for efficiency and quality, featuring modern equipment, precise temperature control, and rigorous quality assurance protocols. We offer comprehensive services from design and prototyping to full-scale production, ensuring that each component meets exact specifications and performance requirements.

With our expertise in die casting, we serve various industries including automotive, aerospace, electronics, and consumer goods. Our commitment to quality, precision, and customer satisfaction makes us a trusted partner for all die casting needs.`,
      backgroundImage: CLOUDINARY_URLS.dieCastingDies
    },
    {
      title: "Foundry Tooling",
      description: "Specialized foundry tooling for metal casting processes",
      detailedDescription: `Foundry tooling is essential equipment used in metal casting processes to create molds and cores for producing metal components. These tools include patterns, core boxes, molds, and other specialized equipment that shape molten metal into desired forms. Foundry tooling is critical for achieving precise dimensions, surface finishes, and structural integrity in cast metal products.

At PMI Toolings, we specialize in designing and manufacturing high-quality foundry tooling solutions for various metal casting applications. Our expertise covers green sand casting, resin sand casting, shell molding, and investment casting processes. We work with ferrous and non-ferrous metals to produce tooling that meets the most demanding specifications.

Our foundry tooling capabilities include pattern making, core box design, mold construction, and auxiliary equipment. We utilize advanced CAD/CAM systems for precise design and CNC machining for accurate fabrication. Our tooling is engineered for durability, repeatability, and optimal performance in high-volume production environments.

We serve diverse industries including automotive, aerospace, heavy machinery, and general engineering. Our foundry tooling solutions are designed to improve casting quality, reduce production cycle times, and minimize material waste. With our commitment to quality and innovation, we provide tooling that ensures consistent, reliable casting results.

Our team of experienced engineers and technicians works closely with clients to develop customized foundry tooling solutions that meet specific production requirements. From prototype development to full-scale production tooling, we deliver comprehensive support throughout the casting process.`,
      backgroundImage: CLOUDINARY_URLS.foundryPatterns
    }
  ]

  // Division 2 Products (now Multi spindle Components)
  const industrialProducts = [
    {
      title: "Die Casting",
      description: "High-precision die casting components for complex shapes",
      detailedDescription: `Die casting is a metal casting process that involves forcing molten metal under high pressure into a mold cavity. The mold cavity is created using two hardened tool steel dies which have been machined into shape and work similarly to an injection mold during the process. Most die castings are made from non-ferrous metals, specifically zinc, copper, aluminum, magnesium, lead, pewter, and tin-based alloys. Depending on the type of metal being cast, a hot- or cold-chamber machine is used.

The casting equipment and the metal dies represent large capital costs and this tends to limit the process to high-volume production. Manufacture of parts using die casting is relatively simple, involving only four main steps, which keeps the incremental cost per item low. It is especially suited for a large quantity of small- to medium-sized castings, which is why die casting produces more castings than any other casting process. Die castings are characterized by a very good surface finish and dimensional consistency.

At PMI Toolings, we specialize in high-precision die casting solutions that deliver exceptional quality and accuracy. Our advanced die casting capabilities enable us to produce complex components with tight tolerances and excellent surface finishes. We work with a variety of metals including aluminum, zinc, and magnesium alloys to meet diverse industry requirements.

Our die casting process is optimized for efficiency and quality, featuring modern equipment, precise temperature control, and rigorous quality assurance protocols. We offer comprehensive services from design and prototyping to full-scale production, ensuring that each component meets exact specifications and performance requirements.

With our expertise in die casting, we serve various industries including automotive, aerospace, electronics, and consumer goods. Our commitment to quality, precision, and customer satisfaction makes us a trusted partner for all die casting needs.`,
      backgroundImage: CLOUDINARY_URLS.dieCastingDies
    },
    {
      title: "Plastic Molding",
      description: "Custom plastic molding solutions for precision components",
      detailedDescription: `Plastic injection molding is a highly efficient manufacturing process in which thermoplastic or thermosetting polymer pellets are melted and injected under high pressure into precision mold cavities. Once cooled and solidified, the material forms accurate, durable components ready for use across industries. This process is widely used to manufacture products ranging from plastic consumer goods and toys to complex automotive and medical components.

At PMI Toolings, we specialize in delivering customized rapid prototypes and full-scale production parts through advanced plastic injection molding. With access to over 100 types of thermoplastic resins and the use of precision aluminum molds, we ensure cost-effective tooling, faster production cycles, and exceptional product quality. Our streamlined process allows us to deliver prototypes and finished production parts in 15 days or less, helping clients accelerate product development and market launch.

Our rapid injection molding process is driven by modern automation and technology. CAD models are directly transferred to the production floor, enabling accurate mold milling and reduced lead times. By utilizing aluminum molds instead of traditional steel molds, we provide faster and more economical tooling without compromising precision or durability.

In addition to molding, we offer a range of secondary support services to meet complete project requirements — from design support to finishing operations. With a strong focus on quality, speed, and customization, PMI Toolings ensures reliable and scalable plastic manufacturing solutions tailored to your exact specifications.`,
      backgroundImage: CLOUDINARY_URLS.plasticMoulding
    },
    {
      title: "Foundry Tooling",
      description: "Specialized foundry tooling for metal casting processes",
      detailedDescription: `Foundry tooling is essential equipment used in metal casting processes to create molds and cores for producing metal components. These tools include patterns, core boxes, molds, and other specialized equipment that shape molten metal into desired forms. Foundry tooling is critical for achieving precise dimensions, surface finishes, and structural integrity in cast metal products.

At PMI Toolings, we specialize in designing and manufacturing high-quality foundry tooling solutions for various metal casting applications. Our expertise covers green sand casting, resin sand casting, shell molding, and investment casting processes. We work with ferrous and non-ferrous metals to produce tooling that meets the most demanding specifications.

Our foundry tooling capabilities include pattern making, core box design, mold construction, and auxiliary equipment. We utilize advanced CAD/CAM systems for precise design and CNC machining for accurate fabrication. Our tooling is engineered for durability, repeatability, and optimal performance in high-volume production environments.

We serve diverse industries including automotive, aerospace, heavy machinery, and general engineering. Our foundry tooling solutions are designed to improve casting quality, reduce production cycle times, and minimize material waste. With our commitment to quality and innovation, we provide tooling that ensures consistent, reliable casting results.

Our team of experienced engineers and technicians works closely with clients to develop customized foundry tooling solutions that meet specific production requirements. From prototype development to full-scale production tooling, we deliver comprehensive support throughout the casting process.`,
      backgroundImage: CLOUDINARY_URLS.foundryPatterns
    }
  ]

  return (
    <div className="min-h-screen w-full no-overflow">
      <div className="w-full bg-white section-full">
        <Hero />

        {/* Division 1: Tool room Components */}
        <section id="industrial-solutions" ref={division1Ref} className="py-20 bg-gray-50">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isDivision1InView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Tool room Components</h2>
              <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
                Robust components designed for heavy-duty applications and demanding industrial environments
              </p>
              
              {/* Divider Line */}
              <motion.div
                initial={{ width: 0 }}
                animate={isDivision1InView ? { width: "200px" } : {}}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="mx-auto mt-8 h-0.5 bg-blue-500"
              />
            </motion.div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {industrialProducts.map((product, index) => (
                <ProductCard
                  key={product.title}
                  title={product.title}
                  description={product.description}
                  detailedDescription={product.detailedDescription}
                  backgroundImage={product.backgroundImage}
                  delay={index * 0.1}
                  onViewDetails={() => handleViewDetails(product.title, product.description, product.detailedDescription)}
                />
              ))}
            </div>
          </Container>
        </section>

        {/* Division 2: Multi spindle Components */}
        <section id="precision-components" ref={division2Ref} className="py-20">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isDivision2InView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Multi spindle Components</h2>
              <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
                Engineered to exact specifications for critical applications requiring superior accuracy and reliability
              </p>
              
              {/* Divider Line */}
              <motion.div
                initial={{ width: 0 }}
                animate={isDivision2InView ? { width: "200px" } : {}}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="mx-auto mt-8 h-0.5 bg-blue-500"
              />
            </motion.div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {precisionProducts.map((product, index) => (
                <ProductCard
                  key={product.title}
                  title={product.title}
                  description={product.description}
                  detailedDescription={product.detailedDescription}
                  backgroundImage={product.backgroundImage}
                  delay={index * 0.1}
                  onViewDetails={() => handleViewDetails(product.title, product.description, product.detailedDescription)}
                />
              ))}
            </div>
          </Container>
        </section>

        {/* CTA Section - Matching Home Page Style */}
        <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 py-20">
          <div className="absolute inset-0 opacity-5">
            <div className="h-full w-full" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Ccircle cx='7' cy='7' r='7'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              backgroundRepeat: 'repeat'
            }} />
          </div>
          
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Need Custom Manufacturing Solutions?
              </h2>
              <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
                Our engineering team is ready to develop precision components tailored to your specific requirements
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <motion.a
                  whileHover={{ scale: 1.03, boxShadow: "0 10px 30px rgba(59, 130, 246, 0.3)" }}
                  whileTap={{ scale: 0.97 }}
                  className="magnetic-border inline-flex h-12 items-center justify-center rounded-lg bg-blue-600 px-8 text-sm font-semibold uppercase tracking-wide text-white shadow-lg transition-all duration-300 hover:bg-blue-700"
                  href="/contact"
                >
                  Get Custom Quote
                </motion.a>
              </div>
            </motion.div>
          </Container>
        </section>

        <footer className="bg-gray-900 py-12">
          <Container>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-3">
                <div className="flex items-center gap-3">
                  <img src={CLOUDINARY_URLS.logo} alt="PMI Toolings" className="h-10 w-auto" />
                  <div>
                    <div className="text-sm font-extrabold uppercase tracking-wide text-white">PMI Toolings</div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="grid grid-cols-2 gap-6 text-sm text-gray-400 lg:grid-cols-4">
                  {[
                    { label: 'Home', to: '/' },
                    { label: 'About', to: '/about' },
                    { label: 'Products', to: '/products' },
                    { label: 'Quality', to: '/quality' },
                    { label: 'Industries', to: '/industries' },
                    { label: 'Contact', to: '/contact' }
                  ].map((x) => (
                    <motion.div
                      key={x.label}
                      whileHover={{ x: 2 }}
                      className="overflow-hidden"
                    >
                      <Link to={x.to} className="block hover:text-white transition-colors duration-300">
                        {x.label}
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-3">
                <div className="text-sm font-semibold uppercase tracking-wide text-white/70">
                  Explore our products.
                </div>
              </div>
            </div>
          </Container>
        </footer>
      </div>

      {/* Product Details Modal */}
      {selectedProduct && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4"
          onClick={closeModal}
          data-modal-open="true"
          style={{
            backdropFilter: 'blur(12px)',
            backgroundColor: 'rgba(0, 0, 0, 0.6)'
          }}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="max-w-5xl w-full bg-white rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden max-h-[95vh] sm:max-h-[85vh]"
            onClick={(e) => e.stopPropagation()}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex flex-col lg:flex-row h-auto lg:h-[85vh] max-h-[900px]">
              {/* LEFT SIDE - Product Image */}
              <div className="lg:w-2/5 flex flex-col justify-center bg-gradient-to-br from-gray-50 to-gray-100">
                <div className="p-4 sm:p-6 lg:p-8 lg:p-10">
                  <div className="relative aspect-square max-w-xs mx-auto lg:max-w-none">
                    <div className="relative w-full h-full rounded-xl sm:rounded-2xl overflow-hidden shadow-lg bg-white p-3 sm:p-4">
                      <div className="relative w-full h-full rounded-lg sm:rounded-xl overflow-hidden bg-gray-50">
                        <img 
                          src={
                            selectedProduct.title === "Die casting" ? CLOUDINARY_URLS.dieCastingDies : 
                            selectedProduct.title === "Plastic Molding" ? CLOUDINARY_URLS.plasticMoulding :
                            selectedProduct.title === "Foundry Tooling" ? CLOUDINARY_URLS.foundryPatterns :
                            selectedProduct.title === "Hydraulic End Fitting" ? CLOUDINARY_URLS.hydraulicEndFittings :
                            "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'%3E%3Crect width='400' height='400' fill='%23f3f4f6'/%3E%3Ctext x='200' y='200' font-family='Arial' font-size='18' fill='%236b7280' text-anchor='middle'%3EProduct Image%3C/text%3E%3C/svg%3E"
                          } 
                          alt={selectedProduct.title}
                          className="w-full h-full object-contain transition-transform duration-300 hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />
                      </div>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6">
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
                        <span className="text-gray-700 text-xs sm:text-sm font-medium bg-white/90 backdrop-blur-sm px-2 sm:px-3 py-1 rounded-full">
                          Available Now
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT SIDE - Product Details */}
              <div className="lg:w-3/5 flex flex-col bg-white">
                {/* Header */}
                <div className="px-4 sm:px-6 lg:px-8 lg:px-10 py-4 sm:py-6 lg:py-6 lg:py-8 border-b border-gray-100">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 pr-2">
                      <motion.h2 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-2"
                      >
                        {selectedProduct.title}
                      </motion.h2>
                      <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-600 text-sm sm:text-base lg:text-lg"
                      >
                        {selectedProduct.description}
                      </motion.p>
                    </div>
                    <button
                      onClick={closeModal}
                      className="ml-2 p-2 text-gray-400 hover:text-gray-600 transition-all duration-200 hover:scale-110 rounded-lg hover:bg-gray-100"
                    >
                      <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto custom-scrollbar px-4 sm:px-6 lg:px-8 lg:px-10 py-4 sm:py-6 lg:py-6 lg:py-8">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="space-y-8"
                  >
                    {/* Overview Section */}
                    <div className="mb-8">
                      <h3 className="text-xl font-bold text-gray-900 mb-3 pb-2 border-b border-gray-200">Overview</h3>
                      <p className="text-gray-700 leading-relaxed">
                        {selectedProduct.detailedDescription.split('\n\n')[0]}
                      </p>
                    </div>

                    {/* Key Features */}
                    <div className="mb-8">
                      <h3 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-200">Key Features</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {[
                          "High precision manufacturing",
                          "Tight tolerance control",
                          "Fast production cycles",
                          "ISO quality standards",
                          "Custom manufacturing solutions",
                          "Advanced technology integration"
                        ].map((feature, index) => (
                          <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                            <div className="h-2 w-2 rounded-full bg-blue-500 flex-shrink-0" />
                            <span className="text-sm text-gray-700 font-medium">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Materials Used */}
                    <div className="mb-8">
                      <h3 className="text-xl font-bold text-gray-900 mb-3 pb-2 border-b border-gray-200">Materials Used</h3>
                      <p className="text-gray-700 leading-relaxed">
                        High-grade materials including stainless steel, carbon steel, aluminum alloys, and specialized polymers for optimal performance and durability.
                      </p>
                    </div>

                    {/* Why Choose PMI */}
                    <div className="mb-8">
                      <h3 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-200">Why Choose PMI</h3>
                      <div className="space-y-3">
                        {[
                          "Decades of manufacturing expertise",
                          "State-of-the-art technology and equipment",
                          "Stringent quality control processes",
                          "Customized solutions for unique requirements",
                          "Competitive pricing and on-time delivery"
                        ].map((point, index) => (
                          <div key={index} className="flex items-center gap-3">
                            <div className="h-2 w-2 rounded-full bg-blue-500 flex-shrink-0 mt-1" />
                            <span className="text-sm text-gray-700 leading-relaxed">{point}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Footer Buttons */}
                <div className="px-8 lg:px-10 py-6 lg:py-8 border-t border-gray-100 bg-gray-50">
                  <div className="flex items-center justify-between">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="px-6 py-3 text-sm font-semibold text-gray-700 bg-white border-2 border-gray-200 rounded-xl hover:border-gray-300 hover:bg-gray-50 transition-all duration-200"
                      onClick={closeModal}
                    >
                      Close
                    </motion.button>
                    <motion.a
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href="/contact"
                      className="px-8 py-3 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-lg hover:shadow-xl"
                      style={{
                        boxShadow: '0 4px 15px rgba(59, 130, 246, 0.3)'
                      }}
                    >
                      GET QUOTE
                    </motion.a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Enhanced Custom Scrollbar Styles */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f5f9;
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #3b82f6, #1d4ed8);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(180deg, #2563eb, #1e40af);
        }
      `}</style>
    </div>
  )
}

export default ProductsPage

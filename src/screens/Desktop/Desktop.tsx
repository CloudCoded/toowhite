import {
  // HeartIcon,
  // ShoppingBagIcon,
  // UserIcon,
  // Menu,
  X,
  Headphones,
  Award,
} from "lucide-react";
import { useState, useEffect } from "react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { LoadingScreen } from "../../components/animations/LoadingScreen";
// import { TextReveal } from "../../components/animations/TextReveal";
// import { ProductCarousel } from "../../components/animations/ProductCarousel";
// import { ProductFilter } from "../../components/animations/ProductFilter";
import { AnimatedFAQ } from "../../components/animations/AnimatedFAQ";

// import p1 from "../../assets/p1.svg";
import logot from "../../assets/logot.png";
// import p2 from "../../assets/p2.svg";
// import p3 from "../../assets/p3.png";
// import p4 from "../../assets/p4.png";
// import p5 from "../../assets/p5.png";
// import p6 from "../../assets/p6.png";
// import model from "../../assets/model.png";
// import model1 from "../../assets/model1.png";
import rep from "../../assets/rep.png"
import model2 from "../../assets/model2.png";
import logo1 from "../../assets/logo1.png";

export const Desktop = (): JSX.Element => {
  const [isLoading, setIsLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  // const [activeCategory, setActiveCategory] = useState("NEW ARRIVAL");

  // Navigation items
  // const navItems = [
  //   { name: "All Products", href: "#" },
  //   { name: "Serum", href: "#" },
  //   { name: "Sunscreen", href: "#" },
  //   { name: "Bundle", href: "#" },
  // ];

  // Why our products section data
  const whyOurProducts = [
    {
      number: "01",
      title: "Skin Renewal",
      description:
        "Helps reduce pimples, fade dark spots, soothe sunburn, and support skin repair.",
    },
    {
      number: "02",
      title: "Radiant Glow",
      description:
        "Helps brighten skin, even out skin tone, and reduce the appearance of freckles and dark spots.",
    },
    {
      number: "03",
      title: "Deep Nourishment",
      description:
        "Provides lasting hydration, improves skin texture, and helps minimize the appearance of stretch marks.",
    },
  ];

  // Product data
  // const products = [
  //   {
  //     id: 1,
  //     name: "ALYA SKIN CLEANSER.",
  //     price: "FROM $29.99",
  //     image: p3,
  //     category: "CLEANSING",
  //   },
  //   {
  //     id: 2,
  //     name: "RITUAL OF SAKURA.",
  //     price: "FROM $27.99",
  //     image: p4,
  //     category: "NEW ARRIVAL",
  //   },
  //   {
  //     id: 3,
  //     name: "THE BODY LOTION.",
  //     price: "FROM $19.99",
  //     image: p5,
  //     category: "ANTI AGING",
  //   },
  // ];

  // Filter categories
  // const categories = ["NEW ARRIVAL", "CLEANSING", "ACNE FIGHTER", "ANTI AGING"];

  // Filter products based on active category
  // const filteredProducts = products.filter((product) =>
  //   activeCategory === "NEW ARRIVAL"
  //     ? true
  //     : product.category === activeCategory
  // );

  // FAQ data
  const faqs = [
    {
      question: "Can the product clear dark spot?",
      answer:
        "Absolutely! Our products are specifically formulated to target dark spots and hyperpigmentation. With consistent use, you can expect to see a noticeable improvement in your skin tone.",
    },
    {
      question: "Can the product clear sunburn?",
      answer:
        "Yes, our products contain soothing ingredients that can help alleviate the discomfort of sunburn. They work to calm inflammation and promote skin healing.",
    },
    {
      question: "Can the lotion clear stretch marks?",
      answer:
        "Our lotion is designed to improve skin elasticity and hydration, which can help reduce the appearance of stretch marks over time.",
    },
    {
      question: "Do you ship internationally?",
      answer:
        "Yes, we ship worldwide! Shipping costs and delivery times vary by location.",
    },
  ];

  // Footer links
  // const socialLinks = [
  //   {
  //     name: "Facebook",
  //     url: "https://www.facebook.com/bafascosmetics",
  //   },
  //   {
  //     name: "Instagram",
  //     url: "https://www.instagram.com/bafascosmetics/",
  //   },
  // ];
  // const policyLinks = ["Terms of Service", "Privacy Policy", "Cookies Policy"];

  const handleLoadingComplete = () => {
    setIsLoading(false);
    setTimeout(() => setShowContent(true), 100);
  };

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  if (isLoading) {
    return <LoadingScreen onComplete={handleLoadingComplete} />;
  }

  return (
    <div className="bg-[#eff5e1] flex flex-row justify-center w-full">
      <div
        className={`bg-[#eff5e1] overflow-hidden w-full max-w-[1920px] relative transition-all duration-1000 ${
          showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {/* Header/Navigation */}
        <header className="flex justify-between items-center px-4 md:px-8 lg:px-[100px] py-6 md:py-[49px] relative z-40">
          <div className="font-serif font-extrabold text-[#2d3b36] text-2xl md:text-3xl tracking-[0] leading-[normal]">
            TooWhite
          </div>

          {/* Desktop Navigation 
          <nav className="hidden lg:flex space-x-8">
            {navItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                className="font-serif font-normal text-[#2d3b36] text-xl tracking-[-1.00px] leading-[normal] hover:text-[#2d3b36]/70 transition-colors duration-200"
              >
                {item.name}
              </a>
            ))}
          </nav>
          */}

          {/* Desktop Icons 
          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center">
              <Button
                variant="ghost"
                size="icon"
                className="w-10 h-10 bg-[#f8fee5] rounded-[20px] hover:bg-[#f0f7d4] transition-colors"
              >
                <ShoppingBagIcon className="w-5 h-5" />
              </Button>
              <span className="font-serif font-normal text-[#2d3b36] text-lg lg:text-xl tracking-[-1.00px] ml-2">
                cart (1)
              </span>
            </div>

            <Button
              variant="ghost"
              size="icon"
              className="w-10 h-10 bg-[#f8fee5] rounded-[20px] hover:bg-[#f0f7d4] transition-colors"
            >
              <HeartIcon className="w-5 h-5" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="w-10 h-10 bg-[#f8fee5] rounded-[20px] hover:bg-[#f0f7d4] transition-colors"
            >
              <UserIcon className="w-5 h-5" />
            </Button>
          </div>
          */}

          {/* Mobile Menu Button */}
          {/* <Button
            variant="ghost"
            size="icon"
            className="md:hidden w-10 h-10 bg-[#f8fee5] rounded-[20px]"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </Button> */}
        </header>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 bg-[#eff5e1] z-50 md:hidden">
            <div className="flex justify-between items-center px-4 py-6">
              <div className="font-serif font-extrabold text-[#2d3b36] text-2xl">
                TooWhite
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="w-10 h-10 bg-[#f8fee5] rounded-[20px]"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            {/* <nav className="flex flex-col space-y-6 px-4 mt-8">
              {navItems.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="font-serif font-normal text-[#2d3b36] text-2xl tracking-[-1.00px] leading-[normal] py-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
            </nav> */}

            {/* 
            <div className="flex items-center justify-center space-x-6 mt-12">
              <Button
                variant="ghost"
                size="icon"
                className="w-12 h-12 bg-[#f8fee5] rounded-[20px]"
              >
                <ShoppingBagIcon className="w-6 h-6" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="w-12 h-12 bg-[#f8fee5] rounded-[20px]"
              >
                <HeartIcon className="w-6 h-6" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="w-12 h-12 bg-[#f8fee5] rounded-[20px]"
              >
                <UserIcon className="w-6 h-6" />
              </Button>
            </div>
            */}
          </div>
        )}

        {/* Hero Section */}
        <section className="px-4 md:px-8 lg:px-[100px] mt-8 md:mt-[100px] flex flex-col lg:flex-row justify-between items-center lg:items-start space-y-8 lg:space-y-0">
          <div className="max-w-[335px] text-center lg:text-left order-2 lg:order-1">
            <h1 className="font-serif font-normal italic text-[#2d3b36] text-md md:text-[20px] sm:text-[12px] tracking-[0] leading-[normal]">
              Too-White products is a multi action products that treats
              different skin issue concern. It is formulated to deeply nourish
              the skin.
            </h1>
            {/* <Button className="mt-6 md:mt-10 bg-[#2d3b36] text-[#eff5e1] rounded-[100px] h-[50px] md:h-[60px] w-[160px] md:w-[180px] hover:bg-[#2d3b36]/90 transition-all duration-300 transform hover:scale-105">
              <span className="font-serif font-normal text-lg md:text-xl">
                Shop Now
              </span>
            </Button> */}
          </div>

          <div className="relative text-center order-1 lg:order-2">
            <h2 className="font-serif font-bold text-[#2d3b36] text-[40px] md:text-[60px] lg:text-[80px] tracking-[-3.00px] leading-[0.9] whitespace-nowrap">
              GLOW
              <br className="" />
              NATUR-ALLY
            </h2>
          </div>

          <div className="order-3">
            <img
              className="w-[180px] md:w-[223px] h-[180px] md:h-[220px] object-cover rounded-xl"
              alt="Skin care beauty"
              src={logot}
            />
          </div>
        </section>

        {/* Large SKINCARE text with image */}
        <section className="relative mt-16 md:mt-[100px] h-[400px] md:h-[685px] overflow-hidden">
          <div className="font-serif absolute top-[200px] md:top-[410px] left-0 font-extrabold text-[#2d3b36] text-[120px] md:text-[200px] lg:text-[378px] tracking-[0] leading-[normal] whitespace-nowrap opacity-20 md:opacity-100">
            TOOWHITE
          </div>

          <img
            className="absolute w-[300px] md:w-[450px] lg:w-[610px] h-[350px] md:h-[500px] lg:h-[676px] top-0 left-1/2 md:left-[400px] lg:left-[673px] transform -translate-x-1/2 md:transform-none object-cover rounded-2xl"
            alt="Skincare product"
            src={rep}
          />

          <div className="absolute w-[280px] md:w-[400px] lg:w-[476px] h-[80px] md:h-[90px] lg:h-[100px] top-[320px] md:top-[450px] lg:top-[546px] left-1/2 md:left-[450px] lg:left-[740px] transform -translate-x-1/2 md:transform-none bg-[#eff5e1] rounded-[200px] flex items-center px-2">
            <div className="w-[70px] md:w-[80px] lg:w-[90px] h-[70px] md:h-[80px] lg:h-[90px] bg-[#eff5e1] rounded-[50px] border border-dashed border-[#2d3b36] flex items-center justify-center flex-shrink-0">
              <img
                className="w-12 md:w-16 lg:w-20 h-12 md:h-16 lg:h-20 object-cover rounded-full"
                alt="Skin care beauty"
                src={logot}
              />
            </div>
            <div className="font-serif ml-3 md:ml-4 font-normal italic text-[#2d3b36] text-[14px] md:text-lg lg:text-xl tracking-[0] leading-[normal] ">
              While giving you an invigorating cleansing experience.
            </div>
          </div>
        </section>

        {/* Main content section */}
        <section className="bg-[#fefff4] pt-12 md:pt-[99px] px-4 md:px-8 lg:px-[100px]">
          {/* Introduction text with animation
          <div className="mb-8 md:mb-[60px]">
            <TextReveal
              text="Experience the ultimate in skincare with our expertly formulated products, crafted to nourish, protect, and rejuvenate your skin. Combining the finest natural ingredients with advanced science, our collection ensures every skin type can achieve a radiant, healthy glow. Embrace your beauty with confidence every day. Experience the ultimate in skincare with our expertly formulated products, crafted to nourish, protect, and rejuvenate your skin."
              className="font-serif font-normal text-[24px] md:text-[36px] lg:text-[53px] tracking-[-1.86px] leading-[1.4] md:leading-[78px]"
            />
          </div>
           */}

          {/* Why our products section with model image */}
          <div className="mt-12 md:mt-[40px] flex flex-col lg:flex-row gap-8 lg:gap-2">
            {/* Left Content */}
            <div className="w-full lg:w-1/2">
              <Badge className="bg-[#fefff4] text-[#2d3b36] rounded-[100px] border border-solid border-[#2d3b36] h-[50px] md:h-[60px] px-6 md:px-[58px] flex items-center w-fit">
                <div className="w-4 md:w-5 h-4 md:h-5 rounded-[10px] bg-[#2d3b36] mr-3 md:mr-4"></div>
                <span className="font-serif font-normal text-sm md:text-md">
                  Why Our Products
                </span>
              </Badge>

              {/* Your skin deserves section */}
              <div className="mt-8 md:mt-[60px]">
                <h2 className="font-serif font-normal text-[#2d3b36] text-2xl md:text-4xl lg:text-5xl tracking-[-1.20px] leading-[normal]">
                  YOUR SKIN DESERVES <br />
                  THE BEST CARE.
                </h2>
                <p className="font-serif mt-4 md:mt-6 font-normal italic text-[#525349] text-base md:text-lg tracking-[-0.36px] leading-6">
                  Discover a curated collection of skincare products designed to
                  rejuvenate, protect, and pamper your skin. Explore our range
                  crafted with love backed by science, and inspired by nature.
                </p>
              </div>

              <div className="mt-8 md:mt-[60px] space-y-8 md:space-y-[40px]">
                {whyOurProducts.map((item, index) => (
                  <div key={index} className="flex">
                    <div
                      className="font-serif bg-clip-text text-transparent font-normal text-4xl tracking-[-1.20px] leading-[normal] whitespace-nowrap mr-8"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(41,51,48,1) 0%, rgba(254,255,244,1) 100%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      {item.number}
                    </div>

                    <div>
                      <h3 className="font-serif font-normal text-[#2d3b36] text-2xl md:text-3xl lg:text-4xl tracking-[-1.20px] leading-[normal]">
                        {item.title}
                      </h3>
                      <p className="font-serif mt-2 md:mt-4 font-normal text-[#525349] text-base md:text-lg tracking-[-0.36px] leading-6">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Image Section */}
            <div className="w-full lg:w-1/2  relative pb-12 md:mb-24">
              {/* Model Image */}
              <div
                className="w-full h-[600px] md:h-[800px] lg:h-[800px] bg-cover bg-center rounded-lg md:rounded-4xl"
                style={{ backgroundImage: `url(${model2})` }}
              >
                {/* Award Badge */}
                <div className="absolute bottom-6 md:bottom-[39px] left-1/2 lg:left-[225px] transform -translate-x-1/2 lg:transform-none flex items-center bg-[#eff5e1] rounded-[200px] px-3 md:px-5 py-2 md:py-4 w-fit mb-24">
                  <div className="w-[50px] md:w-[70px] h-[50px] md:h-[70px] bg-[#2d3b36] rounded-full flex items-center justify-center border border-dashed border-[#2d3b36] mr-3 md:mr-4">
                    <Award className="w-4 md:w-6 h-4 md:h-6 text-white" />
                  </div>
                  <div className="font-serif italic font-normal text-[#2d3b36] text-sm md:text-xl leading-tight whitespace-nowrap">
                    Best Skin Care Product
                    <br />
                    Award Wining
                  </div>
                </div>
              </div>

              {/* Footer Text */}
              {/* <div className="absolute bottom-2 md:bottom-4 w-full px-4 lg:px-0 flex justify-between text-[#2d3b36] text-lg md:text-xl font-normal">
                <span>SINCE 2001</span>
                <span className="cursor-pointer hover:text-[#2d3b36]/70 transition-colors">
                  LEARN MORE
                </span>
              </div> */}
            </div>
          </div>

          {/* Best Selling Products section
          <div className="mt-24 md:mt-[200px]">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 md:mb-[40px] space-y-4 md:space-y-0">
              <Badge className="bg-[#fefff4] text-[#2d3b36] rounded-[100px] border border-solid border-[#2d3b36] h-[50px] md:h-[60px] px-6 md:px-[58px] flex items-center w-fit">
                <div className="w-4 md:w-5 h-4 md:h-5 rounded-[10px] bg-[#2d3b36] mr-3 md:mr-4"></div>
                <span className="font-serif font-normal text-lg md:text-xl whitespace-nowrap">
                  Best Selling Products
                </span>
              </Badge>
            </div>

            <h2 className="text-center font-serif font-normal text-[#2d3b36] text-3xl md:text-5xl lg:text-6xl tracking-[-1.20px] leading-[normal] mb-8 md:mb-[60px]">
              Skincare That Brings Out
              <br />
              Your Natural Radiance
            </h2>

            <ProductCarousel
              products={products}
              className="mt-8 md:mt-[60px]"
              showSliderControls={true}
            />
          </div>
           */}

          {/* Full width banner with model */}
          {/* <div className="mt-24 md:mt-[200px] relative w-full h-[600px] md:h-[800px] lg:h-[1146px] rounded-lg lg:rounded-none overflow-hidden ">
            <img
              className="w-full h-full object-cover rounded-3xl"
              alt="Model with skincare"
              src={model}
            />
            <div className="absolute bottom-0 left-0 w-full h-[300px] md:h-[400px] rounded-[30px] [background:linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(41,51,48,1)_100%)] flex flex-col items-center justify-end pb-8 md:pb-[80px] px-4">
              <h2 className="font-serif font-normal text-[#fefff4] text-3xl md:text-5xl lg:text-[80px] text-center tracking-[-1.60px] leading-[normal] mb-6 md:mb-8">
                Feel Beautiful Inside and Out
                <br />
                with Every Product.
              </h2>
              <Button className="bg-[#fefff4] text-[#2d3b36] rounded-[100px] h-[50px] md:h-[60px] w-[160px] md:w-[180px] hover:bg-[#f0f7d4] transition-all duration-300 transform hover:scale-105">
                <span className="font-serif font-normal text-lg md:text-xl">
                  Shop Now
                </span>
              </Button>
            </div>
          </div> */}

          {/* Product categories section with filter functionality 
          <div className="mt-24 md:mt-[200px] text-center">
            <h2 className="font-serif font-normal text-[#2d3b36] text-3xl md:text-5xl lg:text-6xl text-center tracking-[-1.20px] leading-[normal] mb-8 md:mb-[60px]">
              Feel Beautiful Inside and Out
              <br />
              with Every Product.
            </h2>

            <ProductFilter
              categories={categories}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
            />

            <ProductCarousel
              products={filteredProducts}
              className="mt-12 md:mt-[80px]"
              showSliderControls={true}
            />
          </div>
          */}

          {/* FAQ and Support section */}
          <div className="mt-24 md:mt-[40px] flex flex-col lg:flex-row gap-8 lg:gap-[150px] ">
            <div className="w-full lg:w-1/2 h-[400px] md:h-[600px] lg:h-[900px] relative rounded-lg lg:rounded-none overflow-hidden md:pb-12 ">
              {/* Image behind badge */}
              <img
                src={logo1}
                alt="Product"
                className="w-full h-full object-cover rounded-2xl "
              />

              {/* Combined Badge with Headphone */}
              <div className="absolute bottom-6 md:bottom-[39px] left-1/2 lg:left-[225px] transform -translate-x-1/2 lg:transform-none flex items-center bg-[#eff5e1] rounded-[200px] px-3 md:px-5 py-2 md:py-4 w-fit md:mb-24">
                <div className="w-[50px] md:w-[70px] h-[50px] md:h-[70px] bg-[#2d3b36] rounded-full flex items-center justify-center border border-dashed border-[#2d3b36] mr-3 md:mr-4">
                  <Headphones className="w-4 md:w-6 h-4 md:h-6 text-white" />
                </div>
                <div className="font-serif italic font-normal text-[#2d3b36] text-sm md:text-xl leading-tight whitespace-nowrap">
                  24/7 We're Here
                  <br />
                  to Help You
                </div>
              </div>
            </div>

            <div className="flex-1">
              <Badge className="bg-[#fefff4] text-[#2d3b36] rounded-[100px] border border-solid border-[#2d3b36] h-[50px] md:h-[60px] px-6 md:px-[58px] flex items-center mb-6 md:mb-[40px] w-fit">
                <div className="w-4 md:w-5 h-4 md:h-5 rounded-[10px] bg-[#2d3b36] mr-3 md:mr-4"></div>
                <span className="font-serif font-normal text-sm md:text-md">
                  Frequently Asked Question
                </span>
              </Badge>

              <h2 className="font-serif font-normal text-[#2d3b36] text-2xl md:text-4xl lg:text-5xl tracking-[-1.20px] leading-[normal] mb-8 md:mb-[60px]">
                Answers to Your Skincare Questions
              </h2>

              <AnimatedFAQ faqs={faqs} />
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-[#2d3b36] text-[#e7e8e0] pt-12 md:pt-[199px] px-4 md:px-8 lg:px-[100px] pb-12 md:pb-[100px] relative overflow-hidden">
          <div className="flex flex-col md:flex-row justify-between mb-12 md:mb-[200px] space-y-8 md:space-y-0">
            <div>
              <h2 className="font-serif font-normal text-2xl md:text-4xl lg:text-5xl tracking-[-1.20px] leading-[normal]">
                Join The TooWhite Community Now.
              </h2>
            </div>
            {/* <div className="text-center md:text-right">
              <h3 className="font-serif font-normal text-md md:text-xl lg:text-2xl tracking-[-0.60px] leading-[normal] mb-2">
                Get in Touch
              </h3>
              <p className="font-serif font-normal italic text-2xl md:text-4xl lg:text-5xl tracking-[-1.20px] leading-[normal] hover:text-[#eff5e1]/80 transition-colors cursor-pointer">
                contact.toowhite.com
                <br />
                +2348032015715
              </p>
            </div> */}
          </div>

          <div className="flex flex-col md:flex-row justify-between space-y-8 md:space-y-0">
            {/* <div className="flex flex-wrap justify-center md:justify-start gap-4 md:gap-8">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-serif font-normal text-[#eff5e1] text-lg md:text-xl tracking-[-1.00px] leading-[normal] hover:text-[#eff5e1]/70 transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div> */}
            {/* <div className="flex flex-wrap justify-center md:justify-end gap-4 md:gap-8">
              {policyLinks.map((link, index) => (
                <a
                  key={index}
                  href="#"
                  className="font-serif font-normal text-[#eff5e1] text-lg md:text-xl tracking-[-1.00px] leading-[normal] hover:text-[#eff5e1]/70 transition-colors"
                >
                  {link}
                </a>
              ))}
            </div> */}
          </div>

          <div className="font-serif absolute bottom-0 left-0 font-bold text-[#3d4b4680] text-[120px] md:text-[250px] lg:text-[420px] tracking-[0] leading-[normal] whitespace-nowrap pointer-events-none">
            TOOWHITE
          </div>
        </footer>
      </div>
    </div>
  );
};

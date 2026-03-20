
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import visionImg from "../../assets/images/puja2.jpg";
import missionImg from "../../assets/images/puja3.jpg";
import valuesImg from "../../assets/images/puja4.jpg";
import objectivesImg from "../../assets/images/puja6.jpg";
import medical3 from "../../assets/images/medical3.jpg";
import topImg from "../../assets/images/charity4.jpg";
import medical1 from "../../assets/images/medical1.jpg";
import medical2 from "../../assets/images/medical2.jpg";
import medical4 from "../../assets/images/medical4.jpg";

import poltics1 from "../../assets/images/poltics1.jpg";
import poltics2 from "../../assets/images/poltics2.jpg";
import poltics3 from "../../assets/images/poltics3.jpg";
import poltics4 from "../../assets/images/poltics4.jpg";
import pop1 from "../../assets/images/pop1.jpg";
import pop2 from "../../assets/images/pop2.jpg";
import pop3 from "../../assets/images/pop3.jpg";
import pop4 from "../../assets/images/pop4.jpg";
import Educations3 from "../../assets/images/Educations3.jpg";
import hind2 from "../../assets/images/hind2.jpg";
const AboutPage = () => {
  const carouselSettings = {
    dots: false,
    infinite: true,
    speed: 800,
    fade: true,
    autoplay: true,
    autoplaySpeed: 2500,
    pauseOnHover: true,
    arrows: false,
  };

  const contentCards = [
    {
      title: "Vision",
      content: (
        <p className="text-xl text-orange-500">
          <span className="underline decoration-orange-400">Empowering Communities</span>, <span className="underline decoration-orange-400">Enriching Lives</span>
        </p>
      ),
      images: [visionImg, missionImg, valuesImg],
    },
    {
      title: "Mission",
      content: (
        <p className="text-xl leading-relaxed text-orange-500">
          To serve humanity with <span className="underline decoration-orange-400">compassion</span>, <span className="underline decoration-orange-400">dignity</span>, and <span className="underline decoration-orange-400">respect</span>, by providing holistic support to the underprivileged, promoting <span className="underline decoration-orange-400">education</span>, <span className="underline decoration-orange-400">healthcare</span>, and <span className="underline decoration-orange-400">spiritual growth</span>, while preserving and promoting the rich <span className="underline decoration-orange-400">cultural heritage</span> of our community.
        </p>
      ),
      images: [poltics1, poltics2, poltics3, poltics4],
    },
    {
      title: "Core Values",
      content: (
        <ul className="list-disc pl-5 space-y-2 text-orange-500 text-xl">
          <li><span className="underline decoration-orange-400">Compassion</span>: Serving with empathy and kindness</li>
          <li><span className="underline decoration-orange-400">Integrity</span>: Operating with transparency and accountability</li>
          <li><span className="underline decoration-orange-400">Inclusivity</span>: Embracing diversity and promoting equality</li>
          <li><span className="underline decoration-orange-400">Excellence</span>: Striving for quality and innovation in all endeavors</li>
          <li><span className="underline decoration-orange-400">Spiritual Growth</span>: Nurturing the mind, body, and soul</li>
        </ul>
      ),
      images: [pop1, pop2,pop3,pop4],
    },
    {
      title: "Objectives",
      content: (
        <ul className="list-disc pl-5 space-y-2 text-orange-500 text-xl">
          <li><span className="underline decoration-orange-400">Education</span>: Providing access to quality education, skill development, and vocational training</li>
          <li><span className="underline decoration-orange-400">Healthcare</span>: Offering medical care, health awareness, and wellness programs</li>
          <li><span className="underline decoration-orange-400">Community Development</span>: Supporting marginalized communities, promoting social welfare, and empowering women and children</li>
          <li><span className="underline decoration-orange-400">Cultural Preservation</span>: Preserving and promoting the rich cultural heritage of our community, including the sacred Siddheshwari Shaktipith</li>
          <li><span className="underline decoration-orange-400">Disaster Relief</span>: Providing humanitarian aid and support during times of crisis</li>
        </ul>
      ),
      images: [Educations3,medical4 ,hind2],
    },
    {
      title: "Goals",
      content: (
        <>
          <ul className="list-disc pl-5 space-y-2 text-orange-500 text-xl">
            <li><span className="underline decoration-orange-400">Empower</span> underprivileged communities through education, healthcare, and economic empowerment</li>
            <li><span className="underline decoration-orange-400">Promote</span> spiritual growth through cultural and spiritual programs</li>
            <li><span className="underline decoration-orange-400">Foster</span> community development through inclusive and sustainable initiatives</li>
            <li><span className="underline decoration-orange-400">Preserve</span> cultural heritage through documentation, preservation, and promotion</li>
          </ul>
          <p className="italic text-orange-400 mt-2 text-xl">
            By working together towards these goals, Maa Siddheshwari Charitable Trust aims to create a positive impact in the lives of individuals and communities, inspiring a brighter future for all.
          </p>
        </>
      ),
      images: [medical1, medical2, medical3, medical4],
    },
  ];

  return (
    <div className="bg-gray-50 text-gray-800">
      <section className="flex flex-col-reverse lg:flex-row items-center max-w-7xl mx-auto py-16 px-4 lg:px-8 gap-10">
        <div className="lg:w-1/2">
          {/* <h2 className="text-5xl text-orange-500 mb-6"> Maa Siddheshwari Trust</h2> */}
          <p className="text-xl leading-relaxed text-orange-500">
            Our mission is to serve humanity with <span className="underline decoration-orange-400">compassion</span> and <span className="underline decoration-orange-400">dignity</span>. We empower communities by providing access to <span className="underline decoration-orange-400">education</span>, <span className="underline decoration-orange-400">healthcare</span>, and <span className="underline decoration-orange-400">spiritual guidance</span> — while preserving the cultural richness of Siddheshwari Shaktipith.
          </p>
        </div>
        <div className="lg:w-1/2">
          <img src={topImg} alt="Trust Introduction" className="rounded-xl shadow-xl hover:scale-105 transition-transform duration-500" />
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-14 space-y-20">
        {contentCards.map((item, i) => (
          <div
            key={i}
            className={`bg-white rounded-2xl shadow-md hover:shadow-2xl transition duration-300 overflow-hidden md:flex ${i % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
          >
            <div className="md:w-1/3">
              <Slider {...carouselSettings}>
                {item.images.map((img, idx) => (
                  <img
                    key={idx}
                    src={img}
                    alt={`${item.title}-${idx}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                ))}
              </Slider>
            </div>
            <div className="md:w-2/3 p-8">
              <div className="flex items-center space-x-4 mb-4">
                {item.icon}
                <h3 className="text-3xl text-orange-500">{item.title}</h3>
              </div>
              <div className="text-xl leading-relaxed">{item.content}</div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default AboutPage;

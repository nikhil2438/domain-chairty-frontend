import React from "react";
import { Link } from "react-router-dom";

const AboutSection = () => {
  return (
    <section className="py-12">
      <div className="relative bg-white rounded-3xl shadow-lg overflow-hidden max-w-6xl mx-auto">
        <div className="relative z-10 p-8 sm:p-12 text-center text-red-500">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">हमारे बारे में</h2>

          <p className="text-lg sm:text-xl leading-relaxed font-medium text-red-700">
            माँ सिद्धेश्वरी चैरिटेबल ट्रस्ट भारतीय पारंपरिक ज्ञान प्रणाली सहित धर्म और आध्यात्मिकता को आगे बढ़ाने पर काम करता है;
            हम जाति, पंथ, भाषा और धर्म से परे शिक्षा और कौशल पर ध्यान केंद्रित करते हैं। <br /><br />
            हम भारतीय संस्कृति और शैक्षिक विरासत को भी बढ़ावा देते हैं और समग्र दृष्टिकोण के साथ लोगों के सामाजिक, आर्थिक,
            सांस्कृतिक और आध्यात्मिक विकास को प्रोत्साहित करने के लिए परियोजनाएं चलाते हैं।
          </p>

       
          <div className="mt-10 text-left sm:text-center">
            <p className="text-xl sm:text-2xl font-semibold text-orange-700 mb-2">
               Our Vision: <span className="font-semibold text-orange-700">Empowering Communities, Enriching Lives</span>
            </p>
            <p className="text-lg sm:text-2xl font-semibold  text-orange-700">
               Our Mission: <span className="font-semibold">To serve humanity with compassion and dignity...</span>
            </p>

            
            <div className="mt-6">
              <Link
                to="/about"
                className="inline-block bg-orange-600 hover:bg-orange-700 text-white font-semibold px-6 py-2 rounded-full shadow-md transition duration-300"
              >
                 Read More About Us →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
 

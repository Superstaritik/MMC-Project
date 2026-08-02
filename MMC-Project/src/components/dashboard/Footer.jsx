import React from "react";
import {
  FaInstagram,
  FaTwitter,
  FaLinkedin,
  FaFacebook,
  FaMapMarkerAlt,
  FaPhoneAlt,
} from "react-icons/fa";
import Logo from "../../assets/logo-MMC.png";
const Footer = () => {
  return (
    <footer className="bg-black  text-white py-14 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-5 gap-10">

      
        <div className="space-y-4">
          <img
            src={Logo}
            alt="logo"
            className="w-40"
          />

          <p className="text-[#FAD293] text-sm leading-relaxed">
Your one-stop solution for reliable car repair, maintenance, and emergency roadside assistance.          </p>

       
          <div className="flex gap-4 text-xl">
            <FaInstagram className="cursor-pointer hover:text-pink-500 transition" />
            <FaFacebook className="cursor-pointer hover:text-blue-500 transition" />
            <FaTwitter className="cursor-pointer hover:text-blue-400 transition" />
            <FaLinkedin className="cursor-pointer hover:text-blue-600 transition" />
          </div>

         
        </div>

        
        <div>
          <h4 className="font-semibold mb-4 text-lg">Quick Links</h4>
          <ul className="space-y-2 text-[#FAD293]">
            <li className="hover:text-white cursor-pointer">Services</li>
            <li className="hover:text-white cursor-pointer">Register As a Repairer</li>
            <li className="hover:text-white cursor-pointer">FAQs & Support</li>
            <li className="hover:text-white cursor-pointer">Contact Us</li>
            <li className="hover:text-white cursor-pointer">About Us</li>
          </ul>
        </div>

        {/* SERVICES */}
        <div>
          <h4 className="font-semibold mb-4 text-lg">Services</h4>
          <ul className="space-y-2 text-[#FAD293]">
            <li>Smart Repair</li>
            <li>Modifications</li>
            <li>Tyre Fitter</li>
            <li>Chauffeur Service</li>
            <li>Book Valet</li>
            <li>Car Hire</li>
          </ul>
        </div>

        {/* COMPANY INFO */}
        <div>
          <h4 className="font-semibold mb-4 text-lg">Company Info</h4>
          <ul className="space-y-2 text-[#FAD293]">
            <li>About Us</li>
            <li>Careers</li>
            <li>FAQ</li>
            <li>Privacy Policy</li>
            <li>Support</li>
            <li>E-commerce Business</li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h4 className="font-semibold mb-4  text-lg">Contact</h4>

          <div className="text-gray-400 space-y-4 text-sm">

            <div className="flex gap-2">
              <FaMapMarkerAlt className="mt-1 text-[#FAD293]" />
              <p className="text-[#FAD293]">
                B-405 Amol Space, Baikunth Dham, Khajrana Main Road, Indore
                452018
              </p>
            </div>

            <div className="flex gap-2 items-center">
              <FaPhoneAlt className="text-[#FAD293]" />
              <p className="text-[#FAD293]">+91 9981866409 (Sales)</p>
            </div>

            <div className="flex gap-2 items-center">
              <FaPhoneAlt className="ttext-[#FAD293]" />
              <p className="text-[#FAD293]">+91 8827211560 (HR)</p>
            </div>

            <p className="text-[#FAD293]">mmc@motormarket.com</p>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
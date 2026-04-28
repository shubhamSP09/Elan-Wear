import React from "react";
import Title from "../components/Title";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import NewsLetter from "../components/NewsLetter";

const Contact = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="text-3xl font-bold mb-3">
            <Title text1={"Contact"} text2={"Us"} />
          </div>
          <p className="text-gray-600">
            Get in touch with us for any questions or support
          </p>
        </div>

        {/* Store Details Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Phone */}
          <div className="bg-white p-6 rounded-xl shadow border">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <PhoneIcon className="text-blue-600 text-2xl" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Call Us
                </h3>
                <p className="text-lg text-gray-800 mb-1">+91 90216 27434</p>
                <p className="text-gray-600">
                  Available Monday to Saturday, 10 AM to 8 PM
                </p>
              </div>
            </div>
          </div>

          {/* Email */}
          <div className="bg-white p-6 rounded-xl shadow border">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <EmailIcon className="text-green-600 text-2xl" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Email Us
                </h3>
                <p className="text-lg text-gray-800 mb-1">
                  shubhampatil9237@gmail.com
                </p>
                <p className="text-gray-600">We reply within 24 hours</p>
              </div>
            </div>
          </div>

          {/* Address */}
          <div className="bg-white p-6 rounded-xl shadow border">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-purple-100 rounded-lg">
                <LocationOnIcon className="text-purple-600 text-2xl" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Store Address
                </h3>
                <p className="text-gray-800 mb-1">123 Shopping Street</p>
                <p className="text-gray-800 mb-1">Mumbai, Maharashtra</p>
                <p className="text-gray-600">Pin Code: 400001</p>
              </div>
            </div>
          </div>

          {/* Business Hours */}
          <div className="bg-white p-6 rounded-xl shadow border">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-yellow-100 rounded-lg">
                <AccessTimeIcon className="text-yellow-600 text-2xl" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Business Hours
                </h3>
                <div className="text-gray-800">
                  <p className="mb-1">Monday - Friday: 10:00 AM - 8:00 PM</p>
                  <p className="mb-1">Saturday: 10:00 AM - 6:00 PM</p>
                  <p>Sunday: 11:00 AM - 5:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Store Features */}
        <div className="mt-8 bg-white p-6 rounded-xl shadow border">
          <h2 className="text-xl font-bold text-gray-900 mb-6">
            Why Shop With Us
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-gray-700">Cash on Delivery Available</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-gray-700">7-Day Return Policy</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-gray-700">Free Shipping Over ₹999</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-gray-700">Genuine Products Only</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-gray-700">Fast Delivery Across India</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-gray-700">Secure Payment Options</span>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-8 bg-white p-6 rounded-xl shadow border">
          <h2 className="text-xl font-bold text-gray-900 mb-6">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">
                How long does delivery take?
              </h3>
              <p className="text-gray-600">
                Delivery typically takes 3-7 business days across India,
                depending on your location.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">
                What is your return policy?
              </h3>
              <p className="text-gray-600">
                We offer a 7-day return policy for unused products in original
                packaging.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">
                Is Cash on Delivery available?
              </h3>
              <p className="text-gray-600">
                Yes, Cash on Delivery is available for most locations in India.
              </p>
            </div>
          </div>
        </div>
      </div>
      <NewsLetter />
    </div>
  );
};

export default Contact;

import React from "react";
import Title from "../components/Title";

import NewsLetter from "../components/NewsLetter";

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="text-3xl md:text-4xl font-bold mb-4">
            <Title text1={"About"} text2={"Us"} />
          </div>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Welcome to <strong>ÉlanWear</strong> — your trusted destination for
            quality fashion products, modern style, and exceptional service.
            “Élan” is a French word meaning <em>style, flair, and energy</em>,
            which inspires our brand to bring elegance and confidence to your
            wardrobe.
          </p>
        </div>

        {/* Our Story */}
        <div className="bg-white rounded-xl shadow-sm border p-8 mb-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  ÉlanWear began with a simple idea: to merge style, comfort,
                  and sophistication into everyday fashion. We wanted to create
                  a brand that embodies the energy, elegance, and creativity of
                  modern life.
                </p>
                <p>
                  Every product is carefully selected for quality and style,
                  ensuring you feel confident and fashionable in everything you
                  wear.
                </p>
                <p>
                  Our mission is to make fashion accessible, enjoyable, and
                  meaningful, bringing the spirit of “Élan” to every wardrobe.
                </p>
              </div>
            </div>
            <div className="rounded-lg overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop"
                alt="Our Store"
                className="w-full h-64 object-cover rounded-lg"
              />
            </div>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="bg-white rounded-xl shadow-sm border p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Why Choose ÉlanWear
          </h2>
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="text-green-600 mt-1">✓</div>
              <div>
                <h3 className="font-semibold text-gray-900">Easy Returns</h3>
                <p className="text-gray-600">
                  Simple 7-day return policy for all products
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="text-green-600 mt-1">✓</div>
              <div>
                <h3 className="font-semibold text-gray-900">COD Available</h3>
                <p className="text-gray-600">Pay when you receive your order</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="text-green-600 mt-1">✓</div>
              <div>
                <h3 className="font-semibold text-gray-900">
                  Genuine Products
                </h3>
                <p className="text-gray-600">
                  100% authentic products with warranty
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="text-green-600 mt-1">✓</div>
              <div>
                <h3 className="font-semibold text-gray-900">Fast Support</h3>
                <p className="text-gray-600">
                  Quick responses to all your queries
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <NewsLetter />
    </div>
  );
};

export default About;

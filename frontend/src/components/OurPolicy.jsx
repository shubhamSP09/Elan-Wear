import React from "react";
import SwapHorizontalCircleOutlinedIcon from "@mui/icons-material/SwapHorizontalCircleOutlined";
import AutorenewOutlinedIcon from "@mui/icons-material/AutorenewOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";

const OurPolicy = () => {
  return (
    <div className="flex flex-col md:flex-row justify-around py-0 md:py-10 bg-gray-100">
      <div className="flex md:flex-col items-center md:w-70 py-5 md:py-0 mx-6 md:mx-0 gap-5 md:gap-0">
        <SwapHorizontalCircleOutlinedIcon
          sx={{
            fontSize: {
              xs: 30,
              sm: 40,
              md: 50,
              lg: 60,
            },
          }}
        />
        <div>
          <p className="text-base lg:text-lg md:text-center font-extrabold m">
            Easy Exchange
          </p>
          <p className="text-center text-xs md:text-sm">
            Exchange your product anytime without any hassle
          </p>
        </div>
      </div>

      <div className="flex md:flex-col items-center md:w-70 py-5 md:py-0 mx-6 md:mx-0 gap-5 md:gap-0">
        <AutorenewOutlinedIcon
          sx={{
            fontSize: {
              xs: 30,
              sm: 40,
              md: 50,
              lg: 60,
            },
          }}
        />
        <div>
          <p className="text-base lg:text-lg md:text-center font-extrabold m">
            7 Days Easy Return
          </p>
          <p className="text-center text-xs md:text-sm">
            Return your product easily with our simple return policy
          </p>
        </div>
      </div>

      <div className="flex md:flex-col items-center md:w-70 py-5 md:py-0 mx-6 md:mx-0 gap-5 md:gap-0">
        <SupportAgentOutlinedIcon
          sx={{
            fontSize: {
              xs: 30,
              sm: 40,
              md: 50,
              lg: 60,
            },
          }}
        />
        <div>
          <p className="text-base lg:text-lg md:text-center font-extrabold m">
            Customer Support
          </p>
          <p className="text-center text-xs md:text-sm">
            Get help anytime with our 24/7 customer support
          </p>
        </div>
      </div>
    </div>
  );
};

export default OurPolicy;

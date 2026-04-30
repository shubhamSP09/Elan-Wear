import newsletterModel from "../models/newsletterModel.js";

export const subscribeNewsletter = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    const existing = await newsletterModel.findOne({ email });

    if (existing) {
      return res.status(400).json({
        success: false,
        message: "Already subscribed",
      });
    }

    await newsletterModel.create({ email });

    return res.status(200).json({
      success: true,
      message: "Subscribed successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

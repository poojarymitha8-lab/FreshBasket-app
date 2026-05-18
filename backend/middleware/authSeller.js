import jwt from "jsonwebtoken";

const authSeller = async (req, res, next) => {
  try {

    const { sellerToken } = req.cookies;

    // check token
    if (!sellerToken) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    // verify token
    const decoded = jwt.verify(
      sellerToken,
      process.env.JWT_SECRET
    );

    // check admin email
    if (decoded.email !== process.env.SELLER_EMAIL) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    next();

  } catch (error) {
    console.log(error);

    return res.status(401).json({
      success: false,
      message: "Unauthorized",
    });
  }
};

export default authSeller;
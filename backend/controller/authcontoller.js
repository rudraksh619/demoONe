import auth from "../model/authModel.js";
import bcrypt from "bcrypt";

import jwt from "jsonwebtoken";

export const handleSignup = async (req, res) => {
  const body = req.body;
  if (!body) {
    return res.status(400).json({ err: "first Provide the data" });
  }

  const { email, password, username } = body;

  const hashPassword = await bcrypt.hash(password, 8);

  try {
    const data = await auth.create({
      email: email,
      password: hashPassword,
      username: username,
    });

    return res.status(200).json(data);
  } catch (error) {
    return res.status(400).json(error);
  }
};

export const handleSingnin = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await auth.findOne({ email });

    if (await bcrypt.compare(password, user.password)) {
      const token = jwt.sign(
        {
          email: email,

          id: user._id,
        },
        "mysecretKey"
      );
      res.cookie("token",token ,{
        httpOnly : true,
        secure : false,
        maxAge : 60*60*1000
      })
      return res.status(200).json({ token: token, user: user });
    }

    return res.status(400).json({ error: "wrong credentials" });
  } catch (error) {
    return res.status(400).json(error);
  }
};

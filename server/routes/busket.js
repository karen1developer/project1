// import { express } from "express";
// import { router } from "express";
// import { protect } from "../middleware/auth";
// import User from "../models/user";

// router.post("/:id", protect, async (req, res) => {
//   const user = await User.FindById(req.user._id);
//   if (user.busket.indexOf(req.params.id) !== -1)
//     return res.status(400).json({ message: "error" });
//   user.busket.push(req.params.id);
//   await user.save();
//   res.status(200).json(user.busket);
// });
// router.get("/", protect, async (req, res) => {
//   res.status(200).json(req.user.busket);
// });

// export default router;

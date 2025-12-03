const express = require("express");
const { register } = require("../controller/user.controller");

const router = express.Router();

router.post("/user/signup", register);

module.exports = router;

const { handleHealthCheck } = require("../controllers/test");
const express = require("express");

const router = express.Router();

router.get('/api/health',handleHealthCheck);

module.exports = router;

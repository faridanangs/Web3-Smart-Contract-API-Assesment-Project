const express = require('express');
const { getERC20TokenDetail } = require('./erc20TokenController');

const router = express.Router();

router.route('/anangs/apitest').get(getERC20TokenDetail);

module.exports = router;

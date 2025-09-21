const { ethers } = require('ethers');
const { USDTAddress, USDTAbi, provider } = require('./constant');
const asyncErrorHandler = require('../middlewares/helpers/asyncErrorHandler');

exports.getERC20TokenDetail = asyncErrorHandler(async (req, res, next) => {
  const contract = new ethers.Contract(USDTAddress, USDTAbi, provider);

  const name = await contract.name();
  const symbol = await contract.symbol();
  const decimals = await contract.decimals();
  const totalSupply = await contract.totalSupply();
  const balanceOf = await contract.balanceOf(
    '0xcaB108CA64Fa6860750a4418A5b7c7B86288d6fe'
  );

  const data = {
    name: name,
    symbol: symbol,
    decimals: Number(decimals),
    totalSupply: totalSupply.toString(),
    balanceOf: balanceOf.toString(),
  };

  console.log('data: ', data);

  res.status(200).json({
    success: true,
    data,
  });
});

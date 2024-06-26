const STK = "030073600061";
const TYPE = "compact2";
const ADDINFO = "Thanh toan ve phim HKCCinemas";
const ACCOUNTNAME = "HOANG KIM CUONG";

export const paymentConfig = (amount) => {
  console.log(amount);
  return `https://img.vietqr.io/image/STB-${STK}-${TYPE}.png
              ?amount=${amount}&addInfo='${ADDINFO}'&accountName=${ACCOUNTNAME}`;
};

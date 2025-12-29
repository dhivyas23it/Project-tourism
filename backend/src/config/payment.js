module.exports = {
  createPayment: async (amount) => {
    return {
      paymentId: "PAY123456",
      amount
    };
  }
};

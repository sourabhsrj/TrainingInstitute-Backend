const { create } = require("../model/user.dao");

module.exports = {
  create: (data, callback) => {
    return create(data, callback);
  },
};

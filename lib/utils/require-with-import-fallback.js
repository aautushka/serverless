'use strict';

module.exports = async (modPath) => {
  try {
    return require(modPath);
  } catch (error) {
    // Fallback to import() if the runtime supports native ESM
    if (error.code === 'ERR_REQUIRE_ESM' || error.code === 'ERR_REQUIRE_ASYNC_MODULE') {
      return (await require('./import-esm')(modPath)).default;
    }
    throw error;
  }
};

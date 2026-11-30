const fs = require("fs");
const path = require("path");

// The test files on the challenge branches are written for Hardhat 3.
// A grader on an older Hardhat can't run them, so downloading them would
// break grading. Until the grader is migrated it uses the tests committed in
// hardhat/test and hardhat/contracts.
const REQUIRED_HARDHAT_MAJOR = 3;

// Returns why install is blocked, or null when it's safe to run.
const getInstallBlockedReason = () => {
  const hardhatPackagePath = path.join(
    __dirname,
    "..",
    "node_modules",
    "hardhat",
    "package.json"
  );
  const { version } = JSON.parse(fs.readFileSync(hardhatPackagePath, "utf8"));

  if (Number(version.split(".")[0]) >= REQUIRED_HARDHAT_MAJOR) {
    return null;
  }

  return (
    `Install is disabled: the challenge branches ship Hardhat ${REQUIRED_HARDHAT_MAJOR} tests, ` +
    `but this grader runs Hardhat ${version}. Downloading them would break grading. ` +
    `The grader uses the tests committed in hardhat/test and hardhat/contracts.`
  );
};

module.exports = { getInstallBlockedReason };

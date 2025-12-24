export default {
  spec_dir: "..",
  spec_files: [
    "/Users/luisab/Documents/JavaScript/superSimpleDev/javascript-amazon-project-main/tests/spec/**/*[sS]pec.?(m)js",
  ],
  helpers: ["helpers/**/*.?(m)js"],
  env: {
    stopSpecOnExpectationFailure: false,
    random: true,
    forbidDuplicateNames: true,
  },
};

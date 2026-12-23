module.exports = {
  transform: {
    "^.+\\.tsx?$": ["esbuild-jest", { sourcemap: true }],
  },
  testEnvironment: "node",
  testMatch: ["**/test/**/*.test.ts"],
  watchPathIgnorePatterns: ["dist\\/"],
  collectCoverageFrom: ["src/**/*.ts"],
  coverageProvider: "v8",
  setupFiles: ["./jest.setup.js"], // This file will contain setup code for Jest
  moduleNameMapper: {
    "^@src/(.*)$": "<rootDir>/src/$1", // This helps in importing modules with absolute paths
  },
  globals: {
    "process.env.PIPEDRIVE_API_KEY": process.env.PIPEDRIVE_API_KEY || "", // Set it in the environment, never in this file
  },
};

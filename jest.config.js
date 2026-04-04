/**
 * Jest configuration for Next.js.
 *
 * Uses jest-environment-jsdom so React components can be rendered and
 * tested in a simulated browser environment.
 */

const nextJest = require("next/jest");

const createJestConfig = nextJest({
  // Provide the path to your Next.js app so jest can load next.config.mjs
  // and .env files in your test environment.
  dir: "./",
});

/** @type {import('jest').Config} */
const customJestConfig = {
  // Add module name mapper to support path aliases like @/components/*
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/$1",
  },

  // Test environment
  testEnvironment: "jest-environment-jsdom",

  // Setup files that run after the test framework is installed
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],

  // Collect coverage from these paths
  collectCoverageFrom: [
    "app/**/*.{ts,tsx}",
    "components/**/*.{ts,tsx}",
    "lib/**/*.{ts,tsx}",
    "!**/*.d.ts",
    "!**/node_modules/**",
  ],

  // Coverage thresholds
  coverageThreshold: {
    global: {
      branches: 50,
      functions: 50,
      lines: 50,
      statements: 50,
    },
  },
};

module.exports = createJestConfig(customJestConfig);

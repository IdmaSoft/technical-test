/** @type {import('jest').Config} */
export default {
  testEnvironment: 'jsdom',
  rootDir: 'src',
  setupFilesAfterEnv: ['<rootDir>/test-setup.ts'],
  transform: { '^.+\\.tsx?$': ['ts-jest', { tsconfig: 'tsconfig.jest.json' }] },
  moduleNameMapper: {
    '\\.css$': 'identity-obj-proxy',
    '/config/env$': '<rootDir>/shared/config/env.mock.ts',
  },
  collectCoverage: true,
  collectCoverageFrom: [
    '**/*.{ts,tsx}',
    '!main.tsx',
    '!test-*.{ts,tsx}',
    '!shared/config/env*.ts',
    '!**/*.d.ts',
    '!**/*.spec.{ts,tsx}',
  ],
  coverageDirectory: '../coverage',
  coverageThreshold: {
    global: { statements: 80, branches: 80, functions: 80, lines: 80 },
  },
};

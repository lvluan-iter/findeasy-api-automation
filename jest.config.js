/** @type {import('jest').Config} */
const config = {
  preset: 'ts-jest',              
  testEnvironment: 'node',       
  roots: ['<rootDir>/src'],      
  moduleFileExtensions: ['ts', 'js', 'json', 'node'],
  testMatch: [                    
    '**/__tests__/**/*.test.ts',
    '**/?(*.)+(spec|test).ts'
  ],
  moduleNameMapper: {            
    '^@src/(.*)$': '<rootDir>/src/$1'
  },
  clearMocks: true,
  coverageDirectory: 'coverage',
  collectCoverageFrom: [
    'src/**/*.{ts,js}',
    '!src/**/*.d.ts'
  ]
};

module.exports = config;

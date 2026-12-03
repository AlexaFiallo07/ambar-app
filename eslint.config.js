// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ['dist/*'],
  },
  {
    // Reanimated shared values (`.value`) and PanResponder refs are mutable by
    // design. The React Compiler rules cannot see through the worklet boundary
    // and report false positives on these two files.
    files: ['src/app/(tabs)/yacimiento.tsx', 'src/components/turntable.tsx'],
    rules: {
      'react-hooks/immutability': 'off',
      'react-hooks/refs': 'off',
    },
  },
]);

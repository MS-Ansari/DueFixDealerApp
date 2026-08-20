// module.exports = {
//   presets: ['module:@react-native/babel-preset'],
//   plugins: ['nativewind/babel'],
// };





module.exports = {
  presets: ['module:@react-native/babel-preset', 'nativewind/babel'],
  plugins: [
    'react-native-reanimated/plugin', // MUST BE LAST
  ],
};
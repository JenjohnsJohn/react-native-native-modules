# react-native-native-modules

React Native battery adapter with explicit missing bridge fallback.

**Developer preview · MIT**

The JS boundary expects BatteryInfo.level() to return a promise with a value between zero and one. Without a registered native implementation, Refresh reports an unavailable module. Native registration is not included.

Use Node 22 and an Expo SDK 54 development client. Run npm start after installation. CI tests the model and produces an Android JavaScript bundle. A native device run is still needed.

## Check locally

```sh
npm install
npm test
npx expo export --platform android
```

See [next steps](ROADMAP.md) and [contribution guidance](CONTRIBUTING.md).

export default {
  expo: {
    name: "SellKro",
    slug: "sellkro",
    version: "1.0.0",
    orientation: "portrait",
    userInterfaceStyle: "dark",
    newArchEnabled: true,

    icon: "./assets/icon.png",

    splash: {
      image: "./assets/splash-icon.png",
      resizeMode: "contain",
      backgroundColor: "#121212",
    },

    ios: {
      supportsTablet: true,
    },

    android: {
      package: "com.cygnus.sellkro",
      edgeToEdgeEnabled: true,
      permissions: ["android.permission.RECORD_AUDIO"],
      adaptiveIcon: {
        foregroundImage: "./assets/adaptive-icon.png",
        backgroundColor: "#4CD17F",
      },
    },

    web: {
      favicon: "./assets/favicon.png",
      bundler: "metro",
    },

    plugins: [
      "expo-font",
      [
        "expo-image-picker",
        {
          photosPermission:
            "The app accesses your photos to let you share them with your friends.",
        },
      ],
      [
        "expo-secure-store",
        {
          configureAndroidBackup: true,
          faceIDPermission:
            "Allow $(PRODUCT_NAME) to access your Face ID biometric data.",
        },
      ],
      "@maplibre/maplibre-react-native",
    ],

    extra: {
      eas: {
        projectId: "0dcffe0b-c468-47bf-bc43-81e5ebe2eb02",
      },
    },

    runtimeVersion: {
      policy: "appVersion",
    },

    updates: {
      url: "https://u.expo.dev/0dcffe0b-c468-47bf-bc43-81e5ebe2eb02",
    },
  },
};

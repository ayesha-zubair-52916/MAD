// import { StyleSheet } from "react-native";

// export const colors = {
//   primary: "#4F46E5",
//   background: "#F5F7FB",
//   white: "#fff",
//   text: "#111827",
//   gray: "#6B7280",
//   light: "#E5E7EB",
// };

// export const globalStyles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: colors.background,
//     padding: 20,
//     marginTop:20
//   },

//   title: {
//     fontSize: 28,
//     fontWeight: "bold",
//     color: colors.text,
//     marginBottom: 20,
//   },

//   input: {
//     backgroundColor: colors.white,
//     borderWidth: 1,
//     borderColor: colors.light,
//     padding: 12,
//     borderRadius: 10,
//     marginBottom: 10,
//   },

//   button: {
//     backgroundColor: colors.primary,
//     padding: 12,
//     borderRadius: 10,
//     alignItems: "center",
//     marginTop: 10,
//   },

//   buttonText: {
//     color: "#fff",
//     fontWeight: "600",
//   },

//   card: {
//     backgroundColor: colors.white,
//     padding: 15,
//     borderRadius: 12,
//     marginTop: 10,
//     elevation: 2,
//   },

//   link: {
//     color: colors.primary,
//     textAlign: "center",
//     marginTop: 15,
//   },

//   mButton: {
//   position: "absolute",
//   bottom: 30,
//   right: 120,
//   width: 150,
//   height: 40,
//   borderRadius: 10,
//   backgroundColor: "#4F46E5",
//   alignItems: "center",
//   justifyContent: "center",
//   elevation: 5,
//   marginTop:100
// },

// mText: {
//   color: "#fff",
//   fontSize: 18,
//   fontWeight: "bold",
// },
// });

import { StyleSheet } from "react-native";

export const colors = {
  primary: "#4F46E5",
  background: "#F5F7FB",
  white: "#FFFFFF",
  text: "#111827",
  gray: "#6B7280",
  light: "#E5E7EB",
};

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: "center",   // center vertically
    padding: 20,
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: colors.text,
    marginBottom: 25,
    textAlign: "center", // center title
  },

  input: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.light,
    padding: 14,
    borderRadius: 12,
    marginBottom: 15,
    fontSize: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },

  button: {
    backgroundColor: colors.primary,
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
    shadowColor: "#4F46E5",
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },

  card: {
    backgroundColor: colors.white,
    padding: 20,
    borderRadius: 16,
    marginTop: 10,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
  },

  link: {
    color: colors.primary,
    textAlign: "center",
    marginTop: 18,
    fontSize: 14,
    fontWeight: "500",
  },

  mButton: {
    position: "absolute",
    bottom: 30,
    right: 20,
    width: 140,
    height: 45,
    borderRadius: 12,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    elevation: 6,
  },

  mText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
import { StyleSheet } from "react-native";
import { light } from "../../theme/colors";

export const createStyles = (c: typeof light) =>
  StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: c.borde,
    },

    texto: {
      fontSize: 30,
      fontWeight: "bold",
      textAlign: "center",
      color: c.marcaProfunda,
    },
  });

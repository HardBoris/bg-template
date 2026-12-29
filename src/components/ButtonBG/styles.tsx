import { StyleSheet } from "react-native";
import { light } from "../../theme/colors";

export const createStyles = (c: typeof light) =>
  StyleSheet.create({
    bgButton: {
      width: "100%",
      height: "100%",
      padding: 5,
      borderRadius: 5,
      backgroundColor: c.accion,
      justifyContent: "center",
    },
    buttonCaption: {
      fontSize: 20,
      textAlign: "center",
      fontWeight: "bold",
      color: c.sobreAccion,
    },
    pressContainer: { backgroundColor: c.fondo, borderWidth: 1 },
    pressCaption: { color: c.marcaProfunda },
    yes: { backgroundColor: c.exito },
    not: { backgroundColor: c.error },
    warning: { backgroundColor: c.alerta },
  });

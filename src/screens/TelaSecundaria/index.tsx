import { View, Text } from "react-native";
import { createStyles } from "./styles";
import { useTheme } from "../../theme/useTheme";

export function SecodaryScreen() {
  const c = useTheme();
  const styles = createStyles(c);
  return (
    <View style={styles.container}>
      <Text style={styles.texto}>Tela Secundaria</Text>
    </View>
  );
}

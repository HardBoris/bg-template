import React from "react";
import { Text, View } from "react-native";
import { createStyles } from "./styles";
import { ImageBG } from "../../components/ImageBG";
import bgLogo from "../../../assets/bg-flag.jpg";
import { LinkerBG } from "../../components/LinkerBG";
import { useTheme } from "../../theme/useTheme";

export function Home() {
  const c = useTheme();
  const styles = createStyles(c);
  return (
    <View style={styles.container}>
      <Text style={styles.texto}>Home</Text>
    </View>
  );
}

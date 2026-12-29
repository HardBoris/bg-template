import React from "react";
import { Pressable, PressableProps, Text } from "react-native";
import { createStyles } from "./styles";
import { useTheme } from "../../theme/useTheme";

type ButtonBGProps = PressableProps & {
  caption: string;
};

export function ButtonBG({ caption, onPress }: ButtonBGProps) {
  const c = useTheme();
  const styles = createStyles(c);
  return (
    <Pressable
      style={({ pressed }) => [
        styles.bgButton,
        pressed && styles.pressContainer,
      ]}
      accessibilityRole="button"
      onPress={onPress}
    >
      {({ pressed }) => (
        <Text style={[styles.buttonCaption, pressed && styles.pressCaption]}>
          {caption}
        </Text>
      )}
    </Pressable>
  );
}

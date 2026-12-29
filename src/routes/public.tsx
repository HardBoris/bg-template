import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Home } from "../screens/Home";
import { SecodaryScreen } from "../screens/TelaSecundaria";
import { FontAwesome } from "@expo/vector-icons";
import { useTheme } from "../theme/useTheme";

const { Navigator, Screen } = createBottomTabNavigator();

export const PublicRoutes = () => {
  const c = useTheme();
  return (
    <Navigator
      screenOptions={{
        tabBarLabelStyle: { fontSize: 12 },
        tabBarItemStyle: {
          borderRadius: 5,
          overflow: "hidden",
          marginHorizontal: 5,
        },
        tabBarStyle: { backgroundColor: c.superficie, borderTopColor: c.borde },
        tabBarActiveBackgroundColor: c.accion,
        tabBarActiveTintColor: c.sobreAccion,
        tabBarInactiveBackgroundColor: c.superficie,
        tabBarInactiveTintColor: c.marcaProfunda,
        headerStyle: { backgroundColor: c.superficie },
        headerTintColor: c.marcaProfunda,
      }}
    >
      <Screen
        name="home"
        component={Home}
        options={{
          tabBarIcon: ({ color }) => (
            <FontAwesome name="home" size={30} color={color} />
          ),
        }}
      />
      <Screen
        name="secondary"
        component={SecodaryScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <FontAwesome name="trophy" size={30} color={color} />
          ),
        }}
      />
    </Navigator>
  );
};

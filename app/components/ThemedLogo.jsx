import { Image, useColorScheme } from "react-native";

import DarkLogo from "../../assets/imgs/logo_dark.png";
import LightLogo from "../../assets/imgs/logo_light.png";

const ThemedLogo = (props) => {
  const colorScheme = useColorScheme();
  const logo = colorScheme === "dark" ? DarkLogo : LightLogo;

  return <Image source={logo} resizeMode="contain" {...props} />;
};

export default ThemedLogo;
import { Link } from "expo-router";
import { Text, View } from "react-native";

const SignUp = () => {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Text className="text-xl font-bold text-foreground">Sign In</Text>
      <Link href="/(auth)/sign-in" className="mt-4 text-primary">
        Sign In
      </Link>
      <Link href="/(tabs)" className="mt-4 text-primary">
        Back to Home
      </Link>
    </View>
  );
};

export default SignUp;

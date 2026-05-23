import { Link, router } from "expo-router";
import { Alert, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, LoginFormData } from "@/validation/auth.schema";
import { useAuthStore } from "@/store/auth.store";

export default function LoginScreen() {
  const login = useAuthStore((state) => state.login);
  const isLoading = useAuthStore((state) => state.isLoading);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      await login(data);
      router.replace("/course");
    } catch (error) {
      Alert.alert(
        "Login failed",
        error instanceof Error ? error.message : "Please try again"
      );
    }
  };

  return (
    <View className="flex-1 justify-center bg-white px-6">
      <Text className="mb-2 text-3xl font-bold text-gray-900">
        Welcome Back
      </Text>

      <Text className="mb-8 text-gray-500">
        Login to continue learning
      </Text>

      <Text className="mb-1 text-gray-700">Email</Text>
      <Controller
        control={control}
        name="email"
        render={({ field: { value, onChange } }) => (
          <TextInput
            value={value}
            onChangeText={onChange}
            placeholder="Enter email"
            autoCapitalize="none"
            keyboardType="email-address"
            className="mb-2 rounded-xl border border-gray-300 px-4 py-3"
          />
        )}
      />
      {errors.email && (
        <Text className="mb-3 text-red-500">{errors.email.message}</Text>
      )}

      <Text className="mb-1 text-gray-700">Password</Text>
      <Controller
        control={control}
        name="password"
        render={({ field: { value, onChange } }) => (
          <TextInput
            value={value}
            onChangeText={onChange}
            placeholder="Enter password"
            secureTextEntry
            className="mb-2 rounded-xl border border-gray-300 px-4 py-3"
          />
        )}
      />
      {errors.password && (
        <Text className="mb-3 text-red-500">{errors.password.message}</Text>
      )}

      <TouchableOpacity
        disabled={isLoading}
        onPress={handleSubmit(onSubmit)}
        className="mt-4 rounded-xl bg-black py-4"
      >
        <Text className="text-center font-semibold text-white">
          {isLoading ? "Logging in..." : "Login"}
        </Text>
      </TouchableOpacity>

      <Text className="mt-6 text-center">
  Don't have an account?
</Text>

<TouchableOpacity
  onPress={() => router.push("/register")}
>
  <Text className="text-blue-500">
    Register
  </Text>
</TouchableOpacity>
    </View>
  );
}
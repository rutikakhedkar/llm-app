import { Link, router } from "expo-router";
import { Alert, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, RegisterFormData } from "@/validation/auth.schema";
import { useAuthStore } from "@/store/auth.store";

export default function RegisterScreen() {
  const register = useAuthStore((state) => state.register);
  const isLoading = useAuthStore((state) => state.isLoading);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      username: "",
      email: "",
      password: "",
    },
  });

 const onSubmit = async (data: RegisterFormData) => {
  try {
    const message = await register(data);

    Alert.alert("Registration successful", message, [
      {
        text: "Login",
        onPress: () => router.replace("/login"),
      },
    ]);
  } catch (error) {
    Alert.alert(
      "Register failed",
      error instanceof Error ? error.message : "Please try again"
    );
  }
};

  return (
    <View className="flex-1 justify-center bg-white px-6">
      <Text className="mb-2 text-3xl font-bold text-gray-900">
        Create Account
      </Text>

      <Text className="mb-8 text-gray-500">
        Start your learning journey
      </Text>

      <Text className="mb-1 text-gray-700">Username</Text>
      <Controller
        control={control}
        name="username"
        render={({ field: { value, onChange } }) => (
          <TextInput
            value={value}
            onChangeText={onChange}
            placeholder="Enter username"
            className="mb-2 rounded-xl border border-gray-300 px-4 py-3"
          />
        )}
      />
      {errors.username && (
        <Text className="mb-3 text-red-500">{errors.username.message}</Text>
      )}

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
          {isLoading ? "Creating..." : "Register"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
  onPress={() => router.push("/login")}
>
          <Text className="mt-6 text-center">
  Already have an account?
</Text>
  <Text className="text-blue-500 text-center">
    Login
  </Text>
</TouchableOpacity>
    </View>
  );
}
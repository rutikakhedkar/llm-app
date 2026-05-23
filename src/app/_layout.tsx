import { Stack } from "expo-router";
import { useEffect } from "react";
import { useAuthStore } from "@/store/auth.store";
import "../../global.css";

export default function RootLayout() {
  const restoreSession = useAuthStore((state) => state.restoreSession);

  useEffect(() => {
    restoreSession();
  }, []);

  return <Stack screenOptions={{ headerShown: false }} />;
}
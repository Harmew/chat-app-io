import React from "react";

// React Native
import { Alert, Pressable, StyleSheet, TextInput, View } from "react-native";

// Expo Vector Icons
import { MaterialIcons } from "@expo/vector-icons";

// Layout
import { BackButton } from "@/components/layout/back-button";
import { ScreenWrapper } from "@/components/layout/screen-wrapper";

// React Native Keyboard Controller
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";

// Lottie React Native
import LottieView from "lottie-react-native";

// UI
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Typography } from "@/components/ui/typography";

// Expo Router
import { useRouter } from "expo-router";

// Constants
import { colors, radius, spacingX, spacingY } from "@/constants/theme";

// React Native Safe Area Context
import { useSafeAreaInsets } from "react-native-safe-area-context";

// Libs
import { Haptics } from "@/lib";

// Utils
import { scale } from "@/utils/styling";

export default function SignUpScreen() {
  const { bottom: marginBottom } = useSafeAreaInsets();
  const router = useRouter();

  const [signUpForm, setSignUpForm] = React.useState({
    name: "",
    email: "",
    password: "",
  });

  const nameRef = React.useRef<TextInput>(null);
  const emailRef = React.useRef<TextInput>(null);
  const passwordRef = React.useRef<TextInput>(null);

  const [isLoading, setIsLoading] = React.useState<boolean>(false);

  async function handleSignIn() {
    Haptics.hapticButtonPress();
    if (!signUpForm.name || !signUpForm.email || !signUpForm.password) {
      Alert.alert("Criar Conta", "Por favor, preencha todos os campos", [{ text: "OK" }], {
        cancelable: true,
        userInterfaceStyle: "light",
      });
      return;
    }

    setIsLoading(true);

    //   const response = await signUp(signUpForm.email, signUpForm.password, signUpForm.name);
    // if (!response.success) {
    //   Alert.alert("Falha ao Criar Conta", response.msg, [{ text: "OK" }], {
    //     cancelable: true,
    //     userInterfaceStyle: "dark",
    //   });
    // }

    setIsLoading(false);
  }

  async function handleSignUpPress() {
    Haptics.hapticButtonPress();
    router.replace("/(auth)/sign-in");
  }

  return (
    <ScreenWrapper showPattern>
      {/* Container */}
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <BackButton />
          <Typography fontSize={16} color="white">
            precisa de ajuda?
          </Typography>
        </View>

        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <LottieView style={styles.animation} source={require("@/assets/lotties/paper-airplane.json")} />
        </View>

        {/* Content */}
        <View style={[styles.content, { paddingBottom: marginBottom }]}>
          <KeyboardAwareScrollView
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.form}
            showsVerticalScrollIndicator={false}
          >
            <Typography fontSize={24} fontWeight={"600"}>
              Vamos Começar
            </Typography>
            <Typography color="neutral600">Crie sua conta para continuar</Typography>

            <Input
              inputRef={nameRef}
              onChangeText={(text) => setSignUpForm({ ...signUpForm, name: text })}
              placeholder="Digite seu nome"
              icon={<MaterialIcons name="person" size={20} color={colors.neutral500} />}
              onSubmitEditing={() => emailRef.current?.focus()}
            />
            <Input
              inputRef={emailRef}
              autoCapitalize="none"
              keyboardType="email-address"
              onChangeText={(text) => setSignUpForm({ ...signUpForm, email: text })}
              placeholder="Digite seu email"
              icon={<MaterialIcons name="email" size={20} color={colors.neutral500} />}
              onSubmitEditing={() => passwordRef.current?.focus()}
            />
            <Input
              inputRef={passwordRef}
              autoCapitalize="none"
              onChangeText={(text) => setSignUpForm({ ...signUpForm, password: text })}
              placeholder="Digite sua senha"
              secureTextEntry
              icon={<MaterialIcons name="lock" size={20} color={colors.neutral500} />}
              onSubmitEditing={handleSignIn}
            />

            <Button loading={isLoading} onPress={handleSignIn}>
              <Typography fontSize={18} fontWeight={"600"}>
                Criar Conta
              </Typography>
            </Button>

            <View style={styles.footer}>
              <Typography fontSize={16} color="neutral600">
                Já tem uma conta?
              </Typography>
              <Pressable onPress={handleSignUpPress}>
                <Typography fontSize={16} color="primary" fontWeight={"bold"}>
                  Entrar
                </Typography>
              </Pressable>
            </View>
          </KeyboardAwareScrollView>
        </View>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
    gap: spacingY._16,
  },
  header: {
    paddingHorizontal: spacingX._20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  animation: {
    flex: 1,
    alignSelf: "center",
    maxHeight: scale(150),
    aspectRatio: 1,
  },
  content: {
    backgroundColor: colors.white,
    borderTopLeftRadius: radius._30,
    borderTopRightRadius: radius._30,
    borderCurve: "continuous",
    padding: spacingY._20,
  },
  form: {
    gap: spacingY._16,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: spacingY._6,
  },
});

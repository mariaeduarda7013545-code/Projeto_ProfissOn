import { StyleSheet, Text, Image } from "react-native";

export default function Footer() {
  return (
    <>
      <Image
        source={require("@/assets/images/ball.png")}
        style={estilo.imagem}
        resizeMode="contain"
      />

      <Text style={estilo.texto}>
        ProfissON - Projeto Integrador®
      </Text>
    </>
  );
}

const estilo = StyleSheet.create({
  imagem: {
    width: 50,
    height: 50,
    alignSelf: "center",
    marginTop: 50,
  },
  texto: {
    fontSize: 12,
    color: "black",
    textAlign: "center",
    marginTop: 12,
    marginBottom: 16,
  },
});
import { StyleSheet, Text, Image, View } from "react-native";

export default function Footer() {
  return (
    <View style={estilo.footer}>
      <Image
        source={require("@/assets/images/logoFooter.png")}
        style={estilo.imagem}
        resizeMode="contain"
      />

      <Text style={estilo.texto}>
        ProfissON - Projeto Integrador®
      </Text>
    </View>
  );
}

const estilo = StyleSheet.create({
  footer: {
    alignItems: "center",
  },
  
  imagem: {
    width: 70,
    height: 70,
  },
  texto: {
    fontSize: 12,
    color: "white",
    textAlign: "center",
    marginTop: -10,
    marginBottom: 16,
  },
});
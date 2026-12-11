import { StyleSheet, Text, View, Image } from "react-native";

export default function Header() {
  return (
    <View style={estilo.container}>
      <Image
        source={require("@/assets/images/profissOn.png")}

        style={estilo.imagem}
        resizeMode="contain"
      />

      <Text style={estilo.titulo}>ProfissON</Text>

      <Text style={estilo.subtitulo}>Projeto integrador</Text>
    </View>
  );
}

const estilo = StyleSheet.create({
  container: {
    backgroundColor: "#000000",
    padding: 24,
    borderRadius: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#8d8e8f",
  },
  imagem: {
    width: 120,
    height: 120,
    marginBottom: 10,
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "white",
  },
  subtitulo: {
    fontSize: 14,
    color: "#888887",
    marginTop: 8,
    textAlign: "center",
  },
});

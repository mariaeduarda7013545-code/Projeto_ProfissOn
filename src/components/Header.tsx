import { Image, StyleSheet, Text, View, ImageBackground } from "react-native";

export default function Header() {
  return (
    <View style={estilo.container}>
      {/* Imagem de fundo */}
      <Image
        source={require("@/assets/images/logoHeader.png")}
        style={estilo.imagemFundo}
        resizeMode="stretch"
      />

      {/* Conteúdo por cima da imagem */}
      {/* <Text style={estilo.titulo}>ProfissON</Text>

      <Text style={estilo.subtitulo}>Projeto integrador</Text> */}
    </View>
  );
}

const estilo = StyleSheet.create({
  container: {
  width: 250,
  height: 250,
  alignSelf: "center",

  padding: 24,
  borderRadius: 150,
  alignItems: "center",
  borderWidth: 3,
  borderColor: "black",
  overflow: "hidden",
  position: "relative",
  marginBottom: 15,
},

imagemFundo: {
  position: "absolute",
  width: "100%",
  height: "100%",
  top: 0,
  left: 0,

  borderRadius: 48, // Acompanha o arredondamento interno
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

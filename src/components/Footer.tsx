import { StyleSheet, Text } from "react-native";

export default function Footer() {
  return (
    <>
      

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
    color: "white",
    textAlign: "center",
    marginTop: 12,
    marginBottom: 16,
  },
});
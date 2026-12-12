//Importação TouchableOpacity para usar botão-----------------------
import { StyleSheet, Text, ScrollView, TouchableOpacity } from "react-native";

//Importação LINK para usar botão-----------------------------------
import { Link } from "expo-router";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function HomeScreen() {
  return (
    <ScrollView style={estilo.container}>
      {/* HEADER--------------------------------------------------------- */}
      <Header />

      <Text style={estilo.titulo}>Página inicial</Text>

      {/* Botão para ir para login--------------------------------------- */}
      <Link href="/loginUser" asChild>
        <TouchableOpacity style={estilo.botao}>
          <Text style={estilo.textoBotao}>Entrar</Text>
        </TouchableOpacity>
      </Link>

      {/* Botão para ir para cadastro--------------------------------------- */}
      <Link href="/cadastro" asChild>
        <TouchableOpacity style={estilo.botao}>
          <Text style={estilo.textoBotao}>Cadastrar</Text>
        </TouchableOpacity>
      </Link>

      {/* Botão para ir para cadastro--------------------------------------- */}
      <Link href="/loginAdmin">
        <TouchableOpacity style={estilo.botao}>
          <Text style={estilo.textoBotao}>Login ADM</Text>
        </TouchableOpacity>
      </Link>

      {/* FOOTER--------------------------------------------------------- */}
      <Footer />
    </ScrollView>
  );
}

const estilo = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    padding: 20,
  },
  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    color: "black",
    marginTop: 28,
  },

  //style de botão-----------------
  botao: {
    backgroundColor: "black",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
    marginBottom: 20,
    borderWidth: 5,
    borderColor: "#53d8cd",
  },
  textoBotao: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});

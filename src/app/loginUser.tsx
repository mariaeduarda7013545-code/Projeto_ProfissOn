//Importação TouchableOpacity para usar botão-----------------------
//Importação TextInput para usar INPUT-----------------------
import {
  StyleSheet,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from "react-native";

//Importação LINK para usar botão-----------------------------------
import { Link } from "expo-router";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function HomeScreen() {
  return (
    <ScrollView style={estilo.container}>
      {/* HEADER--------------------------------------------------------- */}
      <Header />
      <Text style={estilo.titulo}>Login</Text>

      {/*Espaço para INPUT LOGIN----------------------------------------------- */}
      <TextInput
        style={estilo.input}
        placeholder="Digite seu usuário"
        placeholderTextColor="#888"
      />

      {/*Espaço para INPUT SENHA----------------------------------------------- */}
      <TextInput
        style={estilo.input}
        placeholder="Digite sua senha"
        placeholderTextColor="#888"
        //opção para a senha não ficar visivel--------------------
        secureTextEntry={true}
      />

      {/* Botão para ir para voltar ao index----------------------------- */}
      <Link href="/" asChild>
        <TouchableOpacity style={estilo.botao}>
          <Text style={estilo.textoBotao}>voltar</Text>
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
    marginBottom: 20,
    alignSelf: "center",
  },

  //style de INPUT-----------------
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: "#888",
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: "#ffffff",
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

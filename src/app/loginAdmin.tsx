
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

import { LinearGradient } from "expo-linear-gradient";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function HomeScreen() {
  return (
    <LinearGradient
      colors={["#2991c2", "#0058f9", "#101b20", "#000000"]}
      locations={[0, 0.35, 0.75, 1]}
      style={estilo.container}
    >
      <ScrollView contentContainerStyle={estilo.conteudo}>
        {/* HEADER--------------------------------------------------------- */}
        <Header />
        <Text style={estilo.titulo}>Admin</Text>

        {/*Espaço para INPUT LOGIN----------------------------------------------- */}
        <TextInput
          style={estilo.input}
          placeholder="Digite seu usuário"
          placeholderTextColor="#aaaaaa"
        />

        {/*Espaço para INPUT SENHA----------------------------------------------- */}
        <TextInput
          style={estilo.input}
          placeholder="Digite sua senha"
          placeholderTextColor="#aaaaaa"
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
    </LinearGradient>
  );
}

const estilo = StyleSheet.create({
  container: {
    flex: 1,
  },

  conteudo: {
    padding: 20,
    flexGrow: 1,
  },

  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    color: "white",
    marginTop: 28,
    marginBottom: 20,
    alignSelf: "center",
  },

  //style de INPUT-----------------
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: "#2991c2",
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: "rgba(0, 0, 0, 0.55)",
    color: "white",
  },

  //style de botão-----------------
  botao: {
    backgroundColor: "rgba(0, 0, 0, 0.65)",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 20,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: "#fdb813",
  },

  textoBotao: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});

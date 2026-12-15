
import {
  StyleSheet,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
} from "react-native";

// Importação LINK para navegação
import { Link } from "expo-router";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function HomeScreen() {
  return (
    <ScrollView style={estilo.container}>
      {/* HEADER */}
      <Header />

      <Text style={estilo.titulo}>Cadastre-se aqui</Text>

      {/* INPUT NOME */}
      <TextInput
        style={estilo.input}
        placeholder="Digite seu nome completo"
        placeholderTextColor="#888"
      />

      {/* INPUT USUÁRIO */}
      <TextInput
        style={estilo.input}
        placeholder="Crie um nome de usuário"
        placeholderTextColor="#888"
        autoCapitalize="none"
      />

      {/* INPUT EMAIL */}
      <TextInput
        style={estilo.input}
        placeholder="Digite seu e-mail"
        placeholderTextColor="#888"
        keyboardType="email-address"
        autoCapitalize="none"
      />

      {/* INPUT SENHA */}
      <TextInput
        style={estilo.input}
        placeholder="Crie uma senha"
        placeholderTextColor="#888"
        secureTextEntry={true}
      />

      {/* INPUT CONFIRMAR SENHA */}
      <TextInput
        style={estilo.input}
        placeholder="Confirme sua senha"
        placeholderTextColor="#888"
        secureTextEntry={true}
      />

      {/* BOTÃO VOLTAR */}
      <Link href="/" asChild>
        <TouchableOpacity style={estilo.botao}>
          <Text style={estilo.textoBotao}>Voltar</Text>
        </TouchableOpacity>
      </Link>

      {/* FOOTER */}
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

  // STYLE DOS INPUTS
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

  // STYLE DO BOTÃO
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

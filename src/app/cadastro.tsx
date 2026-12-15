
import {
  StyleSheet,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
} from "react-native";

// Importação LINK para navegação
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
        {/* HEADER */}
        <Header />

        <Text style={estilo.titulo}>Cadastre-se aqui</Text>

        {/* INPUT NOME */}
        <TextInput
          style={estilo.input}
          placeholder="Digite seu nome completo"
          placeholderTextColor="#aaaaaa"
        />

        {/* INPUT USUÁRIO */}
        <TextInput
          style={estilo.input}
          placeholder="Crie um nome de usuário"
          placeholderTextColor="#aaaaaa"
          autoCapitalize="none"
        />

        {/* INPUT EMAIL */}
        <TextInput
          style={estilo.input}
          placeholder="Digite seu e-mail"
          placeholderTextColor="#aaaaaa"
          keyboardType="email-address"
          autoCapitalize="none"
        />

        {/* INPUT SENHA */}
        <TextInput
          style={estilo.input}
          placeholder="Crie uma senha"
          placeholderTextColor="#aaaaaa"
          secureTextEntry={true}
        />

        {/* INPUT CONFIRMAR SENHA */}
        <TextInput
          style={estilo.input}
          placeholder="Confirme sua senha"
          placeholderTextColor="#aaaaaa"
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

  // STYLE DOS INPUTS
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

  // STYLE DO BOTÃO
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

import { LinearGradient } from "expo-linear-gradient";
import { Link } from "expo-router";
import {
  ScrollView,
  StyleSheet,
  Pressable,
  Text,
  TouchableOpacity,
} from "react-native";

import Footer from "@/components/Footer";
import Header from "@/components/Header";

// 1. Ajuste o componente para exibir a prop {titulo}
export function BotaoSimples({ onPress, titulo }: { onPress?: () => void; titulo: string }) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        backgroundColor: "#2563eb",
        padding: 15,
        borderRadius: 12,
        alignItems: "center",
        marginTop: 20,
      }}
    >
      <Text style={{ color: "white", fontWeight: "bold", fontSize: 16 }}>
        boooooota
      </Text>
    </Pressable>
  );
}

export default function HomeScreen() {
  return (
    <LinearGradient
      colors={["#53d8cd", "#286c70", "#101b20", "#000000"]}
      locations={[0, 0.35, 0.75, 1]}
      style={estilo.container}
    >
      <ScrollView contentContainerStyle={estilo.conteudo}>
        {/* HEADER */}
        <Header />

        {/* BOTÃO LOGIN */}
        <Link href="/loginUser" asChild>
          <TouchableOpacity style={estilo.botao}>
            <Text style={estilo.textoBotao}>Entrar</Text>
          </TouchableOpacity>
        </Link>

        {/* BOTÃO CADASTRO */}
        <Link href="/cadastro" asChild>
          <TouchableOpacity style={estilo.botao}>
            <Text style={estilo.textoBotao}>Cadastrar</Text>
          </TouchableOpacity>
        </Link>

        {/* BOTÃO ADMIN */}
        <Link href="/loginAdmin" asChild>
          <TouchableOpacity style={estilo.botao}>
            <Text style={estilo.textoBotao}>Login ADM</Text>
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
  },

  botao: {
    backgroundColor: "rgba(0, 0, 0, 0.65)",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 20,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: "#53d8cd",
  },

  textoBotao: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});

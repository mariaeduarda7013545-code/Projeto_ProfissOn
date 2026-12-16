import {
  StyleSheet,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from "react-native";

import { useState } from "react";

import { LinearGradient } from "expo-linear-gradient";
import { Link } from "expo-router";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function HomeScreen() {
  //-----------------------------------------------------------------------------------------------
  // Variáveis para validação e futuro acesso ao banco de dados

  // Armazena o nome de usuário digitado
  const [nomeUsuario, setNomeUsuario] = useState("");

  // Armazena a senha digitada
  const [senha, setSenha] = useState("");
  //-----------------------------------------------------------------------------------------------
  // Função responsável por verificar se existem campos vazios
  function validarCampos() {
    // Verifica se o usuário ou a senha estão vazios
    // ou se contêm apenas espaços em branco
    if (nomeUsuario.trim() === "" || senha.trim() === "") {
      // Retorna falso caso algum campo esteja vazio
      return false;
    }

    // Retorna verdadeiro caso todos estejam preenchidos
    return true;
  }
  //-----------------------------------------------------------------------------------------------
  // Função executada ao pressionar o botão Confirmar
  function confirmarLogin() {
    // Chama a função que verifica se existem campos vazios
    if (validarCampos() === false) {
      alert("Por favor, preencha todos os campos!");
      return;
    }

    // Mensagem temporária para testar as validações
    //*lembrar* Futuramente será implementada a verificação do usuário e senha no banco de dados
    alert("Campos preenchidos com sucesso!");
  }
  //-----------------------------------------------------------------------------------------------
  //Return do function HomeScreen
  return (
    <LinearGradient
      colors={["#2991c2", "#0058f9", "#101b20", "#000000"]}
      locations={[0, 0.35, 0.75, 1]}
      style={estilo.container}
    >
      <ScrollView contentContainerStyle={estilo.conteudo}>
        {/* HEADER */}
        <Header />

        <Text style={estilo.titulo}>Login</Text>

        {/* INPUT LOGIN */}
        <TextInput
          style={estilo.input}
          placeholder="Digite seu usuário"
          placeholderTextColor="#aaaaaa"
          // Exibe e atualiza o nome de usuário digitado
          value={nomeUsuario}
          onChangeText={setNomeUsuario}
        />

        {/* INPUT SENHA */}
        <TextInput
          style={estilo.input}
          placeholder="Digite sua senha"
          placeholderTextColor="#aaaaaa"
          //Mantem senha escondida
          secureTextEntry={true}
          // Exibe e atualiza a senha digitada
          value={senha}
          onChangeText={setSenha}
        />

        {/* BOTÕES-------------------------------------------------------------------- */}
        {/* BOTÃO CONFIRMAR */}
        <TouchableOpacity style={estilo.botao} onPress={confirmarLogin}>
          <Text style={estilo.textoBotao}>Confirmar</Text>
        </TouchableOpacity>

        {/* BOTÃO ESQUECI MINHA SENHA */}
        <TouchableOpacity style={estilo.botaoEsqueciSenha}>
          <Text style={estilo.textoEsqueciSenha}>
            Esqueci minha senha
          </Text>
        </TouchableOpacity>

        {/* BOTÃO VOLTAR */}
        <Link href="/" asChild>
          <TouchableOpacity
            style={StyleSheet.flatten([estilo.botao,{ alignSelf: "flex-start" },])}>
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

  // INPUT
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

  // BOTÃO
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

  // BOTÃO ESQUECI MINHA SENHA
  botaoEsqueciSenha: {
    alignSelf: "center",
    padding: 5,
  },

  // TEXTO DO BOTÃO ESQUECI MINHA SENHA
  textoEsqueciSenha: {
    color: "#fdb813",
    fontSize: 13,
    textDecorationLine: "underline",
  },
});

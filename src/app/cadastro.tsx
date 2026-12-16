// Importação do useState para controlar o estado do CheckBox
import { useState } from "react";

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
  // Controla se o usuário aceitou os Termos de Uso com CheckBox
  // Variáveis para a validação, o botão Confirmar, botão Limpar e o CRUD.------------------------
  // false = campos bloqueados, true = campos liberados
  const [termosAceitos, setTermosAceitos] = useState(false);

  // Armazena o nome(NOME PESSOAL) digitado pelo usuário
  const [nome, setNome] = useState("");

  // Armazena o e-mail digitado pelo usuário
  const [email, setEmail] = useState("");

  // Armazena o nome de usuário(USER NAME) digitado pelo usuário
  const [nomeUsuario, setNomeUsuario] = useState("");

  // Armazena a senha digitada pelo usuário
  const [senha, setSenha] = useState("");
  //-----------------------------------------------------------------------------------------------
  // Função responsável por verificar se existem campos vazios
  function validarCampos() {
    // Verifica se algum campo está vazio ou contém apenas espaços
    if (
      nome.trim() === "" ||
      email.trim() === "" ||
      nomeUsuario.trim() === "" ||
      senha.trim() === ""
    ) {
      // Retorna falso caso algum campo esteja vazio
      return false;
    }
    // Retorna verdadeiro caso todos estejam preenchidos
    return true;
  }
  //-----------------------------------------------------------------------------------------------
  // Função executada ao pressionar o botão Confirmar
  function confirmarCadastro() {
    // Verifica se o usuário aceitou os Termos de Uso
    if (termosAceitos === false) {
      alert("Você precisa aceitar os Termos de Uso!");
      return;
    }

    // Chama a função que verifica se existem campos vazios
    if (validarCampos() === false) {
      alert("Por favor, preencha todos os campos!");
      return;
    }

    // Mensagem temporária para testar as validações
    //*lembrar* Futuramente será implementado o cadastro no banco de dados
    alert("Campos preenchidos com sucesso!");
  }
  //-----------------------------------------------------------------------------------------------
  // Função para limpar os campos de cadastro
  function limparCampos() {
    // Limpa o campo de nome pessoal
    setNome("");

    // Limpa o campo de e-mail
    setEmail("");

    // Limpa o campo de nome de usuário
    setNomeUsuario("");

    // Limpa o campo de senha
    setSenha("");

    // Desmarca o CheckBox e bloqueia novamente os campos
    setTermosAceitos(false);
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

        {/* CHECKBOX---------------------------------------------------------------------------------------------------------------- */}

        {/* MENSAGEM SOBRE TERMOS E PRIVACIDADE */}
        <Text style={estilo.mensagemTermos}>Termos de Uso e Privacidade</Text>

        <Text style={estilo.mensagemTermos}>
          O ProfissON é uma plataforma de orientação profissional com finalidade
          educacional. Seus dados de cadastro serão utilizados para criar e
          acessar sua conta. Suas respostas aos testes serão utilizadas para
          identificar interesses, sugerir profissões e acompanhar seu progresso.
          As recomendações são informativas e não substituem orientação
          profissional especializada. Você poderá solicitar acesso, correção ou
          exclusão dos seus dados, conforme a LGPD.
        </Text>

        {/* CHECKBOX DE ACEITAÇÃO DOS TERMOS DE USO */}
        <TouchableOpacity
          style={estilo.areaCheckBox}
          // Inverte o valor atual do CheckBox ao ser pressionado
          onPress={() => setTermosAceitos(!termosAceitos)}
          // Identifica o componente como CheckBox para usar
          accessibilityRole="checkbox"
          accessibilityState={{ checked: termosAceitos }}
        >
          {/* Quadrado do CheckBox */}
          <Text style={estilo.checkBox}>
            {/* Exibe o símbolo de confirmação somente quando for marcado joinha*/}
            {termosAceitos ? "👍" : ""}
          </Text>

          {/* Texto que fica ao lado do CheckBox */}
          <Text style={estilo.textoCheckBox}>
            Li e aceito os Termos de Uso e estou ciente do uso dos meus dados.
          </Text>
        </TouchableOpacity>
        {/* ---------------------------------------------------------------------------------------------------------------- */}

        <Text style={estilo.titulo}>Cadastre-se aqui</Text>

        {/* INPUT NOME */}
        <TextInput
          style={[estilo.input, !termosAceitos && estilo.inputBloqueado]}
          placeholder="Digite seu nome"
          placeholderTextColor="#aaaaaa"
          // Libera a digitação somente após aceitar os termos
          editable={termosAceitos}
          // Exibe o valor armazenado na variável nome
          value={nome}
          // Permite apenas letras, letras acentuadas e espaços
          // Remove números, símbolos e pontuações
          onChangeText={(texto) =>
            setNome(texto.replace(/[^a-zA-ZÀ-ÖØ-öø-ÿ ]/g, ""))
          }
        />

        {/* INPUT EMAIL */}
        <TextInput
          style={[estilo.input, !termosAceitos && estilo.inputBloqueado]}
          placeholder="Digite seu e-mail"
          placeholderTextColor="#aaaaaa"
          keyboardType="email-address"
          autoCapitalize="none"
          // Libera a digitação somente após aceitar os termos
          editable={termosAceitos}
          // Exibe e atualiza o e-mail digitado
          value={email}
          onChangeText={setEmail}
        />

        {/* INPUT USUÁRIO */}
        <TextInput
          style={[estilo.input, !termosAceitos && estilo.inputBloqueado]}
          placeholder="Crie seu nome de usuário"
          placeholderTextColor="#aaaaaa"
          autoCapitalize="none"
          // Libera a digitação somente após aceitar os termos
          editable={termosAceitos}
          // Exibe e atualiza o nome de usuário digitado
          value={nomeUsuario}
          onChangeText={setNomeUsuario}
        />

        {/* INPUT SENHA */}
        <TextInput
          style={[estilo.input, !termosAceitos && estilo.inputBloqueado]}
          placeholder="Crie uma senha"
          placeholderTextColor="#aaaaaa"
          /*Deixa senha invisivel:
          ----------------------
          secureTextEntry={true}
          ----------------------
          */

          // Libera a digitação somente após aceitar os termos
          editable={termosAceitos}
          // Exibe e atualiza a senha digitada
          value={senha}
          onChangeText={setSenha}
        />

        {/* BOTÕES-------------------------------------------------------------------- */}
        {/* BOTÃO CONFIRMAR */}
        <TouchableOpacity
          style={estilo.botao}
          // Executa a função de confirmação e validação do cadastro
          onPress={confirmarCadastro}
        >
          <Text style={estilo.textoBotao}>Confirmar</Text>
        </TouchableOpacity>

        {/* BOTÃO LIMPAR */}
        <TouchableOpacity
          style={estilo.botao}
          // Executa a função que limpa os campos e desmarca o CheckBox
          onPress={limparCampos}
        >
          <Text style={estilo.textoBotao}>Limpar</Text>
        </TouchableOpacity>

        {/* BOTÃO VOLTAR */}
        <Link href="/" asChild>
          <TouchableOpacity
            style={StyleSheet.flatten([
              estilo.botao,
              { alignSelf: "flex-start" },
            ])}
          >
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

  // STYLE DO TÍTULO DOS TERMOS
  tituloTermos: {
    color: "#fdb813",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 8,
  },

  // STYLE DA MENSAGEM DE TERMOS
  mensagemTermos: {
    color: "#ffffff",
    fontSize: 13,
    textAlign: "left",
    lineHeight: 19,
    marginBottom: 15,
  },

  // Área que mantém o CheckBox e o texto lado a lado
  areaCheckBox: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 25,
    minHeight: 44,
  },

  // Aparência do quadrado do CheckBox
  checkBox: {
    width: 26,
    height: 26,
    borderWidth: 2,
    borderColor: "#fdb813",
    borderRadius: 5,
    backgroundColor: "rgba(0, 0, 0, 0.65)",

    // Aparência do símbolo de confirmação
    color: "#fdb813",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
    lineHeight: 22,

    // Espaçamento entre o quadrado e o texto
    marginRight: 12,
  },

  // Texto de confirmação ao lado do CheckBox
  textoCheckBox: {
    flex: 1,
    color: "white",
    fontSize: 14,
    fontWeight: "bold",
    lineHeight: 20,
  },

  // Aparência dos campos enquanto estiverem bloqueados
  inputBloqueado: {
    opacity: 0.45,
    borderColor: "#888888",
  },
});

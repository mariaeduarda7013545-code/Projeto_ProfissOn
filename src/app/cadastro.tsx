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

// Texto da demonstração. Preencha os dois dados do item 2 antes de publicar.
const secoesTermos = [
  {
    "titulo": "1. Finalidade e condições de uso",
    "texto": "O ProfissON é um projeto acadêmico de orientação profissional. Esta versão permite testar o formulário de cadastro. Ao participar, utilize dados fictícios, não informe dados de terceiros e não reutilize uma senha pessoal. Não tente acessar informações de outros participantes ou interferir no funcionamento da aplicação."
  },
  {
    "titulo": "2. Quem responde pelos dados",
    "texto": "O responsável por decidir como e para que os dados são utilizados é [NOME DO CONTROLADOR]. Para esclarecer dúvidas ou exercer seus direitos, entre em contato pelo canal [E-MAIL DE PRIVACIDADE]."
  },
  {
    "titulo": "3. Dados utilizados nesta demonstração",
    "texto": "O formulário recebe nome, e-mail, nome de usuário e senha. A tela também registra temporariamente se você marcou a caixa de aceite. Essas informações permitem liberar os campos, verificar o preenchimento e mostrar o resultado da validação. A mensagem de sucesso indica apenas que os campos passaram nessa verificação."
  },
  {
    "titulo": "4. Uso das informações e prazo de conservação",
    "texto": "Os valores digitados permanecem na memória da tela enquanto o formulário está ativo. O botão Limpar apaga os valores do formulário e desmarca a caixa de aceite. O botão Confirmar não cria uma conta, não grava esses valores em banco de dados e não os envia a serviços externos."
  },
  {
    "titulo": "5. Recursos previstos e limites das recomendações",
    "texto": "Em uma versão futura, os dados de cadastro poderão ser usados para criar e acessar a conta. As respostas aos questionários poderão ajudar a identificar interesses, sugerir profissões e acompanhar metas. As sugestões terão caráter informativo. Você continuará livre para escolher sua trajetória. Os resultados não constituirão diagnóstico psicológico nem substituirão orientação profissional especializada."
  },
  {
    "titulo": "6. Bases legais e mudanças de finalidade",
    "texto": "O tratamento de dados pessoais deve observar a Lei nº 13.709/2018 (LGPD). Antes de habilitar o cadastro real, o responsável deverá informar a base legal de cada finalidade. Quando necessário à prestação de um serviço solicitado, o tratamento poderá se fundamentar na execução de contrato ou em procedimentos preliminares a pedido do titular. Se uma finalidade depender de consentimento, ele será solicitado separadamente, de forma específica e com possibilidade de revogação. O aceite destes termos não autoriza usos indiscriminados dos dados."
  },
  {
    "titulo": "7. Compartilhamento e proteção",
    "texto": "Esta tela não encaminha os campos preenchidos a empresas de recrutamento, instituições de ensino ou ferramentas de inteligência artificial. Antes de iniciar qualquer integração que envolva dados pessoais, o responsável deverá informar as finalidades, os destinatários, eventuais transferências internacionais, os prazos de conservação e as medidas de proteção aplicáveis."
  },
  {
    "titulo": "8. Crianças e adolescentes",
    "texto": "O tratamento de dados de crianças e adolescentes deverá priorizar seu melhor interesse. Nesta demonstração, utilize apenas informações fictícias. Antes de permitir o uso de dados reais de menores de idade, o responsável deverá avaliar os riscos, adotar salvaguardas adequadas à idade e apresentar informações de fácil compreensão. Quando o tratamento de dados de crianças se apoiar em consentimento, será necessário o consentimento específico e em destaque de pelo menos um dos pais ou do responsável legal."
  },
  {
    "titulo": "9. Direitos do titular",
    "texto": "Você pode solicitar gratuitamente a confirmação do tratamento, o acesso aos seus dados, a correção de informações e a identificação das entidades com as quais houve compartilhamento. Pode também solicitar a anonimização, o bloqueio ou a eliminação de dados desnecessários, excessivos ou tratados em desacordo com a lei.\n\nNos casos previstos em lei, você pode pedir a portabilidade, opor-se ao tratamento irregular e solicitar a revisão de decisões tomadas exclusivamente por meios automatizados que afetem seus interesses. Se o tratamento depender de consentimento, você pode perguntar sobre as consequências de recusá-lo, revogá-lo e solicitar a eliminação dos dados tratados com essa base, ressalvadas as hipóteses legais de conservação."
  },
  {
    "titulo": "10. Solicitações e atualizações",
    "texto": "Para exercer seus direitos, use o canal indicado no item 2 e descreva seu pedido sem enviar senhas. Poderão ser solicitadas informações estritamente necessárias para confirmar sua identidade. Se o pedido não for atendido de forma satisfatória, você poderá apresentar petição à Autoridade Nacional de Proteção de Dados (ANPD). Este aviso deverá ser atualizado antes de mudanças relevantes no uso das informações."
  }
];

export default function HomeScreen() {
  // Controla se o usuário aceitou os Termos de Uso com CheckBox
  // Variáveis para a validação, o botão Confirmar, botão Limpar e o CRUD.------------------------
  // false = campos bloqueados, true = campos liberados
  const [termosAceitos, setTermosAceitos] = useState(false);

  // Controla a leitura do texto sem mudar o aceite do usuário
  const [mostrarTermos, setMostrarTermos] = useState(false);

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
        <Text style={estilo.tituloTermos} accessibilityRole="header">
          Termos de Uso e Aviso de Privacidade
        </Text>

        {/* O resumo permanece legível mesmo com os termos recolhidos */}
        <Text style={estilo.mensagemTermos}>
          Esta demonstração do ProfissON apenas valida o formulário. Use dados
          fictícios e uma senha de teste. Nenhuma conta será criada.
        </Text>

        {/* Mostra todas as seções ou apenas duas linhas de prévia */}
        {mostrarTermos ? (
          secoesTermos.map((secao) => (
            <Text key={secao.titulo} style={estilo.mensagemTermos}>
              <Text style={estilo.subtituloTermos}>{secao.titulo}</Text>
              {"\n"}
              {secao.texto}
            </Text>
          ))
        ) : (
          <Text
            style={estilo.previaTermos}
            numberOfLines={2}
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
            aria-hidden={true}
          >
            {secoesTermos[0].texto}
          </Text>
        )}

        {/* Alterna a leitura sem marcar ou desmarcar a caixa de aceite */}
        <TouchableOpacity
          style={estilo.botaoLeitura}
          accessibilityRole="button"
          accessibilityState={{ expanded: mostrarTermos }}
          onPress={() => setMostrarTermos(!mostrarTermos)}
        >
          <Text style={estilo.textoLeitura}>
            {mostrarTermos ? "Ler menos" : "Ler mais"}
          </Text>
        </TouchableOpacity>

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
            Aceito os Termos de Uso e estou ciente do Aviso de Privacidade.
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

  // Destaca o título de cada seção do documento
  subtituloTermos: {
    fontWeight: "bold",
    fontSize: 15,
    lineHeight: 23,
  },

  // A sombra suave simula o desfoque das duas linhas de prévia
  previaTermos: {
    fontSize: 13,
    lineHeight: 19,
    color: "rgba(255, 255, 255, 0.12)",
    textShadowColor: "rgba(255, 255, 255, 0.85)",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 4,
  },

  // Área de toque do botão de leitura
  botaoLeitura: {
    alignSelf: "flex-start",
    justifyContent: "center",
    minHeight: 44,
    paddingHorizontal: 14,
    backgroundColor: "rgba(0, 0, 0, 0.65)",
    borderRadius: 12,
    marginVertical: 10,
  },

  // Mantém a cor de destaque dos botões do ProfissON
  textoLeitura: {
    color: "#fdb813",
    fontWeight: "bold",
    fontSize: 15,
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
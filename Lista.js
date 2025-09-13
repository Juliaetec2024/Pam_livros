import React, { useState } from "react";
import { View, Text, FlatList, TouchableOpacity, Modal, ScrollView, Image } from "react-native";
import styles from "./style";

function Lista() {
  const [modalVisible, setModalVisible] = useState(false);
  const [modalTipo, setModalTipo] = useState(""); 
  const [itemSelecionado, setItemSelecionado] = useState(null);

  const livros = [
    {
      id: 1,
      nome: "Dom Casmurro",
      autor: "Machado de Assis",
      editora: "Editora Montecristo",
      preco: 39.9,
      desc:  <div>
      <p>
        Publicado em 1899, <em>Dom Casmurro</em> é uma das obras mais famosas de Machado de Assis... <br /><br />
        Desde jovem, Bentinho é destinado pela mãe a seguir a carreira religiosa, mas se apaixona por sua vizinha e amiga de infância, Capitu. Com a ajuda de um amigo, consegue escapar do seminário e se casar com ela, realizando o grande sonho de sua juventude. <br /><br />
        Ele passa a acreditar que Capitu teria traído sua confiança, envolvendo-se com seu melhor amigo, Escobar. A semelhança física entre Ezequiel e Escobar intensifica essa suspeita, mergulhando Bentinho em um conflito interno entre amor, insegurança e obsessão. <br /><br />
        A genialidade do romance está justamente nessa ambiguidade, que faz o leitor questionar até que ponto podemos confiar na versão de Bentinho. A obra explora temas como ciúmes, memória, dúvida, aparência versus realidade e a fragilidade das relações humanas. <br /><br />
        <em>Dom Casmurro</em> é, portanto, mais do que uma história de amor e traição: é um mergulho profundo na mente de um narrador que pode ser tanto vítima quanto autor de sua própria tragédia.
      </p>
    </div>,
      imagem: require("./imagens/livro1.png"),
    },
    {
      id: 2,
      nome: "O Pequeno Príncipe",
      autor: "Antoine de Saint-Exupéry",
      editora: "Editora Martin Claret",
      preco: 29.9,
      desc: <div>
      <p>
        Publicado em 1943, <em>O Pequeno Príncipe</em> é uma das obras mais lidas e traduzidas do mundo, conhecida por sua simplicidade poética e profundidade filosófica. A narrativa é conduzida por um <strong>aviador</strong> que, após sofrer uma pane em seu avião no deserto do Saara, encontra um garoto misterioso, vindo de outro planeta: o <strong>Pequeno Príncipe</strong>. <br /><br />
        Durante os dias em que convivem, o menino compartilha suas experiências de viagem por diferentes asteroides e planetas, onde conheceu personagens peculiares — como o rei, o vaidoso, o bêbado, o homem de negócios, o acendedor de lampiões e o geógrafo. Cada encontro simboliza reflexões sobre a vida adulta, seus vícios, suas contradições e sua falta de imaginação. <br /><br />
        No entanto, a parte mais marcante da história está na relação do Pequeno Príncipe com sua <strong>rosa</strong>, que ele deixa em seu planeta. Ao longo da jornada, ele descobre o verdadeiro significado do amor, da amizade e da responsabilidade, principalmente quando conhece a <strong>raposa</strong>, que lhe ensina a célebre lição: <em>“Tu te tornas eternamente responsável por aquilo que cativas.”</em> <br /><br />
        Com uma linguagem delicada, acessível e cheia de metáforas, <em>O Pequeno Príncipe</em> é um conto que fala tanto para crianças quanto para adultos, convidando o leitor a refletir sobre valores essenciais, como inocência, afeto, cuidado e a importância de enxergar com o coração, e não apenas com os olhos.
      </p>
    </div>,
      imagem: require("./imagens/livro2.png"),
    },
    {
      id: 3,
      nome: "1984",
      autor: "George Orwell",
      editora: "Editora Anaconda",
      preco: 49.9,
      desc: <div>
      <p>
        Publicado em 1949, <em>1984</em> é um romance distópico de George Orwell que retrata um futuro sombrio em que o mundo é controlado por regimes totalitários. A história se passa na <strong>Oceânia</strong>, uma das três superpotências que dominam o planeta, onde a vida dos cidadãos é rigidamente vigiada e controlada pelo <strong>Grande Irmão</strong> (Big Brother), figura que simboliza o poder absoluto do Estado. <br /><br />
        O protagonista é <strong>Winston Smith</strong>, funcionário do Ministério da Verdade, cuja função é alterar documentos e reescrever a história de acordo com os interesses do Partido. Apesar de viver sob constante vigilância, Winston começa a questionar o sistema, nutrindo pensamentos de rebeldia e buscando a verdade por trás das mentiras oficiais. <br /><br />
        Ele se envolve secretamente com <strong>Julia</strong>, e juntos tentam viver uma relação baseada em liberdade, prazer e autenticidade, algo proibido pelo regime. Porém, suas tentativas de resistência logo são descobertas. Winston é preso, torturado e submetido a uma intensa lavagem cerebral no <strong>Ministério do Amor</strong>, até finalmente ser forçado a amar o Grande Irmão. <br /><br />
        <em>1984</em> é uma crítica poderosa aos regimes autoritários e um alerta sobre os perigos da manipulação da informação, da vigilância constante e da perda da liberdade individual. Temas como censura, repressão, alienação e controle ideológico fazem da obra um clássico atemporal, que continua a inspirar reflexões sobre política, sociedade e direitos humanos.
      </p>
    </div>,
      imagem: require("./imagens/livro3.png"),
    },
    {
      id: 4,
      nome: "A Metamorfose",
      autor: "Franz Kafka",
      editora: "Editora BIS",
      preco: 24.9,
      desc:  <div>
      <p>
        Publicado em 1915, <em>A Metamorfose</em> é um dos maiores clássicos da literatura moderna e obra-prima de Franz Kafka. O romance narra a história de <strong>Gregor Samsa</strong>, um caixeiro-viajante que, certa manhã, acorda transformado em um enorme inseto. Essa mudança física absurda desencadeia uma série de conflitos e reflexões sobre a alienação, a identidade e as relações familiares. <br /><br />
        A narrativa acompanha o impacto da metamorfose de Gregor sobre si mesmo e sua família. Inicialmente, ele se preocupa mais com o trabalho e com o sustento financeiro da família do que com sua própria condição. Aos poucos, porém, percebe a <strong>solidão, o desprezo e o medo</strong> que sua nova forma provoca nos familiares, especialmente nos pais e na irmã, <strong>Greta</strong>, que primeiro tenta cuidar dele, mas depois demonstra exaustão e repulsa. <br /><br />
        Kafka utiliza a situação absurda e surreal como metáfora para <strong>a condição humana</strong>, explorando temas como alienação social, falta de comunicação, pressões familiares e a dificuldade de encontrar significado em um mundo que frequentemente trata o indivíduo como descartável. <br /><br />
        A obra é inquietante, perturbadora e ao mesmo tempo profundamente poética, deixando o leitor refletir sobre identidade, liberdade e a fragilidade dos laços humanos.
      </p>
    </div>,
      imagem: require("./imagens/livro4.png"),
    },
    {
      id: 5,
      nome: "O Alquimista",
      autor: "Paulo Coelho",
      editora: "Editora Paralela",
      preco: 34.9,
      desc: <div>
      <p>
        O romance acompanha a trajetória de <strong>Santiago</strong>, um jovem pastor andaluz que sonha repetidamente com um tesouro escondido ao pé das pirâmides do Egito. Movido pela curiosidade e pela sensação de que esse sonho tem um significado maior, ele decide deixar para trás a vida simples que levava, partindo em busca de sua <em>“Lenda Pessoal”</em>. <br /><br />
        No caminho, Santiago encontra figuras que o transformam e o ajudam a compreender o verdadeiro sentido de sua jornada. Entre eles estão o <strong>Rei de Salem, Melquisedeque</strong>, o <strong>mercador de cristais</strong>, um <strong>inglês estudioso da alquimia</strong> e, sobretudo, o <strong>Alquimista</strong>, que o ensina a ouvir o coração, a interpretar os sinais do universo e a compreender que a sabedoria espiritual é tão valiosa quanto os bens materiais. <br /><br />
        A aventura de Santiago é repleta de obstáculos, perdas, dúvidas e provações, mas também de amor — como no encontro com <strong>Fátima</strong>, a mulher do deserto por quem ele se apaixona. Contudo, o grande ensinamento do livro é que, para conquistar aquilo que mais desejamos, é preciso coragem para seguir os próprios sonhos e confiança na vida. <br /><br />
        Mais do que uma simples narrativa de aventura, <em>O Alquimista</em> é uma parábola sobre espiritualidade, autoconhecimento e propósito de vida, transmitindo a ideia de que o universo conspira a favor daqueles que ousam buscar seus sonhos.
      </p>
    </div>,
      imagem: require("./imagens/livro5.png"),
    },
    {
      id: 6,
      nome: "Capitães da Areia",
      autor: "Jorge Amado",
      editora: "Editora Companhia de Bolso",
      preco: 39.9,
      desc: <div>
      <p>
        Publicado em 1937, <em>Capitães da Areia</em> é um romance que retrata a vida de <strong>crianças e adolescentes abandonados</strong>, conhecidos como os “capitães da areia”, que sobrevivem às duras realidades da cidade de Salvador, na Bahia. A história acompanha o grupo de meninos, liderado por <strong>Pedro Bala</strong>, que vive de pequenos furtos, golpes e da solidariedade entre eles, formando uma espécie de família alternativa. <br /><br />
        Jorge Amado constrói uma narrativa rica, mostrando a luta pela sobrevivência em meio à pobreza, à violência e à marginalização. Cada personagem possui características únicas: <strong>Dora</strong>, a menina que desperta ternura e afeto; <strong>Sem-Pernas</strong>, que simboliza as dificuldades físicas e sociais; e <strong>Gato, Professor e Volta Seca</strong>, entre outros, que representam diferentes experiências da infância abandonada. <br /><br />
        O romance também aborda temas como <strong>justiça social, solidariedade, amizade e resistência</strong>, ao mesmo tempo em que faz uma crítica contundente à sociedade que marginaliza crianças e adolescentes, ignorando seus direitos e necessidades. A história alterna momentos de aventura, suspense e emoção, ao mesmo tempo em que provoca reflexão sobre desigualdade, exclusão e humanidade. <br /><br />
        <em>Capitães da Areia</em> é uma obra marcante que mistura realismo social, emoção e poesia, mostrando como a infância e a inocência podem persistir mesmo em meio às circunstâncias mais adversas.
      </p>
    </div>,
      imagem: require("./imagens/livro6.png"),
    },
  ];

  const abrirModal = (item, tipo) => {
    setItemSelecionado(item);
    setModalTipo(tipo);
    setModalVisible(true);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lista de Livros</Text>

      <FlatList
        data={livros}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.bookTitle}>{item.nome}</Text>
            <Text style={styles.bookAuthor}>Autor: {item.autor}</Text>
            <Text style={styles.bookAuthor}>Editora: {item.editora}</Text>
            <Text style={styles.bookPrice}>Preço: R$ {item.preco.toFixed(2)}</Text>

            <ScrollView style={{ maxHeight: 50, marginBottom: 5 }}>
              <Text numberOfLines={2} ellipsizeMode="tail">{item.desc}</Text>
            </ScrollView>

            <View style={{ flexDirection: "row", justifyContent: "space-between", width: "100%" }}>
              <TouchableOpacity
                style={[styles.customButton, styles.buttonVerMais, { flex: 1, marginRight: 5 }]}
                onPress={() => abrirModal(item, "sinopse")}
              >
                <Text style={styles.buttonText}>Ver mais</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.customButton, styles.buttonVisualizar, { flex: 1, marginLeft: 5 }]}
                onPress={() => abrirModal(item, "visualizar")}
              >
                <Text style={styles.buttonText}>Visualizar livro</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        contentContainerStyle={{ paddingBottom: 20, alignItems: "center" }} 
      />

      {itemSelecionado && (
        <Modal
          visible={modalVisible}
          transparent={true}
          animationType="slide"
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={styles.modalBackground}>
            <View style={styles.modalContainer}>
              <Text style={styles.modalTitle}>{itemSelecionado.nome}</Text>

              {modalTipo === "visualizar" && (
                <>
                  <Text style={styles.bookAuthor}>Autor: {itemSelecionado.autor}</Text>
                  <Text style={styles.bookAuthor}>Editora: {itemSelecionado.editora}</Text>
                  <Text style={styles.bookAuthor}>ID: {itemSelecionado.id}</Text>
                  <Image
                    source={itemSelecionado.imagem}
                    style={styles.modalImage}
                    resizeMode="cover"
                  />
                  <ScrollView style={{ maxHeight: 150 }}>
                    <Text style={styles.modalText}>{itemSelecionado.desc}</Text>
                  </ScrollView>
                </>
              )}

              {modalTipo === "sinopse" && (
                <ScrollView style={{ maxHeight: 300 }}>
                  <Text style={styles.modalText}>{itemSelecionado.desc}</Text>
                </ScrollView>
              )}

              <TouchableOpacity
                style={[styles.customButton, styles.buttonVisualizar, { marginTop: 10 }]}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.buttonText}>Fechar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      )}
    </View>
  );
}

export default Lista;

import { Ionicons } from '@expo/vector-icons';

import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

export default function Delivery() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.conteudo}
    >

      {/* TOPO */}

      <View style={styles.topo}>

        <View>
          <Text style={styles.ola}>
            Olá, Kaio 👋
          </Text>

          <Text style={styles.logo}>
            DELIVERY
          </Text>
        </View>

        <Ionicons
          name="location-outline"
          size={28}
          color="#111827"
        />

      </View>


      {/* BARRA DE BUSCA */}

      <View style={styles.busca}>

        <Ionicons
          name="search-outline"
          size={22}
          color="#6B7280"
        />

        <TextInput
          placeholder="O que você quer pedir?"
          placeholderTextColor="#9CA3AF"
          style={styles.input}
        />

      </View>


      {/* CATEGORIAS */}

      <Text style={styles.titulo}>
        Categorias
      </Text>

      <View style={styles.categorias}>

        <View style={styles.categoria}>
          <Ionicons
            name="pizza-outline"
            size={35}
            color="#EF4444"
          />

          <Text style={styles.nomeCategoria}>
            Pizza
          </Text>
        </View>


        <View style={styles.categoria}>
          <Ionicons
            name="fast-food-outline"
            size={35}
            color="#EF4444"
          />

          <Text style={styles.nomeCategoria}>
            Hambúrguer
          </Text>
        </View>


        <View style={styles.categoria}>
          <Ionicons
            name="fish-outline"
            size={35}
            color="#EF4444"
          />

          <Text style={styles.nomeCategoria}>
            Sushi
          </Text>
        </View>

      </View>


      {/* BANNER */}

      <Text style={styles.titulo}>
        Promoção
      </Text>

      <View style={styles.banner}>

        <View style={styles.bannerTexto}>

          <Text style={styles.oferta}>
            OFERTA ESPECIAL
          </Text>

          <Text style={styles.bannerTitulo}>
            20% OFF
          </Text>

          <Text style={styles.bannerSubtitulo}>
            no seu primeiro pedido
          </Text>

          <Text style={styles.cupom}>
            Cupom: PRIMEIRO20
          </Text>

        </View>

        <Image
          source={{
            uri: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400',
          }}
          style={styles.imagem}
        />

      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },

  conteudo: {
    padding: 20,
    paddingTop: 55,
    paddingBottom: 30,
  },

  topo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  ola: {
    color: '#6B7280',
    fontSize: 14,
  },

  logo: {
    color: '#EF4444',
    fontSize: 27,
    fontWeight: 'bold',
    marginTop: 3,
  },

  busca: {
    height: 52,
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    marginTop: 25,
    paddingHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
  },

  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
  },

  titulo: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#111827',
    marginTop: 28,
    marginBottom: 15,
  },

  categorias: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  categoria: {
    width: '31%',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    alignItems: 'center',
    paddingVertical: 18,
    elevation: 2,
  },

  nomeCategoria: {
    fontWeight: 'bold',
    color: '#374151',
    marginTop: 8,
    fontSize: 13,
  },

  banner: {
    minHeight: 170,
    backgroundColor: '#111827',
    borderRadius: 22,
    overflow: 'hidden',
    flexDirection: 'row',
    alignItems: 'center',
  },

  bannerTexto: {
    flex: 1,
    padding: 18,
  },

  oferta: {
    color: '#FCA5A5',
    fontSize: 11,
    fontWeight: 'bold',
  },

  bannerTitulo: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: 'bold',
    marginTop: 8,
  },

  bannerSubtitulo: {
    color: '#FFFFFF',
    fontSize: 15,
    marginTop: 3,
  },

  cupom: {
    color: '#D1D5DB',
    fontSize: 12,
    marginTop: 12,
  },

  imagem: {
    width: 125,
    height: '100%',
  },
});
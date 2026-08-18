import {
  Image,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function Perfil() {
  return (
    <View style={styles.container}>

      <View style={styles.card}>

        <Image
          source={{
            uri: 'https://i.pravatar.cc/300?img=12',
          }}
          style={styles.foto}
        />

        <Text style={styles.nome}>
          Kaio David
        </Text>

        <Text style={styles.usuario}>
          @kaiocruzz_05
        </Text>

        <Text style={styles.bio}>
          Estudante de Desenvolvimento de Sistemas
          e apaixonado por tecnologia.
        </Text>

        <View style={styles.estatisticas}>

          <View style={styles.item}>
            <Text style={styles.numero}>
              24
            </Text>

            <Text style={styles.texto}>
              Posts
            </Text>
          </View>

          <View style={styles.item}>
            <Text style={styles.numero}>
              1,2 mil
            </Text>

            <Text style={styles.texto}>
              Seguidores
            </Text>
          </View>

          <View style={styles.item}>
            <Text style={styles.numero}>
              180
            </Text>

            <Text style={styles.texto}>
              Seguindo
            </Text>
          </View>

        </View>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    padding: 20,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    padding: 30,
    alignItems: 'center',
    elevation: 5,
  },

  foto: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
  },

  nome: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111827',
  },

  usuario: {
    fontSize: 16,
    color: '#2563EB',
    marginTop: 5,
  },

  bio: {
    textAlign: 'center',
    color: '#6B7280',
    fontSize: 15,
    lineHeight: 22,
    marginTop: 20,
    marginBottom: 25,
  },

  estatisticas: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    paddingTop: 20,
  },

  item: {
    alignItems: 'center',
  },

  numero: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
  },

  texto: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 5,
  },
});
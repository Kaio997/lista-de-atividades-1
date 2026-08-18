import { StyleSheet, Text, View } from 'react-native';

export default function Cartao() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>

        <View style={styles.avatar}>
          <Text style={styles.avatarText}>KD</Text>
        </View>

        <Text style={styles.nome}>
          Kaio David
        </Text>

        <Text style={styles.profissao}>
          Desenvolvedor de Sistemas
        </Text>

        <View style={styles.linha} />

        <Text style={styles.label}>
          E-mail
        </Text>

        <Text style={styles.email}>
          kaio@email.com
        </Text>

        <Text style={styles.footer}>
          Cartão de Visita Digital
        </Text>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  card: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    padding: 30,
    alignItems: 'center',
    elevation: 8,
  },

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },

  avatarText: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: 'bold',
  },

  nome: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#111827',
  },

  profissao: {
    fontSize: 16,
    color: '#2563EB',
    marginTop: 8,
  },

  linha: {
    width: '100%',
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 25,
  },

  label: {
    fontSize: 13,
    color: '#6B7280',
  },

  email: {
    fontSize: 17,
    color: '#111827',
    marginTop: 5,
  },

  footer: {
    marginTop: 30,
    color: '#9CA3AF',
    fontSize: 13,
  },
});
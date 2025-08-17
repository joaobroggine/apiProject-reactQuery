import { useQuery } from '@tanstack/react-query';
import React from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

interface User {
  id: number;
  name: string;
  email: string;
  address: {
    city: string;
  };
}

async function fetchUsers(): Promise<User[]> {
  const response = await fetch('https://jsonplaceholder.typicode.com/users');
  if (!response.ok) {
    throw new Error('Erro ao buscar os usuários.');
  }
  return response.json();
}

export default function UserList() {
  const insets = useSafeAreaInsets();
  const { data, error, isLoading } = useQuery<User[], Error>({
    queryKey: ['users'],
    queryFn: fetchUsers,
  });

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.error}>{error.message}</Text>
      </View>
    );
  }
    

  if (error) 
    return 
    <View style={styles.centered}>
      <Text style={styles.error}>{error?.message || "Ocorreu um erro inesperado."}</Text>
    </View>;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={{
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
          paddingHorizontal: 10,
        }}
      >
        {data?.map((user) => (
          <View key={user.id} style={styles.userCard}>
            <Text style={styles.name}>{user.name}</Text>
            <Text>Email: {user.email}</Text>
            <Text>Cidade: {user.address.city}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  userCard: {
    marginVertical: 10,
    padding: 15,
    borderWidth: 1,
    borderRadius: 5,
  },
  name: {
    fontWeight: 'bold',
    marginBottom: 5,
  },
  error: {
    textAlign: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    fontSize: 16,
    color: 'red',
  },
});

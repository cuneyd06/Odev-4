import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView } from 'react-native';

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

const HomeScreen = () => {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts') 
      .then((response) => response.json())
      .then((data) => {
        setPosts(data); 
        console.log("Çekilen Veriler:", data); 
      })
      .catch((error) => console.error(error));
  }, []);

  return (
    <SafeAreaView style={styles.container}>

      <FlatList
        data={posts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.itemContainer}>
            <Text style={styles.postTitle}>{item.title}</Text>
            <Text style={styles.postBody}>{item.body}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 10 },
  itemContainer: { backgroundColor: '#fff', padding: 15, marginBottom: 10, borderRadius: 8 },
  postTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 5, color: '#000' },
  postBody: { fontSize: 14, color: '#333' },
});

export default HomeScreen;
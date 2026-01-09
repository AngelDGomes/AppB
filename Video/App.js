import React, { useState, useCallback } from 'react';
import { View, Alert, Text, Button, StyleSheet, ScrollView, StatusBar } from 'react-native';
import YouTubePlayer from 'react-native-youtube-iframe';

const VideoSection = ({ title, videoId }) => {
  const [playing, setPlaying] = useState(false);

  const onStateChange = useCallback((state) => {
    if (state === "ended") {
      setPlaying(false);
      Alert.alert("Video has ended!");
    }
  }, []);

  return (
    <View style={styles.section}>
      <Text style={styles.title}>{title}</Text>
      <YouTubePlayer
        height={220}
        play={playing}
        videoId={videoId}
        onChangeState={onStateChange}
      />
      <View style={styles.buttonRow}>
        <Button
          title={playing ? "Pause" : "Play"}
          onPress={() => setPlaying((prev) => !prev)}
          color="#EC4C00"
        />
      </View>
    </View>
  );
};

const MyVideoPlayer = () => {
  return (
    <View style={styles.outerContainer}>
      <StatusBar barStyle="light-content" backgroundColor="#232946" />
      <Text style={styles.header}>🎬 My Video Gallery</Text>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <VideoSection title="First Video" videoId="MtN1YnoL46Q" />
        <VideoSection title="Second Video" videoId="7jjcAuEYW9M" />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    backgroundColor: '#AE4A14', // Deep blue background
    paddingTop: 40,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000000ff',
    textAlign: 'center',
    marginBottom: 18,
    letterSpacing: 1,
  },
  container: {
    padding: 16,
    alignItems: 'center',
  },
  section: {
    width: '100%',
    maxWidth: 400,
    marginBottom: 28,
    backgroundColor: '#ffff00ff',
    borderRadius: 18,
    padding: 18,
    shadowColor: '#000',
    shadowOpacity: 0.10,
    shadowRadius: 12,
    elevation: 4,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 14,
    color: '#000000ff',
    textAlign: 'center',
  },
  buttonRow: {
    marginTop: 14,
    flexDirection: 'row',
    justifyContent: 'center',
  },
});

export default MyVideoPlayer;

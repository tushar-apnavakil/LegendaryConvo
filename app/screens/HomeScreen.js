import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, SafeAreaView } from 'react-native';

const CHAT_MODES = [
    { id: 'general', name: 'Multi-AI Chat', description: 'Helpful & Intelligent Assistant', emoji: '🤖', color: '#6C5CE7' },
    { id: 'gandhi', name: 'Mahatma Gandhi', description: 'Peace, Truth & Non-Violence', emoji: '🕊️', color: '#FD79A8' },
    { id: 'modi', name: 'Narendra Modi', description: 'Leadership & Development', emoji: '🇮🇳', color: '#FF9F43' },
    { id: 'musk', name: 'Elon Musk', description: 'Future, Tech & Mars', emoji: '🚀', color: '#0984E3' },
];

const HomeScreen = ({ navigation }) => {
    const handlePress = (mode) => {
        navigation.navigate('Chat', { mode: mode.id, name: mode.name });
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.container}>
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>Select Conversation</Text>
                    <Text style={styles.headerSubtitle}>Who do you want to talk to today?</Text>
                </View>

                <View style={styles.grid}>
                    {CHAT_MODES.map((mode) => (
                        <TouchableOpacity
                            key={mode.id}
                            style={[styles.card, { borderLeftColor: mode.color }]}
                            onPress={() => handlePress(mode)}
                            activeOpacity={0.7}
                        >
                            <View style={[styles.iconContainer, { backgroundColor: mode.color }]}>
                                <Text style={styles.icon}>{mode.emoji}</Text>
                            </View>
                            <View style={styles.cardContent}>
                                <Text style={styles.cardTitle}>{mode.name}</Text>
                                <Text style={styles.cardDescription}>{mode.description}</Text>
                            </View>
                        </TouchableOpacity>
                    ))}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#F8F9FA',
    },
    container: {
        padding: 20,
    },

    header: {
        alignItems: 'flex-start',
        backgroundColor: '#ffffff',
        padding: 2,
    },

    headerTitle: {
        marginTop: 32,
        fontSize: 28,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 8,
    },
    headerSubtitle: {
        fontSize: 16,
        color: '#666',
        marginBottom: 30,
    },
    grid: {
        gap: 16,
    },
    card: {
        backgroundColor: '#FFF',
        borderRadius: 16,
        padding: 20,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 3,
        borderLeftWidth: 4,
    },
    iconContainer: {
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    icon: {
        fontSize: 30,
    },
    cardContent: {
        flex: 1,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 4,
    },
    cardDescription: {
        fontSize: 14,
        color: '#777',
    },
});

export default HomeScreen;

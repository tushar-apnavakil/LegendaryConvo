import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const ChatBubble = ({ message }) => {
    const isUser = message.role === 'user';

    return (
        <View style={[styles.bubbleContainer, isUser ? styles.rightAlign : styles.leftAlign]}>
            <View style={[styles.bubble, isUser ? styles.userBubble : styles.aiBubble]}>
                <Text style={[styles.text, isUser ? styles.userText : styles.aiText]}>
                    {message.text}
                </Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    bubbleContainer: {
        marginVertical: 4,
        width: '100%',
        flexDirection: 'row',
    },
    rightAlign: {
        justifyContent: 'flex-end',
    },
    leftAlign: {
        justifyContent: 'flex-start',
    },
    bubble: {
        maxWidth: '80%',
        padding: 12,
        borderRadius: 16,
    },
    userBubble: {
        backgroundColor: '#007AFF',
        borderTopRightRadius: 2,
    },
    aiBubble: {
        backgroundColor: '#E5E5EA',
        borderTopLeftRadius: 2,
    },
    text: {
        fontSize: 16,
        lineHeight: 22,
    },
    userText: {
        color: '#FFFFFF',
    },
    aiText: {
        color: '#000000',
    },
});

export default ChatBubble;

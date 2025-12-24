import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, ActivityIndicator, Keyboard } from 'react-native';

const ChatInput = ({ onSend, loading }) => {
    const [text, setText] = useState('');

    const handleSend = () => {
        if (text.trim() && !loading) {
            onSend(text.trim());
            setText('');
            Keyboard.dismiss();
        }
    };

    return (
        <View style={styles.container}>
            <TextInput
                style={styles.input}
                placeholder="Type a message..."
                placeholderTextColor="#999"
                value={text}
                onChangeText={setText}
                multiline
                maxLength={500}
            />
            <TouchableOpacity
                style={[styles.sendButton, (!text.trim() || loading) && styles.disabledButton]}
                onPress={handleSend}
                disabled={!text.trim() || loading}
            >
                {loading ? (
                    <ActivityIndicator color="#FFF" size="small" />
                ) : (
                    <Text style={styles.sendButtonText}>Send</Text>
                )}
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 10,
        marginBottom: 10,
        borderTopWidth: 1,
        borderTopColor: '#EEE',
        backgroundColor: '#FFF',
    },
    input: {
        flex: 1,
        backgroundColor: '#F0F0F0',
        borderRadius: 20,
        paddingHorizontal: 15,
        paddingVertical: 10,
        marginRight: 10,
        fontSize: 16,
        maxHeight: 100,
    },
    sendButton: {
        backgroundColor: '#007AFF',
        borderRadius: 20,
        width: 60,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    disabledButton: {
        backgroundColor: '#B4D6FF',
    },
    sendButtonText: {
        color: '#FFF',
        fontWeight: '600',
        fontSize: 14,
    },
});

export default ChatInput;

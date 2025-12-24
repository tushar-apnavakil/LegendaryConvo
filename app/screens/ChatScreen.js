import React, { useState, useRef, useEffect } from 'react';
import { View, StyleSheet, SafeAreaView, KeyboardAvoidingView, Platform, ActivityIndicator, Text } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { generateResponse } from '../services/geminiService';
import ChatBubble from '../components/ChatBubble';
import ChatInput from '../components/ChatInput';

const ChatScreen = ({ route }) => {
    const { mode, name } = route.params;
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);
    const flashListRef = useRef(null);

    const handleSend = async (text) => {
        const userMsg = {
            id: Date.now().toString(),
            text: text,
            role: 'user',
        };

        setMessages((prev) => [...prev, userMsg]);
        setLoading(true);

        const aiResponseText = await generateResponse(text, mode);

        const aiMsg = {
            id: (Date.now() + 1).toString(),
            text: aiResponseText,
            role: 'assistant',
        };

        setMessages((prev) => [...prev, aiMsg]);
        setLoading(false);
    };

    useEffect(() => {
        if (messages.length > 0) {
            setTimeout(() => {
                flashListRef.current?.scrollToEnd({ animated: true });
            }, 100);
        }
    }, [messages]);

    const handleScroll = () => {
        // Placeholder for scroll handling if needed
    };

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                style={styles.keyboardAvoidingView}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
            >
                <View style={styles.listContainer}>
                    <FlashList
                        ref={flashListRef}
                        data={messages}
                        renderItem={({ item }) => <ChatBubble message={item} />}
                        keyExtractor={(item) => item.id.toString()}
                        inverted={false}
                        estimatedItemSize={72}
                        getItemType={(item) =>
                            item.role === 'user' ? 'self' : 'other'
                        }
                        maintainVisibleContentPosition={{
                            minIndexForVisible: 1,
                            autoscrollToTopThreshold: 20,
                        }}
                        ListEmptyComponent={() => (
                            <View style={styles.emptyContainer}>
                                <Text style={styles.emptyText}>Start a conversation with {name}</Text>
                            </View>
                        )}
                        ListFooterComponent={
                            <View style={{ margin: 40 }} />
                        }
                        ListHeaderComponent={<View style={{ margin: 32 }} />}
                        onScroll={handleScroll}
                        scrollEventThrottle={16}
                        drawDistance={5}
                        keyboardShouldPersistTaps='handled'
                        contentContainerStyle={styles.listContent}
                        onContentSizeChange={() => flashListRef.current?.scrollToEnd({ animated: true })}
                    />
                </View>
                <ChatInput onSend={handleSend} loading={loading} />
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F2F2F7',
    },
    keyboardAvoidingView: {
        flex: 1,
    },
    listContainer: {
        flex: 1,
        // Ensure the list takes available space
    },
    listContent: {
        paddingHorizontal: 16,
        paddingBottom: 20,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    emptyText: {
        fontSize: 16,
        color: '#888',
    },
});

export default ChatScreen;

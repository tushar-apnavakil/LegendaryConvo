import { View, Text, StyleSheet, TouchableOpacity, Image, Platform } from 'react-native'
import React from 'react'
import { Ionicons } from '@expo/vector-icons'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

const Header = ({ navigation, route }) => {
    const insets = useSafeAreaInsets();
    const { name } = route.params || {};

    // Get initials for avatar
    const getInitials = (name) => {
        if (!name) return '?';
        const parts = name.split(' ');
        if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
        return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    };

    return (
        <View style={[styles.container, { paddingTop: insets.top }]}>
            <View style={styles.contentContainer}>
                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    style={styles.backButton}
                >
                    <Ionicons name="chevron-back" size={28} color="#007AFF" />
                </TouchableOpacity>

                <View style={styles.profileContainer}>
                    <View style={styles.avatar}>
                        <Text style={styles.avatarText}>{getInitials(name)}</Text>
                    </View>
                    <Text style={styles.title} numberOfLines={1}>{name || 'Chat'}</Text>
                </View>

                {/* Placeholders for action icons (call, video, etc) if needed later */}
                <View style={styles.rightPlaceholder} />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'rgba(255, 255, 255, 0.9)', // Using rgba for a slight blur effect feeling if we added blur view later, but solid for now
        borderBottomWidth: 1,
        borderBottomColor: '#E5E5EA',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 3, // Android shadow
    },
    contentContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 50, // Standard header height
        paddingHorizontal: 10,
    },
    backButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingRight: 2,
        minWidth: 70,
    },
    backText: {
        fontSize: 17,
        color: '#007AFF', // iOS blue
        marginLeft: -4, // Pull text closer to chevron
    },
    profileContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        justifyContent: 'flex-start',
    },
    avatar: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#E1E1E1',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 8,
    },
    avatarText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#555',
    },
    title: {
        fontSize: 17,
        fontWeight: '600',
        color: '#000',
    },
    rightPlaceholder: {
        minWidth: 70, // To balance the back button width if we were centering, or just empty space
    }
});

export default Header
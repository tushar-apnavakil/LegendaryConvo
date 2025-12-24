import { View, StyleSheet, Dimensions } from 'react-native';
import LottieView from 'lottie-react-native';

const { width, height } = Dimensions.get('window');

export default function AnimatedSplash({ onFinish }) {
    return (
        <View style={styles.container}>
            <LottieView
                source={require('../../assets/Conversation.json')}
                autoPlay
                loop={false}
                style={styles.animation}
                onAnimationFinish={onFinish}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#ffffff',
    },
    animation: {
        width,
        height,
    },
});

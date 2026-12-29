import {StyleSheet, Text, View} from 'react-native';

const Home = () => {
    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.label}>AIRLINK</Text>
                <Text style={styles.title}>Welcome to AirLink Project!</Text>
                <Text style={styles.description}>Your connection starts here.</Text>
            </View>
        </View>
    );
};

export default Home;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
        backgroundColor: '#F1F7FC',
    },

    card: {
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        maxWidth: 420,
        borderRadius: 24,
        borderWidth: 1,
        borderColor: '#E2EDF6',
        paddingHorizontal: 28,
        paddingVertical: 36,
        shadowColor: '#16324F',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.12,
        shadowRadius: 20,
        elevation: 6,
    },
    label: {
        color: '#2878B8',
        fontSize: 12,
        fontWeight: '700',
        letterSpacing: 2,
        marginBottom: 14,
    },
    title: {
        color: '#172B4D',
        fontSize: 26,
        fontWeight: '700',
        lineHeight: 34,
        textAlign: 'center',
    },
    description: {
        color: '#64748B',
        fontSize: 15,
        lineHeight: 22,
        marginTop: 12,
        textAlign: 'center',
    },
});
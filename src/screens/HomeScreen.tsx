
import React, {
    useCallback,
    useMemo,
    useState
} from 'react';
import {
    View,
    Text,
    ScrollView,
    StyleSheet,
    StatusBar,
    TouchableOpacity,
} from 'react-native';

import SearchBar from '../components/SearchBar';
import CategoryList from '../components/CategoryList';
import BusinessCard from '../components/BusinessCard';
import businesses, { type Business } from '../data/businesses';
import colors from '../constants/colors';

import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';

import { useFocusEffect } from '@react-navigation/native';
import { getBusinesses } from '../services/businessStorage';

import BusinessMap from '../components/BusinessMap';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;
export default function HomeScreen({ navigation }: Props) {
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('Todos');
    const [allBusinesses, setAllBusinesses] = useState<Business[]>(businesses);


    useFocusEffect(
        useCallback(() => {
            let isActive = true;

            const loadBusinesses = async () => {
                const savedBusinesses = await getBusinesses();

                if (isActive) {
                    setAllBusinesses([
                        ...businesses,
                        ...savedBusinesses,
                    ]);
                }
            };

            loadBusinesses();

            return () => {
                isActive = false;
            };
        }, [])
    );


    const filteredBusinesses = useMemo(() => {
        return allBusinesses.filter((business) => {
            const matchesCategory =
                category === 'Todos' || business.category === category;

            const term = search.trim().toLowerCase();

            const matchesSearch =
                business.name.toLowerCase().includes(term) ||
                business.category.toLowerCase().includes(term) ||
                business.description.toLowerCase().includes(term);

            return matchesCategory && matchesSearch;
        });
    }, [allBusinesses, search, category]);

    return (
        <View style={styles.container}>
            <StatusBar
                backgroundColor={colors.background}
                barStyle="dark-content"
            />

            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <View>
                        <Text style={styles.logo}>WONDE IR 🏘️</Text>
                        <Text style={styles.subtitle}>
                            Lo bueno está cerca de ti
                        </Text>
                    </View>

                    <Text style={styles.profile}>👤</Text>
                </View>

                <View style={styles.welcome}>
                    <Text style={styles.welcomeTitle}>¡Compra local!</Text>
                    <Text style={styles.welcomeText}>
                        Descubre los emprendimientos y negocios de tu comunidad.
                    </Text>
                </View>

                <Text style={styles.sectionTitle}>
                    ¿Qué estás buscando?
                </Text>

                <SearchBar value={search} onChange={setSearch} />

                <BusinessMap
                    businesses={filteredBusinesses}
                    onBusinessPress={(business) =>
                        navigation.navigate('BusinessDetail', { business })
                    }
                />

                <Text style={styles.sectionTitle}>
                    Explora por categorías
                </Text>

                <CategoryList
                    selected={category}
                    onSelect={setCategory}
                />

                <View style={styles.businessHeader}>
                    <Text style={styles.sectionTitle}>
                        Negocios cerca de ti
                    </Text>
                    <Text style={styles.counter}>
                        {filteredBusinesses.length} resultados
                    </Text>
                </View>

                {filteredBusinesses.length > 0 ? (
                    filteredBusinesses.map((business) => (
                        <BusinessCard
                            key={business.id}
                            business={business}
                            onPress={() =>
                                navigation.navigate('BusinessDetail', { business })
                            }
                        />
                    ))
                ) : (
                    <View style={styles.empty}>
                        <Text style={styles.emptyEmoji}>🔎</Text>
                        <Text style={styles.emptyTitle}>
                            No encontramos negocios
                        </Text>
                        <Text style={styles.emptyText}>
                            Intenta con otra búsqueda o categoría.
                        </Text>
                    </View>
                )}

                <View style={styles.publish}>
                    <Text style={styles.publishTitle}>
                        ¿Tienes un emprendimiento?
                    </Text>
                    <Text style={styles.publishText}>
                        Haz que más personas conozcan tu negocio.
                    </Text>
                    <TouchableOpacity
                        style={styles.publishButton}
                        onPress={() => navigation.navigate('PublishBusiness')}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.publishButtonText}>
                            + Publicar mi negocio
                        </Text>
                    </TouchableOpacity>
                </View>

                <Text style={styles.footer}>
                    Wonde Ir · Apoyando lo nuestro ❤️
                </Text>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    header: {
        paddingHorizontal: 22,
        paddingTop: 55,
        paddingBottom: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    logo: {
        fontSize: 25,
        fontWeight: '900',
        color: colors.primary,
        letterSpacing: 1,
    },
    subtitle: {
        color: colors.muted,
        marginTop: 4,
        fontSize: 13,
    },
    profile: {
        backgroundColor: colors.secondary,
        width: 45,
        height: 45,
        borderRadius: 25,
        textAlign: 'center',
        textAlignVertical: 'center',
        fontSize: 22,
        overflow: 'hidden',
    },
    welcome: {
        backgroundColor: colors.primary,
        marginHorizontal: 18,
        padding: 23,
        borderRadius: 20,
        marginBottom: 25,
    },
    welcomeTitle: {
        color: colors.white,
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    welcomeText: {
        color: '#E5F2ED',
        fontSize: 15,
        lineHeight: 23,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: colors.text,
        marginHorizontal: 22,
        marginBottom: 13,
    },
    businessHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginRight: 22,
    },
    counter: {
        color: colors.muted,
        fontSize: 12,
        marginBottom: 13,
    },
    empty: {
        marginHorizontal: 18,
        padding: 25,
        backgroundColor: colors.white,
        borderRadius: 16,
        alignItems: 'center',
    },
    emptyEmoji: {
        fontSize: 35,
    },
    emptyTitle: {
        fontSize: 17,
        fontWeight: 'bold',
        color: colors.text,
        marginTop: 10,
    },
    emptyText: {
        color: colors.muted,
        marginTop: 6,
        textAlign: 'center',
    },
    publish: {
        backgroundColor: colors.secondary,
        margin: 18,
        padding: 20,
        borderRadius: 16,
    },
    publishTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: colors.text,
    },
    publishText: {
        color: '#555',
        marginTop: 7,
        marginBottom: 15,
    },
    publishButton: {
        backgroundColor: colors.primary,
        padding: 13,
        borderRadius: 10,
        alignItems: 'center',
    },

    publishButtonText: {
        color: colors.white,
        fontWeight: 'bold',
        fontSize: 15,
    },
    footer: {
        textAlign: 'center',
        color: colors.muted,
        fontSize: 12,
        marginBottom: 25,
    },
});

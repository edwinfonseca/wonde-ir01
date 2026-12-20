
import React from 'react';
import {
    View,
    Text,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    StatusBar,
    Image,
} from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import BusinessMap from '../components/BusinessMap';
import colors from '../constants/colors';

type Props = NativeStackScreenProps<
    RootStackParamList,
    'BusinessDetail'
>;

export default function BusinessDetailScreen({
    route,
    navigation,
}: Props) {
    const { business } = route.params;
    const insets = useSafeAreaInsets();

    return (
        <View style={styles.container}>
            <StatusBar
                backgroundColor={colors.background}
                barStyle="dark-content"
            />

            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => navigation.goBack()}
                    >
                        <Text style={styles.backText}>‹ Volver</Text>
                    </TouchableOpacity>

                    <Text style={styles.headerTitle}>Detalle del negocio</Text>
                </View>


                {business.images && business.images.length > 0 ? (
                    <View>
                        <ScrollView
                            horizontal
                            pagingEnabled
                            showsHorizontalScrollIndicator={false}
                        >
                            {business.images.map((uri, index) => (
                                <Image
                                    key={`${uri}-${index}`}
                                    source={{ uri }}
                                    style={styles.galleryImage}
                                    resizeMode="cover"
                                />
                            ))}
                        </ScrollView>

                        <Text style={styles.photoCounter}>
                            {business.images.length} fotografías
                        </Text>
                    </View>
                ) : (
                    <View style={styles.cover}>
                        <Text style={styles.coverEmoji}>
                            {business.emoji}
                        </Text>
                    </View>
                )}


                <View style={styles.content}>
                    <Text style={styles.category}>{business.category}</Text>

                    <Text style={styles.name}>{business.name}</Text>

                    <View style={styles.ratingContainer}>
                        <Text style={styles.rating}>
                            ⭐ {business.rating > 0 ? business.rating.toFixed(1) : 'Nuevo'}
                        </Text>

                        <Text style={styles.ratingLabel}>
                            {business.rating > 0
                                ? 'Calificación del negocio'
                                : 'Todavía sin calificaciones'}
                        </Text>
                    </View>

                    <View style={styles.divider} />

                    <Text style={styles.sectionTitle}>
                        Acerca del negocio
                    </Text>

                    <Text style={styles.description}>
                        {business.description}
                    </Text>

                    <View style={styles.divider} />

                    <Text style={styles.sectionTitle}>
                        Ubicación
                    </Text>

                    <View style={styles.infoCard}>
                        <Text style={styles.infoIcon}>📍</Text>
                        <View style={styles.infoContent}>
                            <Text style={styles.infoTitle}>Dirección</Text>
                            <Text style={styles.infoText}>
                                {business.address}
                            </Text>
                        </View>
                    </View>

                    <Text style={styles.sectionTitle}>¿Dónde encontrarnos?</Text>

                    <BusinessMap businesses={[business]} />

                    <View style={styles.divider} />

                    <Text style={styles.sectionTitle}>
                        Opiniones de clientes
                    </Text>

                    <View style={styles.reviewsCard}>
                        <Text style={styles.reviewsEmoji}>💬</Text>
                        <Text style={styles.reviewsTitle}>
                            Próximamente
                        </Text>
                        <Text style={styles.reviewsText}>
                            Aquí aparecerán las reseñas y experiencias
                            compartidas por los clientes.
                        </Text>
                    </View>

                    <View style={styles.notice}>
                        <Text style={styles.noticeText}>
                            Esta ficha utiliza información de prueba.
                            Los datos reales se podrán administrar
                            cuando conectemos Supabase.
                        </Text>
                    </View>
                </View>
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
        marginTop: StatusBar.currentHeight,
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 15,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 20,
    },
    backButton: {
        backgroundColor: colors.white,
        paddingHorizontal: 13,
        paddingVertical: 9,
        borderRadius: 10,
    },
    backText: {
        color: colors.primary,
        fontWeight: 'bold',
        fontSize: 14,
    },
    headerTitle: {
        color: colors.text,
        fontSize: 16,
        fontWeight: 'bold',
    },
    cover: {
        height: 190,
        marginHorizontal: 18,
        borderRadius: 20,
        backgroundColor: colors.secondary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    coverEmoji: {
        fontSize: 85,
    },
    content: {
        padding: 20,
    },
    category: {
        color: colors.primary,
        fontWeight: 'bold',
        fontSize: 14,
    },
    name: {
        color: colors.text,
        fontWeight: 'bold',
        fontSize: 27,
        marginTop: 7,
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 12,
        gap: 10,
    },
    rating: {
        color: colors.text,
        fontWeight: 'bold',
        fontSize: 16,
    },
    ratingLabel: {
        color: colors.muted,
        fontSize: 12,
    },
    divider: {
        height: 1,
        backgroundColor: colors.border,
        marginVertical: 22,
    },
    sectionTitle: {
        color: colors.text,
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 12,
    },
    description: {
        color: colors.muted,
        fontSize: 15,
        lineHeight: 24,
    },
    infoCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.white,
        padding: 16,
        borderRadius: 13,
        gap: 13,
    },
    infoIcon: {
        fontSize: 25,
    },
    infoContent: {
        flex: 1,
    },
    infoTitle: {
        fontWeight: 'bold',
        color: colors.text,
        fontSize: 14,
    },
    infoText: {
        color: colors.muted,
        marginTop: 4,
        fontSize: 13,
    },
    reviewsCard: {
        backgroundColor: colors.white,
        padding: 22,
        borderRadius: 15,
        alignItems: 'center',
    },
    reviewsEmoji: {
        fontSize: 32,
    },
    reviewsTitle: {
        color: colors.text,
        fontWeight: 'bold',
        fontSize: 16,
        marginTop: 8,
    },
    reviewsText: {
        color: colors.muted,
        textAlign: 'center',
        lineHeight: 21,
        marginTop: 6,
    },
    notice: {
        backgroundColor: '#F3E9CC',
        padding: 14,
        borderRadius: 12,
        marginTop: 22,
    },
    noticeText: {
        color: '#66552D',
        fontSize: 12,
        lineHeight: 19,
    },
    //styles for the image gallery
    galleryImage: {
        width: 350,
        height: 220,
        borderRadius: 18,
        marginHorizontal: 5,
        backgroundColor: '#EEEEEE',
    },

    photoCounter: {
        color: colors.muted,
        fontSize: 12,
        textAlign: 'right',
        marginTop: 8,
        marginRight: 20,
    },
});

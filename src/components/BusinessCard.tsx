
import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
} from 'react-native';

import { Business } from '../data/businesses';
import colors from '../constants/colors';

interface Props {
    business: Business;
    onPress: () => void;
}

export default function BusinessCard({ business, onPress }: Props) {
    return (
        <TouchableOpacity
            style={styles.card}
            onPress={onPress}
            activeOpacity={0.75}
        >
            <View style={styles.emojiContainer}>
                <Text style={styles.emoji}>{business.emoji}</Text>
            </View>

            <View style={styles.info}>
                <Text style={styles.name}>{business.name}</Text>

                <Text style={styles.category}>{business.category}</Text>

                <Text style={styles.description} numberOfLines={2}>
                    {business.description}
                </Text>

                <Text style={styles.address}>
                    📍 {business.address}
                </Text>
            </View>

            <Text style={styles.rating}>⭐ {business.rating}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: colors.white,
        marginHorizontal: 18,
        marginBottom: 13,
        padding: 15,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: colors.border,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    emojiContainer: {
        width: 65,
        height: 65,
        backgroundColor: colors.background,
        borderRadius: 13,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emoji: {
        fontSize: 32,
    },
    info: {
        flex: 1,
    },
    name: {
        fontSize: 16,
        fontWeight: 'bold',
        color: colors.text,
    },
    category: {
        fontSize: 12,
        color: colors.primary,
        fontWeight: 'bold',
        marginTop: 3,
    },
    description: {
        fontSize: 12,
        color: colors.muted,
        marginTop: 5,
    },
    address: {
        fontSize: 11,
        color: colors.muted,
        marginTop: 5,
    },
    rating: {
        fontSize: 12,
        fontWeight: 'bold',
        color: colors.text,
    },
});


import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    Image,
    StyleSheet,
    TouchableOpacity,
    StatusBar,
    ScrollView,
    Alert,
} from 'react-native';

import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import colors from '../constants/colors';
import BusinessMap from '../components/BusinessMap';
import { saveBusiness } from '../services/businessStorage';
import * as ImagePicker from 'expo-image-picker';

type Props = NativeStackScreenProps<
    RootStackParamList,
    'PublishBusiness'
>;

const categories = [
    'Comida',
    'Servicios',
    'Moda',
    'Belleza',
    'Tecnología',
    'Hogar',
    'Educación',
    'Salud',
    'Arte y manualidades',
    'Otros',
];

export default function PublishBusinessScreen({
    navigation,
}: Props) {
    const [name, setName] = useState('');
    const [category, setCategory] = useState('');
    const [description, setDescription] = useState('');
    const [address, setAddress] = useState('');
    const [imageUris, setImageUris] = useState<string[]>([]);

    const MAX_PHOTOS = 5;

    const [location, setLocation] = useState<{
        latitude: number;
        longitude: number;
    } | null>(null);



    const pickImages = async () => {
        try {
            if (imageUris.length >= MAX_PHOTOS) {
                Alert.alert(
                    'Límite alcanzado',
                    `Solo puedes agregar ${MAX_PHOTOS} fotografías.`
                );
                return;
            }

            const permission =
                await ImagePicker.requestMediaLibraryPermissionsAsync();

            if (!permission.granted) {
                Alert.alert(
                    'Permiso necesario',
                    'Necesitamos acceso a tu galería para seleccionar fotografías.'
                );
                return;
            }

            const result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ['images'],
                allowsMultipleSelection: true,
                selectionLimit: MAX_PHOTOS - imageUris.length,
                quality: 0.8,
            });

            if (!result.canceled) {
                const newUris = result.assets.map((asset) => asset.uri);

                setImageUris((previous) =>
                    [...previous, ...newUris].slice(0, MAX_PHOTOS)
                );
            }
        } catch (error) {
            Alert.alert('Error', 'No fue posible abrir la galería.');
        }
    };

    const takePhoto = async () => {
        try {
            if (imageUris.length >= MAX_PHOTOS) {
                Alert.alert(
                    'Límite alcanzado',
                    `Solo puedes agregar ${MAX_PHOTOS} fotografías.`
                );
                return;
            }

            const permission =
                await ImagePicker.requestCameraPermissionsAsync();

            if (!permission.granted) {
                Alert.alert(
                    'Permiso necesario',
                    'Necesitamos acceso a la cámara para tomar fotografías.'
                );
                return;
            }

            const result = await ImagePicker.launchCameraAsync({
                mediaTypes: ['images'],
                allowsEditing: true,
                aspect: [4, 3],
                quality: 0.8,
            });

            if (!result.canceled && result.assets.length > 0) {
                setImageUris((previous) =>
                    [...previous, result.assets[0].uri].slice(0, MAX_PHOTOS)
                );
            }
        } catch (error) {
            Alert.alert('Error', 'No fue posible abrir la cámara.');
        }
    };

    const removePhoto = (uri: string) => {
        setImageUris((previous) =>
            previous.filter((image) => image !== uri)
        );
    };



    const handleContinue = async () => {
        if (!name.trim()) {
            Alert.alert('Campo requerido', 'Ingresa el nombre del negocio.');
            return;
        }

        if (!category) {
            Alert.alert('Campo requerido', 'Selecciona una categoría.');
            return;
        }

        if (!description.trim()) {
            Alert.alert('Campo requerido', 'Escribe una descripción del negocio.');
            return;
        }

        if (!address.trim()) {
            Alert.alert('Campo requerido', 'Ingresa la dirección del negocio.');
            return;
        }

        if (!location) {
            Alert.alert(
                'Ubicación requerida',
                'Selecciona la ubicación de tu negocio en el mapa.'
            );
            return;
        }

        try {
            const newBusiness = {
                id: Date.now().toString(),
                name: name.trim(),
                category,
                description: description.trim(),
                address: address.trim(),
                rating: 0,
                emoji: '🏪',
                latitude: location.latitude,
                longitude: location.longitude,
                images: imageUris,
            };

            const saved = await saveBusiness(newBusiness);

            if (saved) {
                // Limpiar los campos del formulario
                setName('');
                setCategory('');
                setDescription('');
                setAddress('');
                setImageUris([]);
                setLocation(null);

                // Mostrar confirmación
                Alert.alert(
                    '¡Negocio guardado!',
                    'El negocio se ha publicado correctamente.',
                    [
                        {
                            text: 'Aceptar',
                            onPress: () => navigation.goBack(),
                        },
                    ]
                );
            } else {
                Alert.alert(
                    'Error',
                    'No fue posible guardar el negocio. Inténtalo nuevamente.'
                );
            }
        } catch (error) {
            Alert.alert(
                'Error',
                'Ocurrió un problema al registrar el negocio.'
            );
        }

    };

    return (
        <View style={styles.container}>
            <StatusBar
                backgroundColor={colors.background}
                barStyle="dark-content"
            />

            <View style={styles.header}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <Text style={styles.backText}>‹ Volver</Text>
                </TouchableOpacity>

                <Text style={styles.title}>Publicar negocio</Text>
            </View>

            <ScrollView
                contentContainerStyle={styles.content}
                keyboardShouldPersistTaps="handled"
            >
                <Text style={styles.emoji}>🏪</Text>

                <Text style={styles.heading}>
                    Cuéntanos sobre tu negocio
                </Text>

                <Text style={styles.description}>
                    Completa estos datos para que las personas puedan conocer tu
                    emprendimiento.
                </Text>

                {/* Nombre del negocio */}
                <Text style={styles.label}>Nombre del negocio *</Text>

                <TextInput
                    style={styles.input}
                    placeholder="Ej. Panadería La Esquina"
                    placeholderTextColor="#999"
                    value={name}
                    onChangeText={setName}
                    maxLength={60}
                />

                {/* Categoría */}
                <Text style={styles.label}>Categoría *</Text>

                <View style={styles.categoriesContainer}>
                    {categories.map((item) => (
                        <TouchableOpacity
                            key={item}
                            style={[
                                styles.categoryButton,
                                category === item && styles.categorySelected,
                            ]}
                            onPress={() => setCategory(item)}
                            activeOpacity={0.8}
                        >
                            <Text
                                style={[
                                    styles.categoryText,
                                    category === item && styles.categoryTextSelected,
                                ]}
                            >
                                {item}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Descripción */}
                <Text style={styles.label}>Descripción *</Text>

                <TextInput
                    style={[styles.input, styles.descriptionInput]}
                    placeholder="Describe los productos o servicios que ofreces..."
                    placeholderTextColor="#999"
                    value={description}
                    onChangeText={setDescription}
                    multiline
                    textAlignVertical="top"
                    maxLength={300}
                />

                <Text style={styles.counter}>
                    {description.length}/300 caracteres
                </Text>


                {/* Fotografía del negocio */}

                {/* Fotografías del negocio */}
                <Text style={styles.label}>
                    Fotografías del negocio
                </Text>

                <Text style={styles.mapDescription}>
                    Muestra tu local, productos o servicios. Puedes agregar hasta 5 fotografías.
                </Text>

                <View style={styles.photosContainer}>
                    {imageUris.map((uri, index) => (
                        <View key={`${uri}-${index}`} style={styles.photoWrapper}>
                            <Image
                                source={{ uri }}
                                style={styles.photoPreview}
                                resizeMode="cover"
                            />

                            <TouchableOpacity
                                style={styles.removePhotoButton}
                                onPress={() => removePhoto(uri)}
                            >
                                <Text style={styles.removePhotoText}>×</Text>
                            </TouchableOpacity>
                        </View>
                    ))}
                </View>

                {imageUris.length < MAX_PHOTOS && (
                    <View style={styles.photoButtons}>
                        <TouchableOpacity
                            style={styles.imageButton}
                            onPress={pickImages}
                            activeOpacity={0.8}
                        >
                            <Text style={styles.imageButtonText}>
                                🖼️ Galería
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.imageButton}
                            onPress={takePhoto}
                            activeOpacity={0.8}
                        >
                            <Text style={styles.imageButtonText}>
                                📷 Tomar foto
                            </Text>
                        </TouchableOpacity>
                    </View>
                )}

                <Text style={styles.photoCounter}>
                    {imageUris.length} de {MAX_PHOTOS} fotografías seleccionadas
                </Text>



                {/* Dirección */}
                <Text style={styles.label}>Dirección del negocio *</Text>

                <TextInput
                    style={styles.input}
                    placeholder="Ej. Calle 10 # 15-20, barrio Centro"
                    placeholderTextColor="#999"
                    value={address}
                    onChangeText={setAddress}
                    maxLength={120}
                />

                {/* Ubicación en el mapa */}
                <Text style={styles.label}>Ubicación en el mapa *</Text>

                <Text style={styles.mapDescription}>
                    Toca el mapa para marcar dónde se encuentra tu negocio.
                    También puedes mover el marcador para ajustar la ubicación.
                </Text>

                <BusinessMap
                    businesses={[]}
                    selectable={true}
                    selectedLocation={location}
                    onLocationSelect={setLocation}
                />

                {location && (
                    <View style={styles.coordinates}>
                        <Text style={styles.coordinatesText}>
                            📍 Ubicación seleccionada
                        </Text>

                        <Text style={styles.coordinatesValue}>
                            Latitud: {location.latitude.toFixed(6)}
                        </Text>

                        <Text style={styles.coordinatesValue}>
                            Longitud: {location.longitude.toFixed(6)}
                        </Text>
                    </View>
                )}


                {/* Continuar */}
                <TouchableOpacity
                    style={styles.button}
                    onPress={handleContinue}
                    activeOpacity={0.8}
                >
                    <Text style={styles.buttonText}>
                        Continuar
                    </Text>
                </TouchableOpacity>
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
        padding: 18,
        paddingBottom: 12,
    },
    backButton: {
        marginBottom: 12,
    },
    backText: {
        color: colors.primary,
        fontSize: 16,
        fontWeight: '600',
    },
    title: {
        fontSize: 23,
        fontWeight: 'bold',
        color: '#222',
    },
    content: {
        padding: 20,
        paddingBottom: 40,
    },
    emoji: {
        fontSize: 42,
        textAlign: 'center',
        marginBottom: 10,
    },
    heading: {
        fontSize: 21,
        fontWeight: 'bold',
        textAlign: 'center',
        color: '#222',
        marginBottom: 8,
    },
    description: {
        fontSize: 14,
        color: '#666',
        textAlign: 'center',
        lineHeight: 21,
        marginBottom: 25,
    },
    label: {
        fontSize: 15,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 9,
        marginTop: 15,
    },
    input: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#DDDDDD',
        borderRadius: 10,
        padding: 14,
        fontSize: 15,
        color: '#222',
    },
    categoriesContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 9,
    },
    categoryButton: {
        paddingVertical: 10,
        paddingHorizontal: 13,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#DDDDDD',
        backgroundColor: '#FFFFFF',
    },
    categorySelected: {
        backgroundColor: colors.primary,
        borderColor: colors.primary,
    },
    categoryText: {
        color: '#444',
        fontSize: 13,
    },
    categoryTextSelected: {
        color: '#FFFFFF',
        fontWeight: 'bold',
    },
    descriptionInput: {
        height: 120,
    },
    counter: {
        textAlign: 'right',
        color: '#888',
        fontSize: 12,
        marginTop: 5,
    },
    button: {
        backgroundColor: colors.primary,
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 28,
    },
    buttonText: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        fontSize: 16,
    },
    mapDescription: {
        fontSize: 13,
        color: '#666',
        lineHeight: 20,
        marginBottom: 12,
    },

    coordinates: {
        backgroundColor: '#E8F5F3',
        padding: 12,
        borderRadius: 10,
        marginTop: 12,
    },

    coordinatesText: {
        fontWeight: 'bold',
        color: '#159B8E',
        marginBottom: 6,
    },

    coordinatesValue: {
        fontSize: 12,
        color: '#555',
        marginTop: 3,
    },
    //! styles for image picker
    imagePreview: {
        width: '100%',
        height: 200,
        borderRadius: 12,
        marginBottom: 12,
        backgroundColor: '#EEEEEE',
    },

    imageButton: {
        backgroundColor: '#E8F5F3',
        borderWidth: 1,
        borderColor: '#159B8E',
        borderRadius: 10,
        padding: 14,
        alignItems: 'center',
    },

    imageButtonText: {
        color: '#159B8E',
        fontWeight: 'bold',
        fontSize: 15,
    },
    //photos container

    photosContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
        marginBottom: 15,
    },

    photoWrapper: {
        width: 100,
        height: 100,
        position: 'relative',
    },

    photoPreview: {
        width: '100%',
        height: '100%',
        borderRadius: 10,
        backgroundColor: '#EEEEEE',
    },

    removePhotoButton: {
        position: 'absolute',
        top: -7,
        right: -7,
        width: 25,
        height: 25,
        borderRadius: 15,
        backgroundColor: '#E74C3C',
        justifyContent: 'center',
        alignItems: 'center',
    },

    removePhotoText: {
        color: '#FFFFFF',
        fontSize: 20,
        fontWeight: 'bold',
        lineHeight: 23,
    },

    photoButtons: {
        flexDirection: 'row',
        gap: 10,
    },

    photoCounter: {
        color: '#888888',
        fontSize: 12,
        marginTop: 10,
        textAlign: 'right',
    },

});

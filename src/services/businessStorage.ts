
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Business } from '../data/businesses';

const STORAGE_KEY = '@wondeir_businesses';

// Obtener todos los negocios guardados
export const getBusinesses = async (): Promise<Business[]> => {
    try {
        const storedBusinesses = await AsyncStorage.getItem(STORAGE_KEY);

        if (storedBusinesses) {
            return JSON.parse(storedBusinesses) as Business[];
        }

        return [];
    } catch (error) {
        console.error('Error al obtener los negocios:', error);
        return [];
    }
};

// Guardar un nuevo negocio
export const saveBusiness = async (
    business: Business
): Promise<boolean> => {
    try {
        const businesses = await getBusinesses();

        const updatedBusinesses = [...businesses, business];

        await AsyncStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(updatedBusinesses)
        );

        return true;
    } catch (error) {
        console.error('Error al guardar el negocio:', error);
        return false;
    }
};


import { Business } from '../data/businesses';

export type RootStackParamList = {
    Home: undefined;
    BusinessDetail: {
        business: Business;
        PublishBusiness: undefined;
    };
};

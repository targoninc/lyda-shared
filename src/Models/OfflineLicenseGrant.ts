import {OfflineKeyAlgorithm} from "../Enums/OfflineKeyAlgorithm.ts";
import {OfflineLicense} from "./OfflineLicense.ts";

export interface OfflineLicenseGrant {
    license: OfflineLicense;
    wrapped_key: string;
    key_algorithm: OfflineKeyAlgorithm;
}
import {OfflineKeyAlgorithm} from "../Enums/OfflineKeyAlgorithm.ts";
import {OfflineLicense} from "./OfflineLicense.ts";
import {OfflineLicenseClaims} from "./OfflineLicenseClaims.ts";

export interface OfflineLicenseGrant {
    license: OfflineLicense;
    claims: OfflineLicenseClaims;
    token: string;
    wrapped_key: string;
    key_algorithm: OfflineKeyAlgorithm;
}

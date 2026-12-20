import {OfflineLicense} from "./OfflineLicense.ts";
import {OfflineLicenseClaims} from "./OfflineLicenseClaims.ts";

export interface OfflineLicenseGrant {
    license: OfflineLicense;
    claims: OfflineLicenseClaims;
    token: string;
    content_key: string;
}

import {OfflineDownloadQuality} from "../Enums/OfflineDownloadQuality.ts";

export interface OfflineLicenseClaims {
    lid: string;
    uid: number;
    did: string;
    tid: number;
    q: OfflineDownloadQuality;
    v: number;
    iat: number;
    exp: number;
}

import {OfflineDownloadQuality} from "../Enums/OfflineDownloadQuality.ts";

export interface CreateOfflineLicenseRequest {
    deviceId: string;
    trackId: number;
    quality?: OfflineDownloadQuality;
}

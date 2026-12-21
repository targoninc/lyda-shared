import {OfflinePlatform} from "../Enums/OfflinePlatform.ts";

export interface RegisterOfflineDeviceRequest {
    id?: string;
    name: string;
    platform: OfflinePlatform;
    publicKey: string;
}

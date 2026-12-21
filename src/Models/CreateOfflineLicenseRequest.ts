import {StreamingQuality} from "../Enums/StreamingQuality.ts";

export interface CreateOfflineLicenseRequest {
    deviceId: string;
    trackId: number;
    quality?: StreamingQuality;
}

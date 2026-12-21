import {StreamingQuality} from "../Enums/StreamingQuality.ts";

export interface OfflineLicense {
    id: string;
    user_id: number;
    device_id: string;
    track_id: number;
    quality: StreamingQuality;
    version: number;
    key_version: number;
    expires_at: Date;
    revoked_at: Date | null;
    created_at: Date;
}

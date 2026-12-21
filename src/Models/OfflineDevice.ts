import {OfflinePlatform} from "../Enums/OfflinePlatform.ts";

export interface OfflineDevice {
    id: string;
    user_id: number;
    name: string;
    platform: OfflinePlatform;
    public_key: string;
    created_at: Date;
    last_seen_at: Date;
    revoked_at: Date | null;
}

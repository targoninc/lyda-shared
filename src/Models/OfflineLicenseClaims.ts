import {StreamingQuality} from "../Enums/StreamingQuality.ts";

export interface OfflineLicenseClaims {
    lid: string;
    uid: number;
    did: string;
    tid: number;
    q: StreamingQuality;
    v: number;
    kv: number;
    kid: string;
    iat: number;
    exp: number;
}

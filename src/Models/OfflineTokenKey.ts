import {OfflineTokenAlgorithm} from "../Enums/OfflineTokenAlgorithm.ts";

export interface OfflineTokenKey {
    kid: string;
    algorithm: OfflineTokenAlgorithm;
    public_key: string;
}

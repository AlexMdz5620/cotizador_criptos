import { z } from 'zod';
import { CryptocurrencyResponseSquema, CurrencySquema, PairSchema, CryptoPriceSchema } from '../schema/crytpto-schema';

export type Currency = z.infer<typeof CurrencySquema>;
export type Cryptocurrency = z.infer<typeof CryptocurrencyResponseSquema>
export type Pair = z.infer<typeof PairSchema>;
export type CryptoPrice = z.infer<typeof CryptoPriceSchema>;
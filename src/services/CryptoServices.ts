import axios from "axios";
import { CryptocurrenciesResponseSquema, CryptoPriceSchema } from "../schema/crytpto-schema";
import type { Pair } from "../types";

export async function getCryptos() {
    const url = 'https://min-api.cryptocompare.com/data/top/mktcapfull?limit=20&tsym=USD'
    const { data: { Data } } = await axios(url);
    const res = CryptocurrenciesResponseSquema.safeParse(Data);

    if (res.success) {
        return res.data;
    };
}

export async function fetchCurrentCryptoPrice(pair: Pair) {
    const { cryptocurrency, currency } = pair;
    const url = `https://min-api.cryptocompare.com/data/pricemultifull?fsyms=${cryptocurrency}&tsyms=${currency}`;

    const { data: { DISPLAY } } = await axios(url);

    const res = CryptoPriceSchema.safeParse(DISPLAY[cryptocurrency][currency]);

    if (res.success) return res.data;
}
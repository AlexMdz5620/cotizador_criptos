import { useMemo } from "react";
import { useCryptoStore } from "../store"
import Spinner from "./Spinner";


export default function CryptoPriceDisplay() {
    const res = useCryptoStore(store => store.res);
    const loading = useCryptoStore(store => store.loading);
    const hasRes = useMemo(() => !Object.values(res).includes(''), [res])

    return (
        <div className="result-wrapper">
            {loading
                ? <Spinner />
                : hasRes && (
                    <>
                        <h2>Cotización</h2>
                        <div className="result">
                            <img
                                src={`https://cryptocompare.com/${res.IMAGEURL}`}
                                alt="Imagen Cryptomoneda"
                            />
                            <div>
                                <p>El precio es de: <span>{res.PRICE}</span></p>
                                <p>Precio más alto: <span>{res.HIGHDAY}</span></p>
                                <p>Precio más bajo: <span>{res.LOWDAY}</span></p>
                                <p>Variación últimas 24 horas: <span>{res.CHANGEPCT24HOUR}</span></p>
                                <p>Última actualización: <span>{res.LASTUPDATE}</span></p>
                            </div>
                        </div>
                    </>
                )}
        </div>
    )
}

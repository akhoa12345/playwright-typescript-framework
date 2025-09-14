import cryptoJs from "crypto-js";


export default class CommonUtils {
    private secretKey: string;

    /**
     * Initializing secret key
     */
    constructor() {
        if(process.env.SECRET_KEY) {
            this.secretKey = process.env.SECRET_KEY;
        } else {
            throw new Error("Please provide Secret Key while starting execution.");
        }
    }

    /**
     * Provide encrypted data from string
     * @param data 
     * @returns encryptedData
     */
    public encryptData(data: string) {
        const encryptedData = cryptoJs.AES.encrypt(data, this.secretKey).toString();
        console.log(encryptedData);
        return encryptedData;
    }

    /**
     * Provide decrypted data in string format
     * @param encryptedData 
     * @returns decryptedData
     */
    public decryptData(encryptedData: string) {
        const decryptedData = cryptoJs.AES.decrypt(encryptedData, this.secretKey).toString(cryptoJs.enc.Utf8);
        return decryptedData
    }

}
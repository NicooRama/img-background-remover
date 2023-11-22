import axios, {AxiosResponse} from 'axios';
import * as fs from "fs";

export const removeBackground = async (base64Image: string): Promise<string> => {
    const response: AxiosResponse<{result: string}> = await axios.post('https://backend.zyro.com/v1/ai/remove-background', {image: base64Image});
    return response.data.result;
}

export const readFileInBase64 = (path: string): string => {
    return fs.readFileSync(path, {encoding: 'base64'});
}

export const saveBase64ToFile = (base64: string, path: string) => {
    let buff = Buffer.from(base64.split(/,(.+)/)[1], 'base64');
    fs.writeFileSync(path, buff);
}

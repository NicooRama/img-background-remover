import {readFileInBase64, removeBackground, saveBase64ToFile} from "./imageUtils.service";

const main = async () => {
    const imageBase64 = readFileInBase64('./src/prueba.jpg');
    const transformedImage = await removeBackground(imageBase64);
    saveBase64ToFile(transformedImage, './src/prueba_processed.jpg');
}

main();

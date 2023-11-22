import {readFileInBase64, removeBackground, saveBase64ToFile} from "./imageUtils.service";
import {createFolder, listFiles, listFolders} from "./file.service";

const removeBackgroundFromImage = async () => {
    const imageBase64 = readFileInBase64('./src/prueba.jpg');
    const transformedImage = await removeBackground(imageBase64);
    saveBase64ToFile(transformedImage, './src/prueba_processed.jpg');
}

const sleep = (seconds: number) => {
    return new Promise(resolve => setTimeout(resolve, seconds * 1000));
}

const removeBackgroundFromImages = async () => {
    const folders: string[] = listFolders('./images');
    createFolder('./images_processed');
    for (const folder of folders) {
        const images: string[] = listFiles(`./images/${folder}`);
        for (const image of images) {
            console.log(`Reading image ${image}`);
            const imageBase64 = readFileInBase64(`./images/${folder}/${image}`);
            console.log('Removing background')
            const transformedImage = await removeBackground(imageBase64);
            createFolder(`./images_processed/${folder}`);
            saveBase64ToFile(transformedImage, `./images_processed/${folder}/${image.split('.')[0]}_processed.jpg`);
            console.log('Image processed successfully');
            await sleep(1);
        }
    }
}

removeBackgroundFromImages();

import {readFileInBase64, removeBackground, saveBase64ToFile} from "./imageUtils.service";
import {listFiles, listFolders} from "./file.service";

const removeBackgroundFromImage = async (path: string) => {
    const imageBase64 = readFileInBase64(path);
    const transformedImage = await removeBackground(imageBase64);
    saveBase64ToFile(transformedImage, path.replace('.jpg', '_processed.jpg'));
}

const files = listFiles('./images');

files.forEach(async (file) => {
    await removeBackgroundFromImage(file);
});



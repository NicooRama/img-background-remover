import * as fs from 'fs';
import * as path from 'path';

export const createFolder = (dirPath: string) => {
    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath);
    }
}

export const listFolders = (dirPath: string) => {
    return fs.readdirSync(dirPath)
        .map(file => path.join(dirPath, file))
        .filter(path => fs.statSync(path).isDirectory())
        // only windows?
        .map(folder => folder.split('\\').pop());
}

export const listFiles = (dirPath: string) => {
    return fs.readdirSync(dirPath)
        .map(file => path.join(dirPath, file))
        .filter(path => fs.statSync(path).isFile())
        // only windows?
        .map(folder => folder.split('\\').pop());
}

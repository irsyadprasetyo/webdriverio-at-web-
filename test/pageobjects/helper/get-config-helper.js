import fs from 'fs';
import 'dotenv/config';
import yaml from 'js-yaml';
import path from 'path';

export function getConfigData(key) {
  try {
    // Get the target and construct the path in one line
    const filePath = path.resolve(process.cwd(), `config/data-target-${process.env.ENV}.yml`);

    const data = yaml.load(fs.readFileSync(filePath, 'utf8'));
    return data[key];
  } catch (e) {
    // Make the error message more specific to the issue
    console.error(`Error processing config data for key '${key}': ${e.message}`);
    throw e;
  }
}
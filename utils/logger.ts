import fs from 'fs';

export class Logger {
  static log(file: string, message: string) {
    fs.appendFileSync(`reports/logs/${file}`, message + '\n');
  }
}
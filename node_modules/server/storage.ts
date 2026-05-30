import { DiagramData } from '../shared/schema';
import fs from 'fs/promises';
import path from 'path';

const STORAGE_DIR = path.join(__dirname, '../data');

export class DiagramStorage {
  private async ensureStorageDir() {
    try {
      await fs.access(STORAGE_DIR);
    } catch {
      await fs.mkdir(STORAGE_DIR, { recursive: true });
    }
  }

  async saveDiagram(diagram: DiagramData): Promise<void> {
    await this.ensureStorageDir();
    const filePath = path.join(STORAGE_DIR, `${diagram.name}.json`);
    await fs.writeFile(filePath, JSON.stringify(diagram, null, 2));
  }

  async loadDiagram(name: string): Promise<DiagramData | null> {
    try {
      const filePath = path.join(STORAGE_DIR, `${name}.json`);
      const content = await fs.readFile(filePath, 'utf-8');
      return JSON.parse(content) as DiagramData;
    } catch {
      return null;
    }
  }

  async listDiagrams(): Promise<string[]> {
    await this.ensureStorageDir();
    const files = await fs.readdir(STORAGE_DIR);
    return files
      .filter(file => file.endsWith('.json'))
      .map(file => file.replace('.json', ''));
  }
} 
import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { Pool } from 'pg';
import { CreateMenuDTO, Menu, UpdateMenuDTO } from './types/menu.type';

@Injectable()
export class MenusService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool({
      connectionString: process.env.DATABASE_URL,
    });
  }

  async findAll(): Promise<Menu[]> {
    try {
      const result = await this.pool.query<Menu>(
        `SELECT id, label, slug, parent_id, depth, is_leaf
         FROM menus
         ORDER BY depth, label`,
      );
      return result.rows;
    } catch (err) {
      throw new InternalServerErrorException((err as Error).message);
    }
  }

  async create(data: CreateMenuDTO): Promise<Menu> {
    try {
      const result = await this.pool.query<Menu>(
        `INSERT INTO menus (label, slug, parent_id, depth, is_leaf)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING id, label, slug, parent_id, depth, is_leaf`,
        [
          data.label,
          data.slug ?? null,
          data.parent_id ?? null,
          data.depth ?? 0,
          data.is_leaf ?? false,
        ],
      );
      return result.rows[0];
    } catch (err) {
      throw new InternalServerErrorException((err as Error).message);
    }
  }

  async update(id: string, data: UpdateMenuDTO): Promise<Menu> {
    try {
      const fields: string[] = [];
      const values: unknown[] = [];
      let idx = 1;

      if (data.label !== undefined) {
        fields.push(`label = $${idx++}`);
        values.push(data.label);
      }
      if (data.slug !== undefined) {
        fields.push(`slug = $${idx++}`);
        values.push(data.slug);
      }
      if (data.parent_id !== undefined) {
        fields.push(`parent_id = $${idx++}`);
        values.push(data.parent_id);
      }
      if (data.depth !== undefined) {
        fields.push(`depth = $${idx++}`);
        values.push(data.depth);
      }
      if (data.is_leaf !== undefined) {
        fields.push(`is_leaf = $${idx++}`);
        values.push(data.is_leaf);
      }

      if (!fields.length) {
        throw new InternalServerErrorException('No fields provided for update');
      }

      values.push(id);

      const result = await this.pool.query<Menu>(
        `UPDATE menus
         SET ${fields.join(', ')}
         WHERE id = $${idx}
         RETURNING id, label, slug, parent_id, depth, is_leaf`,
        values,
      );

      if (result.rows.length === 0) {
        throw new NotFoundException(`Menu with id ${id} not found`);
      }

      return result.rows[0];
    } catch (err) {
      throw new InternalServerErrorException((err as Error).message);
    }
  }
}

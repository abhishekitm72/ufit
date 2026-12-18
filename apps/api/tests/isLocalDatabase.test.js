import { describe, expect, it } from 'vitest';
import { isLocalDatabase } from '../src/database/isLocalDatabase.js';

describe('isLocalDatabase', () => {
  it.each([
    'mongodb://127.0.0.1:27017/ufit',
    'mongodb://localhost/ufit',
    'mongodb://user:pass@localhost:27017/ufit?authSource=admin',
    'mongodb://[::1]:27017/ufit',
    'mongodb://localhost:27017,127.0.0.1:27018/ufit?replicaSet=rs0',
  ])('accepts %s', (uri) => {
    expect(isLocalDatabase(uri)).toBe(true);
  });

  it.each([
    'mongodb+srv://user:pass@cluster0.abcde.mongodb.net/ufit',
    'mongodb://db.example.com:27017/ufit',
    'mongodb://localhost:27017,db.example.com:27017/ufit',
    'mongodb://localhost.example.com/ufit',
    'not a uri',
  ])('rejects %s', (uri) => {
    expect(isLocalDatabase(uri)).toBe(false);
  });
});

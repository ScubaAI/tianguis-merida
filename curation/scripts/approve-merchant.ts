#!/usr/bin/env ts-node

/**
 * Tianguis Bitcoin Mérida - Approve Merchant Script
 * 
 * Este script aprueba un merchant y lo agrega a la lista curada.
 * 
 * Uso:
 *   npx ts-node curation/scripts/approve-merchant.ts <npub> <name> <description> <location> <categories>
 * 
 * Ejemplo:
 *   npx ts-node curation/scripts/approve-merchant.ts \
 *     npub1abc123def456ghi789jkl012mno345pqr678stu901vwx234yz567 \
 *     "Tacos Don Juan" \
 *     "Tacos auténticos estilo Yucateco" \
 *     "Mérida Centro" \
 *     "comida,antojitos"
 */

import * as fs from 'fs';
import * as path from 'path';

// Types
interface Merchant {
  npub: string;
  name: string;
  description: string;
  location: string;
  categories: string[];
  addedAt: string;
  verified: boolean;
  active: boolean;
}

interface CuratedMerchants {
  version: string;
  lastUpdated: string;
  description: string;
  merchants: Merchant[];
}

// Configuration
const CURATED_MERCHANTS_PATH = path.join(__dirname, '..', 'curated-merchants.json');

// Functions
function validateNpub(npub: string): boolean {
  return npub.startsWith('npub1') && npub.length === 63;
}

function loadCuratedMerchants(): CuratedMerchants {
  try {
    const data = fs.readFileSync(CURATED_MERCHANTS_PATH, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('❌ Error loading curated merchants:', error);
    process.exit(1);
  }
}

function saveCuratedMerchants(data: CuratedMerchants): void {
  try {
    fs.writeFileSync(CURATED_MERCHANTS_PATH, JSON.stringify(data, null, 2));
    console.log('✅ Curated merchants saved');
  } catch (error) {
    console.error('❌ Error saving curated merchants:', error);
    process.exit(1);
  }
}

function merchantExists(npub: string, merchants: Merchant[]): boolean {
  return merchants.some(m => m.npub === npub);
}

function addMerchant(
  npub: string,
  name: string,
  description: string,
  location: string,
  categories: string[]
): void {
  // Validate npub
  if (!validateNpub(npub)) {
    console.error('❌ Invalid npub format');
    process.exit(1);
  }

  // Load curated merchants
  const data = loadCuratedMerchants();

  // Check if merchant already exists
  if (merchantExists(npub, data.merchants)) {
    console.error('❌ Merchant already exists in curated list');
    process.exit(1);
  }

  // Create new merchant
  const newMerchant: Merchant = {
    npub,
    name,
    description,
    location,
    categories: categories.split(',').map(c => c.trim()),
    addedAt: new Date().toISOString(),
    verified: true,
    active: true
  };

  // Add merchant to list
  data.merchants.push(newMerchant);
  data.lastUpdated = new Date().toISOString();

  // Save updated list
  saveCuratedMerchants(data);

  // Print success message
  console.log('');
  console.log('==========================================');
  console.log('✅ Merchant approved successfully!');
  console.log('==========================================');
  console.log('');
  console.log(`npub: ${npub}`);
  console.log(`name: ${name}`);
  console.log(`description: ${description}`);
  console.log(`location: ${location}`);
  console.log(`categories: ${categories}`);
  console.log('');
  console.log('==========================================');
}

// Main
function main(): void {
  const args = process.argv.slice(2);

  if (args.length < 5) {
    console.log('Usage: npx ts-node approve-merchant.ts <npub> <name> <description> <location> <categories>');
    console.log('');
    console.log('Example:');
    console.log('  npx ts-node approve-merchant.ts \\');
    console.log('    npub1abc123def456ghi789jkl012mno345pqr678stu901vwx234yz567 \\');
    console.log('    "Tacos Don Juan" \\');
    console.log('    "Tacos auténticos estilo Yucateco" \\');
    console.log('    "Mérida Centro" \\');
    console.log('    "comida,antojitos"');
    process.exit(1);
  }

  const [npub, name, description, location, categories] = args;

  addMerchant(npub, name, description, location, categories);
}

// Run
main();

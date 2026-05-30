import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rootDir = path.resolve(__dirname, '..');

console.log('----------------------------------------------------');
console.log('🚀 Assembling unified showcase deployment...');
console.log('----------------------------------------------------');

try {
  // 1. Copy Showcase 1
  const src1Dir = path.join(rootDir, '1', 'dist');
  const dest1Dir = path.join(rootDir, 'dist', '1');

  if (fs.existsSync(src1Dir)) {
    fs.mkdirSync(dest1Dir, { recursive: true });
    console.log(`📂 Copying compiled showcase 1 from: "${src1Dir}"`);
    console.log(`➡️  To deployment subdirectory: "${dest1Dir}"`);
    fs.cpSync(src1Dir, dest1Dir, { recursive: true });
    console.log(`✨ Successfully integrated showcase 1!`);
  } else {
    console.warn(`⚠️ Warning: Showcase 1 build directory not found at ${src1Dir}`);
  }
  console.log('----------------------------------------------------');

  // 2. Copy Showcase 2
  const src2Dir = path.join(rootDir, '2', 'dist');
  const dest2Dir = path.join(rootDir, 'dist', '2');

  if (fs.existsSync(src2Dir)) {
    fs.mkdirSync(dest2Dir, { recursive: true });
    console.log(`📂 Copying compiled showcase 2 from: "${src2Dir}"`);
    console.log(`➡️  To deployment subdirectory: "${dest2Dir}"`);
    fs.cpSync(src2Dir, dest2Dir, { recursive: true });
    console.log(`✨ Successfully integrated showcase 2!`);
  } else {
    console.warn(`⚠️ Warning: Showcase 2 build directory not found at ${src2Dir}`);
  }
  console.log('----------------------------------------------------');

  // 3. Copy Showcase 3
  const src3Dir = path.join(rootDir, '3', 'dist');
  const dest3Dir = path.join(rootDir, 'dist', '3');

  if (fs.existsSync(src3Dir)) {
    fs.mkdirSync(dest3Dir, { recursive: true });
    console.log(`📂 Copying compiled showcase 3 from: "${src3Dir}"`);
    console.log(`➡️  To deployment subdirectory: "${dest3Dir}"`);
    fs.cpSync(src3Dir, dest3Dir, { recursive: true });
    console.log(`✨ Successfully integrated showcase 3!`);
  } else {
    console.warn(`⚠️ Warning: Showcase 3 build directory not found at ${src3Dir}`);
  }
  console.log('----------------------------------------------------');

  // 4. Copy Showcase 4
  const src4Dir = path.join(rootDir, '4', 'dist');
  const dest4Dir = path.join(rootDir, 'dist', '4');

  if (fs.existsSync(src4Dir)) {
    fs.mkdirSync(dest4Dir, { recursive: true });
    console.log(`📂 Copying compiled showcase 4 from: "${src4Dir}"`);
    console.log(`➡️  To deployment subdirectory: "${dest4Dir}"`);
    fs.cpSync(src4Dir, dest4Dir, { recursive: true });
    console.log(`✨ Successfully integrated showcase 4!`);
  } else {
    console.warn(`⚠️ Warning: Showcase 4 build directory not found at ${src4Dir}`);
  }
  console.log('----------------------------------------------------');

  // 5. Copy Showcase 5
  const src5Dir = path.join(rootDir, '5', 'dist');
  const dest5Dir = path.join(rootDir, 'dist', '5');

  if (fs.existsSync(src5Dir)) {
    fs.mkdirSync(dest5Dir, { recursive: true });
    console.log(`📂 Copying compiled showcase 5 from: "${src5Dir}"`);
    console.log(`➡️  To deployment subdirectory: "${dest5Dir}"`);
    fs.cpSync(src5Dir, dest5Dir, { recursive: true });
    console.log(`✨ Successfully integrated showcase 5!`);
  } else {
    console.warn(`⚠️ Warning: Showcase 5 build directory not found at ${src5Dir}`);
  }
  console.log('----------------------------------------------------');

  // 6. Copy Showcase 6
  const src6Dir = path.join(rootDir, '6', 'dist');
  const dest6Dir = path.join(rootDir, 'dist', '6');

  if (fs.existsSync(src6Dir)) {
    fs.mkdirSync(dest6Dir, { recursive: true });
    console.log(`📂 Copying compiled showcase 6 from: "${src6Dir}"`);
    console.log(`➡️  To deployment subdirectory: "${dest6Dir}"`);
    fs.cpSync(src6Dir, dest6Dir, { recursive: true });
    console.log(`✨ Successfully integrated showcase 6!`);
  } else {
    console.warn(`⚠️ Warning: Showcase 6 build directory not found at ${src6Dir}`);
  }
  console.log('----------------------------------------------------');

  // 7. Copy Showcase 7
  const src7Dir = path.join(rootDir, '7', 'dist');
  const dest7Dir = path.join(rootDir, 'dist', '7');

  if (fs.existsSync(src7Dir)) {
    fs.mkdirSync(dest7Dir, { recursive: true });
    console.log(`📂 Copying compiled showcase 7 from: "${src7Dir}"`);
    console.log(`➡️  To deployment subdirectory: "${dest7Dir}"`);
    fs.cpSync(src7Dir, dest7Dir, { recursive: true });
    console.log(`✨ Successfully integrated showcase 7!`);
  } else {
    console.warn(`⚠️ Warning: Showcase 7 build directory not found at ${src7Dir}`);
  }
  console.log('----------------------------------------------------');

  // 8. Copy Showcase 8
  const src8Dir = path.join(rootDir, '8', 'dist');
  const dest8Dir = path.join(rootDir, 'dist', '8');

  if (fs.existsSync(src8Dir)) {
    fs.mkdirSync(dest8Dir, { recursive: true });
    console.log(`📂 Copying compiled showcase 8 from: "${src8Dir}"`);
    console.log(`➡️  To deployment subdirectory: "${dest8Dir}"`);
    fs.cpSync(src8Dir, dest8Dir, { recursive: true });
    console.log(`✨ Successfully integrated showcase 8!`);
  } else {
    console.warn(`⚠️ Warning: Showcase 8 build directory not found at ${src8Dir}`);
  }
  console.log('----------------------------------------------------');

  console.log('🎉 Unified assembly completed successfully!');
  console.log('----------------------------------------------------');
} catch (error) {
  console.error('❌ Assembly failed:', error);
  process.exit(1);
}

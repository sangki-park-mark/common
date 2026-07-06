import { defineConfig } from 'astro/config';
import { glob } from 'glob';
import { fileURLToPath } from 'url';
import autoprefixer from 'autoprefixer';
import { dirname, resolve, basename, extname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const scssInputs = glob.sync('src/styles/**/*.scss')
  .filter(file => !basename(file).startsWith('_'))
  .reduce((entries, file) => {
    const name = basename(file, extname(file));
    entries[name] = resolve(__dirname, file);
    return entries;
  }, {});

export default defineConfig({
  vite: {
    css: {
      postcss: {
        plugins: [
          autoprefixer,
        ],
      },
      preprocessorOptions: {
        scss: {
        },
      },
    },
    build: {
      assetsInlineLimit: 1024,
      rollupOptions: {
        input: {
          ...scssInputs
        },
        output: {
          assetFileNames: (assetInfo) => {
            if (assetInfo.name && assetInfo.name.endsWith('.css')) {
              return 'css/[name].[ext]';
            }
            return 'assets/[name]-[hash].[ext]';
          }
        }
      }
    }
  }
});